import React, { useState, useEffect } from 'react';
import { SafeAreaView, StatusBar, ScrollView, View, Alert, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles, { LIGHT_THEME, DARK_THEME } from './styles/settingsStyles';
import Header from './components/Header';
import PersonalSettingsCard from './components/PersonalSettingsCard';
import AppearanceSwitchCard from './components/AppearanceSwitchCard';
import WebConfirmModal from './components/WebConfirmModal';

const SETTINGS_KEY = '@settingsapp_user_config';

const DEFAULT_SETTINGS = {
  fullName: 'Trần Huỳnh Vũ',
  email: 'tranvu@gmail.com',
  language: 'vi',
  fontSize: 'medium',
  isDarkMode: false,
  notificationsEnabled: true,
};

const TRANSLATIONS = {
  vi: {
    subtitle: 'Ứng dụng cài đặt cá nhân (My Settings)',
    lightLabel: 'Giao diện Sáng',
    darkLabel: 'Giao diện Tối',
    personalSection: 'Thông tin & Hiển thị cá nhân',
    fullNameLabel: 'Họ và tên',
    fullNamePlaceholder: 'Nhập họ và tên...',
    emailLabel: 'Email liên hệ',
    languageLabel: 'Ngôn ngữ hiển thị',
    fontSizeLabel: 'Cỡ chữ giao diện',
    previewTitle: 'Xem trước cỡ chữ',
    systemSection: 'Giao diện & Thông báo',
    darkModeTitle: 'Chế độ tối (Dark Mode)',
    darkModeDesc: 'Chuyển đổi giữa giao diện sáng và tối',
    notifyTitle: 'Nhận thông báo',
    notifyOn: 'Đang bật thông báo từ ứng dụng',
    notifyOff: 'Đã tắt thông báo',
    saveBtn: '✓ Lưu cấu hình',
    resetBtn: '↺ Mặc định',
  },
  en: {
    subtitle: 'Personal Preferences (My Settings)',
    lightLabel: 'Light Theme',
    darkLabel: 'Dark Theme',
    personalSection: 'Personal Info & Display',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'Enter full name...',
    emailLabel: 'Contact Email',
    languageLabel: 'Display Language',
    fontSizeLabel: 'Font Size',
    previewTitle: 'Font Size Preview',
    systemSection: 'Appearance & Notifications',
    darkModeTitle: 'Dark Mode',
    darkModeDesc: 'Switch between light and dark theme',
    notifyTitle: 'Notifications',
    notifyOn: 'App notifications are enabled',
    notifyOff: 'Notifications are muted',
    saveBtn: '✓ Save Settings',
    resetBtn: '↺ Reset Default',
  },
};

/**
 * SettingsApp — Bài 4 / Bài tập 1: Ứng dụng cài đặt cá nhân (Bai04 / Bt01)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [statusMsg, setStatusMsg] = useState(null);
  const [confirmResetVisible, setConfirmResetVisible] = useState(false);

  const theme = settings.isDarkMode ? DARK_THEME : LIGHT_THEME;
  const strings = TRANSLATIONS[settings.language] || TRANSLATIONS.vi;

  // Tự động khôi phục cấu hình từ AsyncStorage khi mở lại ứng dụng
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const raw = await AsyncStorage.getItem(SETTINGS_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setSettings({ ...DEFAULT_SETTINGS, ...parsed });
          setStatusMsg({
            type: 'success',
            text: '✓ Đã tự động khôi phục cấu hình từ AsyncStorage.',
          });
        }
      } catch (_) {}
    };
    loadSettings();
  }, []);

  const persistSettings = async (nextConfig, feedbackText) => {
    try {
      await AsyncStorage.setItem(SETTINGS_KEY, JSON.stringify(nextConfig));
      if (feedbackText) {
        setStatusMsg({ type: 'success', text: feedbackText });
      }
    } catch (_) {
      setStatusMsg({
        type: 'error',
        text: 'Không thể lưu cấu hình vào AsyncStorage.',
      });
    }
  };

  const handleSaveAll = async () => {
    if (!settings.fullName.trim()) {
      setStatusMsg({ type: 'error', text: 'Vui lòng nhập họ và tên!' });
      return;
    }
    if (!/^\S+@\S+\.\S+$/.test(settings.email.trim())) {
      setStatusMsg({ type: 'error', text: 'Email chưa đúng định dạng!' });
      return;
    }

    const cleaned = {
      ...settings,
      fullName: settings.fullName.trim(),
      email: settings.email.trim(),
    };
    setSettings(cleaned);
    await persistSettings(
      cleaned,
      '✓ Đã lưu toàn bộ cấu hình vào AsyncStorage thành công!'
    );
  };

  const updateAndPersist = (patch, msg) => {
    const next = { ...settings, ...patch };
    setSettings(next);
    persistSettings(next, msg);
  };

  const performResetDefault = async () => {
    setSettings(DEFAULT_SETTINGS);
    await persistSettings(
      DEFAULT_SETTINGS,
      '↺ Đã khôi phục cài đặt mặc định và cập nhật AsyncStorage.'
    );
  };

  const handleRequestReset = () => {
    const title = 'Xác nhận đặt lại cấu hình';
    const message =
      'Bạn có chắc chắn muốn khôi phục toàn bộ cài đặt về giá trị mặc định?';

    if (Platform.OS === 'web') {
      setConfirmResetVisible(true);
      return;
    }

    Alert.alert(
      title,
      message,
      [
        { text: 'Hủy bỏ', style: 'cancel' },
        { text: 'Khôi phục', style: 'destructive', onPress: performResetDefault },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={[styles.safeArea, { backgroundColor: theme.bg }]}>
      <StatusBar
        barStyle="light-content"
        backgroundColor={theme.headerBg}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Header
          isDarkMode={settings.isDarkMode}
          headerBg={theme.headerBg}
          strings={strings}
        />

        <View style={styles.bodyWrap}>
          <PersonalSettingsCard
            settings={settings}
            theme={theme}
            strings={strings}
            onUpdateField={(key, val) =>
              setSettings((prev) => ({ ...prev, [key]: val }))
            }
            onChangeLanguage={(lang) =>
              updateAndPersist(
                { language: lang },
                lang === 'en'
                  ? '✓ Language saved to AsyncStorage.'
                  : '✓ Đã lưu ngôn ngữ vào AsyncStorage.'
              )
            }
            onChangeFontSize={(sizeKey) =>
              updateAndPersist(
                { fontSize: sizeKey },
                '✓ Đã lưu cỡ chữ vào AsyncStorage.'
              )
            }
          />

          <AppearanceSwitchCard
            settings={settings}
            theme={theme}
            strings={strings}
            statusMsg={statusMsg}
            onToggleDarkMode={(val) =>
              updateAndPersist(
                { isDarkMode: val },
                val
                  ? '✓ Đã chuyển sang Giao diện Tối và lưu vào AsyncStorage.'
                  : '✓ Đã chuyển sang Giao diện Sáng và lưu vào AsyncStorage.'
              )
            }
            onToggleNotifications={(val) =>
              updateAndPersist(
                { notificationsEnabled: val },
                val
                  ? '✓ Đã bật Thông báo và lưu vào AsyncStorage.'
                  : '✓ Đã tắt Thông báo và lưu vào AsyncStorage.'
              )
            }
            onSave={handleSaveAll}
            onRequestReset={handleRequestReset}
          />
        </View>
      </ScrollView>

      <WebConfirmModal
        visible={confirmResetVisible}
        title="Xác nhận đặt lại cấu hình"
        message="Bạn có chắc chắn muốn khôi phục toàn bộ cài đặt về giá trị mặc định?"
        onCancel={() => setConfirmResetVisible(false)}
        onConfirm={() => {
          setConfirmResetVisible(false);
          performResetDefault();
        }}
      />
    </SafeAreaView>
  );
}
