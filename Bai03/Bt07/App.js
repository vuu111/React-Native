import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  View,
  AppState,
  Alert,
  Linking,
  Platform,
} from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

import {
  buildGoogleMapsUrl,
  calculateAvgSpeedKmh,
  formatDistance,
  formatDuration,
  formatTime,
  haversineDistanceMeters,
} from './utils/geoUtils';
import styles from './styles/gpsStyles';
import Header from './components/Header';
import TrackerCard from './components/TrackerCard';
import TripHistoryCard from './components/TripHistoryCard';

const TRIPS_STORAGE_KEY = '@gpsapp_trip_history';
const MAX_PATH_POINTS = 100;

const getDateLabel = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};

/**
 * GPSApp — Bài 3 / Bài tập 7: Ứng dụng nhật ký hành trình GPS (Bai03 / Bt07)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [permissionStatus, setPermissionStatus] = useState('checking');
  const [currentLocation, setCurrentLocation] = useState(null);
  const [isTracking, setIsTracking] = useState(false);
  const [totalDistance, setTotalDistance] = useState(0);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [pointsCount, setPointsCount] = useState(0);
  const [trips, setTrips] = useState([]);
  const [appState, setAppState] = useState(AppState.currentState || 'active');
  const [status, setStatus] = useState({
    type: 'info',
    text: 'Đang kiểm tra quyền truy cập vị trí...',
  });

  const watchSubRef = useRef(null);
  const lastCoordRef = useRef(null);
  const tripStartTimeRef = useRef('');
  const pathPointsRef = useRef([]);
  const tripsRef = useRef([]);

  useEffect(() => {
    tripsRef.current = trips;
  }, [trips]);

  const showStatus = useCallback((text, type = 'info') => {
    setStatus({ text, type });
  }, []);

  // Đọc lịch sử hành trình từ AsyncStorage khi mở ứng dụng
  useEffect(() => {
    const loadTrips = async () => {
      try {
        const raw = await AsyncStorage.getItem(TRIPS_STORAGE_KEY);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setTrips(parsed);
        }
      } catch (_) {
        showStatus('Không thể đọc dữ liệu lịch sử từ AsyncStorage.', 'error');
      }
    };
    loadTrips();
  }, [showStatus]);

  // Lắng nghe AppState để chỉ theo dõi vị trí & đếm giờ khi ứng dụng hoạt động (active)
  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
      setAppState(nextState);
    });
    return () => sub.remove();
  }, []);

  // Bộ đếm thời lượng hành trình (tự tạm dừng khi app xuống nền)
  useEffect(() => {
    if (!isTracking || appState !== 'active') return undefined;
    const timer = setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, [isTracking, appState]);

  const requestLocationPermission = useCallback(async () => {
    try {
      const { status: perm } =
        await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(perm);
      if (perm !== 'granted') {
        showStatus('Người dùng đã từ chối cấp quyền truy cập vị trí.', 'error');
        if (Platform.OS !== 'web') {
          Alert.alert(
            'Từ chối quyền vị trí',
            'Vui lòng cấp quyền truy cập vị trí để theo dõi hành trình GPS.'
          );
        }
        return false;
      }

      const pos = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced,
      });
      const initialCoord = {
        latitude: pos.coords.latitude,
        longitude: pos.coords.longitude,
        accuracy: pos.coords.accuracy,
        timeLabel: formatTime(pos.timestamp),
      };
      setCurrentLocation(initialCoord);
      showStatus('Đã sẵn sàng ghi nhận nhật ký hành trình GPS.');
      return true;
    } catch (_) {
      setPermissionStatus('denied');
      showStatus(
        'Không thể lấy quyền hoặc tín hiệu vị trí từ thiết bị.',
        'error'
      );
      return false;
    }
  }, [showStatus]);

  // Xin quyền vị trí lần đầu khi mở ứng dụng
  useEffect(() => {
    requestLocationPermission();
  }, [requestLocationPermission]);

  // Theo dõi thay đổi vị trí khi đang tracking VÀ appState === 'active'
  useEffect(() => {
    const stopWatcher = () => {
      if (watchSubRef.current) {
        watchSubRef.current.remove();
        watchSubRef.current = null;
      }
    };

    if (!isTracking || permissionStatus !== 'granted' || appState !== 'active') {
      stopWatcher();
      return stopWatcher;
    }

    let cancelled = false;
    const startWatcher = async () => {
      try {
        const sub = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 3000,
            distanceInterval: 3,
          },
          (loc) => {
            if (cancelled) return;
            const nextCoord = {
              latitude: loc.coords.latitude,
              longitude: loc.coords.longitude,
              accuracy: loc.coords.accuracy,
              timeLabel: formatTime(loc.timestamp),
            };
            if (lastCoordRef.current) {
              const delta = haversineDistanceMeters(
                lastCoordRef.current,
                nextCoord
              );
              // Lọc nhiễu GPS nhỏ hơn 1.5m khi đứng yên
              if (delta >= 1.5) {
                setTotalDistance((prev) => prev + delta);
              }
            }
            lastCoordRef.current = nextCoord;
            if (pathPointsRef.current.length >= MAX_PATH_POINTS) {
              pathPointsRef.current.shift();
            }
            pathPointsRef.current.push({
              latitude: nextCoord.latitude,
              longitude: nextCoord.longitude,
            });
            setCurrentLocation(nextCoord);
            setPointsCount((prev) => prev + 1);
          }
        );
        if (cancelled) {
          sub.remove();
        } else {
          watchSubRef.current = sub;
        }
      } catch (_) {
        showStatus('Không thể khởi chạy theo dõi vị trí GPS.', 'error');
      }
    };

    startWatcher();
    return () => {
      cancelled = true;
      stopWatcher();
    };
  }, [isTracking, permissionStatus, appState, showStatus]);

  const persistTrips = useCallback(
    async (nextTrips) => {
      try {
        await AsyncStorage.setItem(
          TRIPS_STORAGE_KEY,
          JSON.stringify(nextTrips)
        );
        return true;
      } catch (_) {
        showStatus('Lỗi khi lưu lịch sử hành trình vào AsyncStorage.', 'error');
        return false;
      }
    },
    [showStatus]
  );

  const handleStartTrip = async () => {
    if (permissionStatus !== 'granted') {
      const ok = await requestLocationPermission();
      if (!ok) return;
    }
    lastCoordRef.current = currentLocation;
    tripStartTimeRef.current = formatTime();
    pathPointsRef.current = currentLocation
      ? [
          {
            latitude: currentLocation.latitude,
            longitude: currentLocation.longitude,
          },
        ]
      : [];
    setTotalDistance(0);
    setElapsedSeconds(0);
    setPointsCount(currentLocation ? 1 : 0);
    setIsTracking(true);
    showStatus('▶ Đang theo dõi vị trí khi ứng dụng hoạt động...');
  };

  const handleStopTrip = async () => {
    setIsTracking(false);
    if (watchSubRef.current) {
      watchSubRef.current.remove();
      watchSubRef.current = null;
    }

    if (!currentLocation) {
      showStatus(
        'Chưa thu được tọa độ GPS hợp lệ nào để lưu hành trình.',
        'error'
      );
      return;
    }

    const avgSpeedKmh = calculateAvgSpeedKmh(totalDistance, elapsedSeconds);
    const newTrip = {
      id: `TRIP-${Date.now()}`,
      dateLabel: getDateLabel(),
      startTime: tripStartTimeRef.current || formatTime(),
      endTime: formatTime(),
      durationSeconds: elapsedSeconds,
      avgSpeedKmh,
      distanceMeters: totalDistance,
      pointsCount: Math.max(pointsCount, 1),
      startCoord: pathPointsRef.current[0] || {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
      },
      lastCoord: {
        latitude: currentLocation.latitude,
        longitude: currentLocation.longitude,
      },
    };

    const updatedTrips = [newTrip, ...tripsRef.current];
    tripsRef.current = updatedTrips;
    setTrips(updatedTrips);
    const saved = await persistTrips(updatedTrips);
    if (!saved) return;

    const doneText = `■ Đã kết thúc và lưu hành trình (${formatDistance(
      totalDistance
    )} · ${formatDuration(elapsedSeconds)}).`;
    showStatus(doneText);
    if (Platform.OS !== 'web') {
      Alert.alert('Đã lưu hành trình', doneText);
    }
  };

  const handleCopyCurrent = async () => {
    if (!currentLocation) {
      showStatus('Chưa có tọa độ để sao chép.', 'error');
      return;
    }
    const shareText = `[GPSApp] Tọa độ: ${currentLocation.latitude.toFixed(
      6
    )}, ${currentLocation.longitude.toFixed(6)} | Độ chính xác: ±${Math.round(
      currentLocation.accuracy || 0
    )}m | Quãng đường: ${formatDistance(totalDistance)} | Thời lượng: ${formatDuration(
      elapsedSeconds
    )} | Lúc ${currentLocation.timeLabel}`;
    try {
      await Clipboard.setStringAsync(shareText);
      showStatus('✓ Đã sao chép thông tin hành trình vào Clipboard để chia sẻ.');
    } catch (_) {
      showStatus('Không thể sao chép vào Clipboard.', 'error');
    }
  };

  const handleCopyTrip = async (trip) => {
    const shareText = `[GPSApp - Nhật ký ${trip.dateLabel}] ${trip.startTime} → ${
      trip.endTime
    } (${formatDuration(trip.durationSeconds)}) | Quãng đường: ${formatDistance(
      trip.distanceMeters
    )} | Điểm cuối: ${trip.lastCoord.latitude.toFixed(
      5
    )}, ${trip.lastCoord.longitude.toFixed(5)} | Bản đồ: ${buildGoogleMapsUrl(
      trip.lastCoord.latitude,
      trip.lastCoord.longitude
    )}`;
    try {
      await Clipboard.setStringAsync(shareText);
      showStatus('✓ Đã sao chép chi tiết hành trình (kèm link bản đồ).');
    } catch (_) {
      showStatus('Không thể sao chép vào Clipboard.', 'error');
    }
  };

  const handleOpenMap = async (coord) => {
    const url = buildGoogleMapsUrl(coord.latitude, coord.longitude);
    try {
      await Linking.openURL(url);
    } catch (_) {
      showStatus('Không thể mở ứng dụng bản đồ trên thiết bị này.', 'error');
    }
  };

  const handleDeleteTrip = (targetTrip) => {
    const performDelete = async () => {
      const updatedTrips = tripsRef.current.filter(
        (item) => item.id !== targetTrip.id
      );
      tripsRef.current = updatedTrips;
      setTrips(updatedTrips);
      const saved = await persistTrips(updatedTrips);
      if (saved) {
        showStatus(`✕ Đã xóa hành trình ngày ${targetTrip.dateLabel}.`);
      }
    };

    if (Platform.OS === 'web') {
      performDelete();
      return;
    }
    Alert.alert(
      'Xác nhận xóa',
      `Xóa hành trình ngày ${targetTrip.dateLabel} (${targetTrip.startTime} → ${targetTrip.endTime})?`,
      [
        { text: 'Hủy bỏ', style: 'cancel' },
        { text: 'Xóa', style: 'destructive', onPress: performDelete },
      ]
    );
  };

  const handleClearTrips = () => {
    const performClear = async () => {
      setTrips([]);
      try {
        await AsyncStorage.removeItem(TRIPS_STORAGE_KEY);
        showStatus('Đã xóa toàn bộ lịch sử hành trình.');
      } catch (_) {
        showStatus('Lỗi khi xóa dữ liệu lịch sử trong AsyncStorage.', 'error');
      }
    };

    if (Platform.OS === 'web') {
      performClear();
      return;
    }
    Alert.alert('Xác nhận xóa', 'Xóa toàn bộ lịch sử hành trình GPS?', [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: performClear },
    ]);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header isTracking={isTracking} appState={appState} />

        <View style={styles.bodyWrap}>
          <TrackerCard
            permissionStatus={permissionStatus}
            currentLocation={currentLocation}
            totalDistance={totalDistance}
            elapsedSeconds={elapsedSeconds}
            pointsCount={pointsCount}
            isTracking={isTracking}
            statusMsg={status.text}
            statusType={status.type}
            onRequestPermission={requestLocationPermission}
            onStartTrip={handleStartTrip}
            onStopTrip={handleStopTrip}
            onCopyCurrent={handleCopyCurrent}
          />

          <TripHistoryCard
            trips={trips}
            onCopyTrip={handleCopyTrip}
            onOpenMap={handleOpenMap}
            onDeleteTrip={handleDeleteTrip}
            onClearTrips={handleClearTrips}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
