import React, { useState, useEffect } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  View,
  Text,
  ActivityIndicator,
  Alert,
  Keyboard,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import styles from './styles/profileStyles';
import Header from './components/Header';
import ProfileForm from './components/ProfileForm';
import ProfileSummaryCard from './components/ProfileSummaryCard';
import WebConfirmModal from './components/WebConfirmModal';

const STORAGE_KEY = '@profileapp_student_profile';

const EMPTY_FORM = {
  studentId: '',
  fullName: '',
  className: '',
  email: '',
  hobbies: '',
};

const getTimeStamp = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())} · ${pad(
    now.getDate()
  )}/${pad(now.getMonth() + 1)}/${now.getFullYear()}`;
};

/**
 * ProfileApp — Bài 3 / Bài tập 4: Ứng dụng hồ sơ cá nhân (Bai03 / Bt04)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [savedProfile, setSavedProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [feedback, setFeedback] = useState(null);
  const [confirmVisible, setConfirmVisible] = useState(false);

  // Tự động đọc dữ liệu đã lưu trong AsyncStorage khi mở lại ứng dụng
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setSavedProfile(parsed);
          setFormData({
            studentId: parsed.studentId || '',
            fullName: parsed.fullName || '',
            className: parsed.className || '',
            email: parsed.email || '',
            hobbies: parsed.hobbies || '',
          });
          setFeedback({
            type: 'info',
            text: 'Đã tự động tải hồ sơ đã lưu từ AsyncStorage.',
          });
        }
      } catch (err) {
        setFeedback({
          type: 'error',
          text: 'Không thể đọc dữ liệu từ AsyncStorage.',
        });
      } finally {
        setIsLoading(false);
      }
    };

    loadProfile();
  }, []);

  const handleChangeField = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
  };

  // Kiểm tra dữ liệu bắt buộc và định dạng email trước khi lưu
  const validateForm = () => {
    const nextErrors = {};
    if (!formData.studentId.trim()) {
      nextErrors.studentId = 'Vui lòng nhập mã sinh viên.';
    }
    if (!formData.fullName.trim()) {
      nextErrors.fullName = 'Vui lòng nhập họ và tên.';
    }
    if (!formData.className.trim()) {
      nextErrors.className = 'Vui lòng nhập tên lớp.';
    }
    if (!formData.email.trim()) {
      nextErrors.email = 'Vui lòng nhập email.';
    } else if (!/^\S+@\S+\.\S+$/.test(formData.email.trim())) {
      nextErrors.email = 'Định dạng email chưa hợp lệ (VD: ten@gmail.com).';
    }
    if (!formData.hobbies.trim()) {
      nextErrors.hobbies = 'Vui lòng nhập sở thích cá nhân.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  // Lưu mới hoặc cập nhật hồ sơ bằng AsyncStorage
  const handleSaveOrUpdate = async () => {
    Keyboard.dismiss();

    if (!validateForm()) {
      const msg = 'Vui lòng điền đầy đủ và chính xác các trường bắt buộc!';
      setFeedback({ type: 'error', text: msg });
      if (Platform.OS !== 'web') {
        Alert.alert('Thiếu thông tin bắt buộc', msg);
      }
      return;
    }

    const isUpdating = Boolean(savedProfile);
    const payload = {
      studentId: formData.studentId.trim(),
      fullName: formData.fullName.trim(),
      className: formData.className.trim(),
      email: formData.email.trim(),
      hobbies: formData.hobbies.trim(),
      updatedAt: getTimeStamp(),
    };

    try {
      await AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
      setSavedProfile(payload);
      const successMsg = isUpdating
        ? '✓ Đã cập nhật hồ sơ vào AsyncStorage thành công!'
        : '✓ Đã lưu hồ sơ mới vào AsyncStorage thành công!';
      setFeedback({ type: 'success', text: successMsg });
      if (Platform.OS !== 'web') {
        Alert.alert('Thành công', successMsg);
      }
    } catch (err) {
      setFeedback({
        type: 'error',
        text: 'Lỗi khi lưu hồ sơ vào AsyncStorage.',
      });
    }
  };

  const handleResetForm = () => {
    Keyboard.dismiss();
    setFormData(EMPTY_FORM);
    setErrors({});
    setFeedback({
      type: 'info',
      text: 'Đã làm mới các ô nhập liệu trên biểu mẫu.',
    });
  };

  const handleLoadToForm = () => {
    if (!savedProfile) return;
    setFormData({
      studentId: savedProfile.studentId || '',
      fullName: savedProfile.fullName || '',
      className: savedProfile.className || '',
      email: savedProfile.email || '',
      hobbies: savedProfile.hobbies || '',
    });
    setErrors({});
    setFeedback({
      type: 'info',
      text: 'Đã nạp dữ liệu hồ sơ vào form để chỉnh sửa và cập nhật.',
    });
  };

  // Xóa hồ sơ khỏi AsyncStorage sau khi xác nhận
  const performDeleteProfile = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);
      setSavedProfile(null);
      setFormData(EMPTY_FORM);
      setErrors({});
      setFeedback({
        type: 'info',
        text: 'Đã xóa toàn bộ thông tin hồ sơ khỏi AsyncStorage.',
      });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: 'Không thể xóa dữ liệu trong AsyncStorage.',
      });
    }
  };

  // Hiển thị hộp thoại xác nhận trước khi xóa
  const handleRequestDelete = () => {
    const title = 'Xác nhận xóa hồ sơ';
    const message =
      'Bạn có chắc chắn muốn xóa hồ sơ cá nhân đã lưu trong AsyncStorage? Thao tác này không thể hoàn tác.';

    if (Platform.OS === 'web') {
      setConfirmVisible(true);
      return;
    }

    Alert.alert(
      title,
      message,
      [
        { text: 'Hủy bỏ', style: 'cancel' },
        { text: 'Xóa hồ sơ', style: 'destructive', onPress: performDeleteProfile },
      ],
      { cancelable: true }
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Header hasSavedProfile={Boolean(savedProfile)} />

        {isLoading ? (
          <View style={styles.loadingWrap}>
            <ActivityIndicator size="large" color="#4F46E5" />
            <Text style={styles.loadingText}>
              Đang đọc hồ sơ từ AsyncStorage...
            </Text>
          </View>
        ) : (
          <View style={styles.bodyWrap}>
            <ProfileForm
              formData={formData}
              errors={errors}
              hasSavedProfile={Boolean(savedProfile)}
              feedback={feedback}
              onChangeField={handleChangeField}
              onSubmit={handleSaveOrUpdate}
              onResetForm={handleResetForm}
            />

            <ProfileSummaryCard
              savedProfile={savedProfile}
              onLoadToForm={handleLoadToForm}
              onRequestDelete={handleRequestDelete}
            />
          </View>
        )}
      </ScrollView>

      <WebConfirmModal
        visible={confirmVisible}
        title="Xác nhận xóa hồ sơ"
        message="Bạn có chắc chắn muốn xóa hồ sơ cá nhân đã lưu trong AsyncStorage? Thao tác này không thể hoàn tác."
        onCancel={() => setConfirmVisible(false)}
        onConfirm={() => {
          setConfirmVisible(false);
          performDeleteProfile();
        }}
      />
    </SafeAreaView>
  );
}
