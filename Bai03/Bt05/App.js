import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SafeAreaView, StatusBar, ScrollView, View, AppState } from 'react-native';
import NetInfo from '@react-native-community/netinfo';

import styles from './styles/deviceStyles';
import Header from './components/Header';
import StatusMonitorCard from './components/StatusMonitorCard';
import EventHistoryCard from './components/EventHistoryCard';

const MAX_EVENTS = 5;

const NETWORK_TYPE_LABELS = {
  wifi: 'Wi-Fi',
  cellular: 'Mạng di động',
  ethernet: 'Ethernet',
  bluetooth: 'Bluetooth',
  vpn: 'VPN',
  none: 'Không có mạng',
  unknown: 'Không xác định',
  other: 'Kết nối khác',
};

const getTimeString = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
};

/**
 * DeviceStateApp — Bài 3 / Bài tập 5: Ứng dụng giám sát trạng thái thiết bị (Bai03 / Bt05)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [appState, setAppState] = useState(AppState.currentState || 'active');
  const [networkInfo, setNetworkInfo] = useState({
    isConnected: true,
    type: 'unknown',
    typeLabel: 'Đang kiểm tra...',
  });
  const [lastBackgroundTime, setLastBackgroundTime] = useState('');
  const [lastForegroundTime, setLastForegroundTime] = useState(() => getTimeString());
  const [events, setEvents] = useState([]);

  const appStateRef = useRef(AppState.currentState || 'active');
  const prevNetworkKeyRef = useRef(null);

  const pushEvent = useCallback(({ source, title, detail, tone }) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      source,
      title,
      detail,
      tone,
      timestamp: getTimeString(),
    };
    setEvents((prev) => [entry, ...prev].slice(0, MAX_EVENTS));
  }, []);

  // Lắng nghe thay đổi AppState (active <-> background/inactive) và hủy listener khi unmount
  useEffect(() => {
    pushEvent({
      source: 'AppState',
      title: 'Khởi động giám sát thiết bị',
      detail: `Trạng thái ban đầu: ${appStateRef.current}`,
      tone: 'indigo',
    });

    const appStateSubscription = AppState.addEventListener('change', (nextAppState) => {
      const prevState = appStateRef.current;
      const nowStr = getTimeString();

      if (prevState === 'active' && nextAppState.match(/inactive|background/)) {
        setLastBackgroundTime(nowStr);
        pushEvent({
          source: 'AppState',
          title: 'Ứng dụng chuyển sang Background',
          detail: `Chuyển từ "${prevState}" → "${nextAppState}"`,
          tone: 'amber',
        });
      } else if (
        prevState.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        setLastForegroundTime(nowStr);
        pushEvent({
          source: 'AppState',
          title: 'Ứng dụng quay lại Foreground',
          detail: `Phục hồi từ "${prevState}" → "active"`,
          tone: 'green',
        });
      }

      appStateRef.current = nextAppState;
      setAppState(nextAppState);
    });

    return () => {
      appStateSubscription.remove();
    };
  }, [pushEvent]);

  // Lắng nghe trạng thái kết nối mạng NetInfo và hủy listener khi unmount
  useEffect(() => {
    const handleNetChange = (state) => {
      const connected = Boolean(state.isConnected);
      const rawType = state.type || (connected ? 'unknown' : 'none');
      const typeLabel =
        NETWORK_TYPE_LABELS[rawType] || (connected ? rawType : 'Không có mạng');

      setNetworkInfo({
        isConnected: connected,
        type: rawType,
        typeLabel,
      });

      const netKey = `${connected}-${rawType}`;
      if (prevNetworkKeyRef.current !== netKey) {
        prevNetworkKeyRef.current = netKey;
        pushEvent({
          source: 'NetInfo',
          title: connected ? `Kết nối mạng: ${typeLabel}` : 'Mất kết nối mạng',
          detail: connected
            ? `Thiết bị trực tuyến (loại: ${rawType})`
            : 'Thiết bị không có kết nối Internet.',
          tone: connected ? 'green' : 'red',
        });
      }
    };

    NetInfo.fetch().then(handleNetChange);
    const unsubscribeNetInfo = NetInfo.addEventListener(handleNetChange);

    return () => {
      unsubscribeNetInfo();
    };
  }, [pushEvent]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header listenerActive />

        <View style={styles.bodyWrap}>
          <StatusMonitorCard
            appState={appState}
            networkInfo={networkInfo}
            lastBackgroundTime={lastBackgroundTime}
            lastForegroundTime={lastForegroundTime}
          />

          <EventHistoryCard events={events} onClear={() => setEvents([])} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
