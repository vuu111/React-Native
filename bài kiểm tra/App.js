import React, { useState } from 'react';
import {
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  SafeAreaView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';

const EMPTY_RESULT_TEXT = 'Chưa lưu nội dung';

export default function App() {
  // Lưu nội dung người dùng đang nhập trong ô TextInput
  const [inputText, setInputText] = useState('');
  // Lưu nội dung hợp lệ cuối cùng sau khi đã loại khoảng trắng đầu/cuối
  const [savedText, setSavedText] = useState('');
  // Thông báo ngắn khi người dùng bấm Lưu với chuỗi rỗng hoặc toàn khoảng trắng
  const [feedback, setFeedback] = useState('');

  const handleChangeText = (text) => {
    setInputText(text);
    if (feedback) {
      setFeedback('');
    }
  };

  const handleSave = () => {
    const trimmedText = inputText.trim();

    if (trimmedText === '') {
      setFeedback('Vui lòng nhập nội dung hợp lệ. Kết quả cũ được giữ nguyên.');
      return;
    }

    setSavedText(trimmedText);
    setFeedback('');
    Keyboard.dismiss();
  };

  const handleClear = () => {
    setInputText('');
    setSavedText('');
    setFeedback('');
    Keyboard.dismiss();
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="dark-content" backgroundColor="#F3F6FB" />
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.container}>
          <View style={styles.card}>
            <Text style={styles.title}>Ghi nhớ nhanh</Text>
            <Text style={styles.subtitle}>
              Nhập ghi chú ngắn và nhấn Lưu để lưu trữ nội dung đã loại khoảng trắng đầu/cuối.
            </Text>

            <Text style={styles.label}>Nội dung ghi nhớ</Text>
            <TextInput
              style={styles.input}
              placeholder="Nhập nội dung cần ghi nhớ..."
              placeholderTextColor="#94A3B8"
              value={inputText}
              onChangeText={handleChangeText}
              returnKeyType="done"
              onSubmitEditing={handleSave}
              accessibilityLabel="Ô nhập nội dung"
            />

            {feedback !== '' && (
              <Text style={styles.feedbackText} accessibilityLiveRegion="polite">
                {feedback}
              </Text>
            )}

            <View style={styles.buttonRow}>
              <TouchableOpacity
                style={[styles.button, styles.saveButton]}
                onPress={handleSave}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel="Lưu"
              >
                <Text style={styles.saveButtonText}>Lưu</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.clearButton]}
                onPress={handleClear}
                activeOpacity={0.85}
                accessibilityRole="button"
                accessibilityLabel="Xóa"
              >
                <Text style={styles.clearButtonText}>Xóa</Text>
              </TouchableOpacity>
            </View>

            <View style={styles.resultBox}>
              <Text style={styles.resultLabel}>Kết quả</Text>
              <Text
                style={[
                  styles.resultText,
                  savedText === '' && styles.resultTextEmpty,
                ]}
                accessibilityLiveRegion="polite"
              >
                {savedText ? `Nội dung đã lưu: ${savedText}` : EMPTY_RESULT_TEXT}
              </Text>
            </View>
          </View>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F3F6FB',
    paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight || 24 : 0,
  },
  keyboardView: {
    flex: 1,
  },
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 24,
  },
  card: {
    width: '100%',
    maxWidth: 440,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  title: {
    fontSize: 26,
    fontWeight: '700',
    color: '#0F172A',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    lineHeight: 20,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 22,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    backgroundColor: '#F8FAFC',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    color: '#0F172A',
  },
  feedbackText: {
    marginTop: 8,
    fontSize: 13,
    color: '#DC2626',
    lineHeight: 18,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 18,
    marginBottom: 22,
  },
  button: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  saveButton: {
    backgroundColor: '#2563EB',
  },
  saveButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  clearButton: {
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  clearButtonText: {
    color: '#334155',
    fontSize: 16,
    fontWeight: '600',
  },
  resultBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    padding: 16,
  },
  resultLabel: {
    fontSize: 12,
    fontWeight: '600',
    textTransform: 'uppercase',
    letterSpacing: 0.6,
    color: '#64748B',
    marginBottom: 6,
  },
  resultText: {
    fontSize: 16,
    lineHeight: 23,
    fontWeight: '600',
    color: '#0F172A',
  },
  resultTextEmpty: {
    color: '#64748B',
    fontWeight: '500',
  },
});
