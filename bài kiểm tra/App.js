import React, { useState } from 'react';
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  Keyboard,
} from 'react-native';

export default function App() {
  // State lưu nội dung đang nhập trong TextInput
  const [inputText, setInputText] = useState('');
  // State lưu nội dung hợp lệ đã xác nhận lưu
  const [savedText, setSavedText] = useState('');

  // Xử lý khi nhấn nút Lưu
  const handleSave = () => {
    const trimmedText = inputText.trim();
    if (trimmedText === '') {
      // Nếu rỗng hoặc chỉ toàn khoảng trắng thì không ghi đè kết quả cũ
      return;
    }
    setSavedText(trimmedText);
    Keyboard.dismiss();
  };

  // Xử lý khi nhấn nút Xóa
  const handleClear = () => {
    setInputText('');
    setSavedText('');
    Keyboard.dismiss();
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Ghi nhớ nhanh</Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập nội dung cần lưu..."
        value={inputText}
        onChangeText={setInputText}
      />

      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>Lưu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.clearButton]}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.resultBox}>
        <Text style={styles.resultText}>
          {savedText ? `Nội dung đã lưu: ${savedText}` : 'Chưa lưu nội dung'}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F7FA',
    justifyContent: 'center',
    padding: 24,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#1E293B',
    textAlign: 'center',
    marginBottom: 24,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 8,
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  buttonGroup: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  button: {
    width: '48%',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  saveButton: {
    backgroundColor: '#2563EB',
  },
  clearButton: {
    backgroundColor: '#DC2626',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '600',
  },
  resultBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 8,
    padding: 16,
  },
  resultText: {
    fontSize: 16,
    color: '#0F172A',
    textAlign: 'center',
  },
});
