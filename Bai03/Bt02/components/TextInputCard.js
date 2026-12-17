import React from 'react';
import { View, Text, TextInput } from 'react-native';
import styles from '../styles/clipboardStyles';

/**
 * TextInputCard — Ô nhập văn bản, bộ đếm số ký tự và cảnh báo khi chưa nhập nội dung
 */
export default function TextInputCard({ value, onChangeText, errorMsg }) {
  const charCount = value.length;
  const wordCount = value.trim() ? value.trim().split(/\s+/).length : 0;

  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Nội dung văn bản</Text>
        <View style={[styles.charBadge, charCount === 0 && styles.charBadgeEmpty]}>
          <Text
            style={[
              styles.charBadgeText,
              charCount === 0 && styles.charBadgeTextEmpty,
            ]}
          >
            {charCount} ký tự
          </Text>
        </View>
      </View>

      <TextInput
        style={[styles.textInput, errorMsg ? styles.textInputError : null]}
        value={value}
        onChangeText={onChangeText}
        placeholder="Nhập nội dung văn bản cần sao chép..."
        placeholderTextColor="#94A3B8"
        multiline
        textAlignVertical="top"
      />

      <View style={styles.inputFooterRow}>
        <Text style={styles.inputMetaText}>Số từ: {wordCount}</Text>
        <Text style={styles.inputMetaText}>
          {charCount === 0 ? 'Chưa có nội dung' : `Độ dài: ${charCount} ký tự`}
        </Text>
      </View>

      {errorMsg ? (
        <View style={styles.errorBanner}>
          <Text style={styles.errorText}>! {errorMsg}</Text>
        </View>
      ) : null}
    </View>
  );
}
