import React, { useState, useRef } from 'react';
import { SafeAreaView, StatusBar, ScrollView, View, Keyboard, Alert, Platform } from 'react-native';
import * as Clipboard from 'expo-clipboard';

import styles from './styles/clipboardStyles';
import Header from './components/Header';
import TextInputCard from './components/TextInputCard';
import ClipboardControls from './components/ClipboardControls';
import PastedOutputCard from './components/PastedOutputCard';

const getTimeString = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
};

/**
 * ClipboardApp — Bài 3 / Bài tập 2: Ứng dụng sao chép văn bản (Bai03 / Bt02)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [inputText, setInputText] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [pastedTime, setPastedTime] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [statusBanner, setStatusBanner] = useState({
    type: 'info',
    text: 'Nhập văn bản, sau đó chọn Sao chép, Dán hoặc Xóa.',
  });

  // Bộ nhớ đệm dự phòng khi trình duyệt Web chặn quyền đọc Clipboard trực tiếp
  const fallbackClipboardRef = useRef('');

  const notifyValidationError = (title, message) => {
    setErrorMsg(message);
    setStatusBanner({ type: 'error', text: message });
    if (Platform.OS !== 'web') {
      Alert.alert(title, message);
    }
  };

  const handleChangeText = (text) => {
    setInputText(text);
    if (errorMsg && text.trim().length > 0) {
      setErrorMsg('');
    }
  };

  // 1. Sao chép văn bản vào Clipboard + tự động ẩn bàn phím + kiểm tra rỗng
  const handleCopy = async () => {
    Keyboard.dismiss();

    if (!inputText.trim()) {
      notifyValidationError(
        'Chưa nhập nội dung',
        'Vui lòng nhập nội dung văn bản trước khi sao chép!'
      );
      return;
    }

    setErrorMsg('');
    fallbackClipboardRef.current = inputText;

    try {
      await Clipboard.setStringAsync(inputText);
    } catch (_) {
      // Nếu Web iframe hạn chế quyền Clipboard, vẫn lưu vào bộ đệm dự phòng
    }

    setStatusBanner({
      type: 'success',
      text: `✓ Đã sao chép ${inputText.length} ký tự vào Clipboard và tự động ẩn bàn phím.`,
    });
  };

  // 2. Dán nội dung từ Clipboard và hiển thị lên giao diện
  const handlePaste = async () => {
    Keyboard.dismiss();
    let content = '';

    try {
      content = await Clipboard.getStringAsync();
    } catch (_) {
      content = fallbackClipboardRef.current;
    }

    if (!content && fallbackClipboardRef.current) {
      content = fallbackClipboardRef.current;
    }

    if (!content || !content.trim()) {
      setStatusBanner({
        type: 'warn',
        text: 'Clipboard hiện đang trống — chưa có nội dung để dán.',
      });
      if (Platform.OS !== 'web') {
        Alert.alert('Clipboard trống', 'Chưa có nội dung trong Clipboard để dán.');
      }
      return;
    }

    setErrorMsg('');
    setPastedText(content);
    setPastedTime(getTimeString());
    setStatusBanner({
      type: 'success',
      text: `↓ Đã dán ${content.length} ký tự từ Clipboard.`,
    });
  };

  // 3. Xóa nội dung đang nhập và nội dung đã dán
  const handleClear = () => {
    Keyboard.dismiss();

    if (!inputText && !pastedText) {
      notifyValidationError(
        'Không có nội dung',
        'Ô nhập văn bản và vùng dán đều đang trống.'
      );
      return;
    }

    setInputText('');
    setPastedText('');
    setPastedTime('');
    setErrorMsg('');
    fallbackClipboardRef.current = '';
    setStatusBanner({
      type: 'info',
      text: '✕ Đã xóa toàn bộ nội dung văn bản và kết quả dán.',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Header charCount={inputText.length} />

        <View style={styles.bodyWrap}>
          <TextInputCard
            value={inputText}
            onChangeText={handleChangeText}
            errorMsg={errorMsg}
          />

          <ClipboardControls
            onCopy={handleCopy}
            onPaste={handlePaste}
            onClear={handleClear}
            statusBanner={statusBanner}
          />

          <PastedOutputCard pastedText={pastedText} pastedTime={pastedTime} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
