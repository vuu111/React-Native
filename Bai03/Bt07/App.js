import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  View,
  AppState,
  Alert,
  Platform,
} from 'react-native';
import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

import {
  haversineDistanceMeters,
  formatDistance,
  formatTime,
} from './utils/geoUtils';
import styles from './styles/gpsStyles';
import Header from './components/Header';
import TrackerCard from './components/TrackerCard';
import TripHistoryCard from './components/TripHistoryCard';

const TRIPS_STORAGE_KEY = '@gpsapp_trip_history';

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
  const [pointsCount, setPointsCount] = useState(0);
  const [trips, setTrips] = useState([]);
  const [appState, setAppState] = useState(AppState.currentState || 'active');
  const [statusMsg, setStatusMsg] = useState(
    'Đang kiểm tra quyền truy cập vị trí...'
  );

  const watchSubRef = useRef(null);
  const lastCoordRef = useRef(null);
  const tripStartTimeRef = useRef('');

  // Đọc lịch sử hành trình từ AsyncStorage khi mở ứng dụng
  useEffect(() => {
    const loadTrips = async () => {
      try {
        const raw = await AsyncStorage.getItem(TRIPS_STORAGE_KEY);
        if (raw) setTrips(JSON.parse(raw));
      } catch (_) {}
    };
    loadTrips();
  }, []);

  // Lắng nghe AppState để chỉ theo dõi vị trí khi ứng dụng đang hoạt động (active)
  useEffect(() => {
    const sub = AppState.addEventListener('change', (nextState) => {
      setAppState(nextState);
    });
    return () => sub.remove();
  }, []);

  const requestLocationPermission = useCallback(async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();
      setPermissionStatus(status);
      if (status !== 'granted') {
        setStatusMsg('Người dùng đã từ chối cấp quyền truy cập vị trí.');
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
      setStatusMsg('Đã sẵn sàng ghi nhận nhật ký hành trình GPS.');
      return true;
    } catch (_) {
      setPermissionStatus('denied');
      setStatusMsg('Không thể lấy quyền hoặc tín hiệu vị trí từ thiết bị.');
      return false;
    }
  }, []);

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
              const delta = haversineDistanceMeters(lastCoordRef.current, nextCoord);
              // Lọc nhiễu GPS nhỏ hơn 1.5m khi đứng yên
              if (delta >= 1.5) {
                setTotalDistance((prev) => prev + delta);
              }
            }
            lastCoordRef.current = nextCoord;
            setCurrentLocation(nextCoord);
            setPointsCount((prev) => prev + 1);
          }
        );
        if (cancelled) {
          sub.remove();
        } else {
          watchSubRef.current = sub;
        }
      } catch (_) {}
    };

    startWatcher();
    return () => {
      cancelled = true;
      stopWatcher();
    };
  }, [isTracking, permissionStatus, appState]);

  const handleStartTrip = async () => {
    if (permissionStatus !== 'granted') {
      const ok = await requestLocationPermission();
      if (!ok) return;
    }
    lastCoordRef.current = currentLocation;
    tripStartTimeRef.current = formatTime();
    setTotalDistance(0);
    setPointsCount(currentLocation ? 1 : 0);
    setIsTracking(true);
    setStatusMsg('▶ Đang theo dõi vị trí khi ứng dụng hoạt động...');
  };

  const handleStopTrip = async () => {
    setIsTracking(false);
    if (watchSubRef.current) {
      watchSubRef.current.remove();
      watchSubRef.current = null;
    }

    const endCoord = currentLocation || { latitude: 0, longitude: 0 };
    const newTrip = {
      id: `TRIP-${Date.now()}`,
      dateLabel: getDateLabel(),
      startTime: tripStartTimeRef.current || formatTime(),
      endTime: formatTime(),
      distanceMeters: totalDistance,
      pointsCount: Math.max(pointsCount, 1),
      lastCoord: {
        latitude: endCoord.latitude,
        longitude: endCoord.longitude,
      },
    };

    const nextTrips = [newTrip, ...trips];
    setTrips(nextTrips);
    try {
      await AsyncStorage.setItem(TRIPS_STORAGE_KEY, JSON.stringify(nextTrips));
    } catch (_) {}

    const doneText = `■ Đã kết thúc và lưu hành trình (${formatDistance(
      totalDistance
    )}).`;
    setStatusMsg(doneText);
    if (Platform.OS !== 'web') {
      Alert.alert('Đã lưu hành trình', doneText);
    }
  };

  const handleCopyCurrent = async () => {
    if (!currentLocation) {
      setStatusMsg('Chưa có tọa độ để sao chép.');
      return;
    }
    const shareText = `[GPSApp] Tọa độ: ${currentLocation.latitude.toFixed(
      6
    )}, ${currentLocation.longitude.toFixed(6)} | Độ chính xác: ±${Math.round(
      currentLocation.accuracy || 0
    )}m | Quãng đường: ${formatDistance(totalDistance)} | Lúc ${
      currentLocation.timeLabel
    }`;
    try {
      await Clipboard.setStringAsync(shareText);
    } catch (_) {}
    setStatusMsg('✓ Đã sao chép thông tin hành trình vào Clipboard để chia sẻ.');
  };

  const handleCopyTrip = async (trip) => {
    const shareText = `[GPSApp - Nhật ký ${trip.dateLabel}] ${trip.startTime} → ${
      trip.endTime
    } | Quãng đường: ${formatDistance(trip.distanceMeters)} | Điểm cuối: ${trip.lastCoord.latitude.toFixed(
      5
    )}, ${trip.lastCoord.longitude.toFixed(5)}`;
    try {
      await Clipboard.setStringAsync(shareText);
    } catch (_) {}
    setStatusMsg('✓ Đã sao chép chi tiết hành trình vào Clipboard.');
  };

  const handleClearTrips = () => {
    const performClear = async () => {
      setTrips([]);
      try {
        await AsyncStorage.removeItem(TRIPS_STORAGE_KEY);
      } catch (_) {}
      setStatusMsg('Đã xóa toàn bộ lịch sử hành trình.');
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
        <Header isTracking={isTracking} />

        <View style={styles.bodyWrap}>
          <TrackerCard
            permissionStatus={permissionStatus}
            currentLocation={currentLocation}
            totalDistance={totalDistance}
            pointsCount={pointsCount}
            isTracking={isTracking}
            statusMsg={statusMsg}
            onRequestPermission={requestLocationPermission}
            onStartTrip={handleStartTrip}
            onStopTrip={handleStopTrip}
            onCopyCurrent={handleCopyCurrent}
          />

          <TripHistoryCard
            trips={trips}
            onCopyTrip={handleCopyTrip}
            onClearTrips={handleClearTrips}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
