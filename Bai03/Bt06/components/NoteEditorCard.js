import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles/noteStyles';

export const NOTE_CATEGORIES = ['Học tập', 'Công việc', 'Cá nhân', 'Ý tưởng'];

/**
 * NoteEditorCard — Thêm/sửa ghi chú, phân loại danh mục và dán từ Clipboard
 */
export default function NoteEditorCard({
  title,
  content,
  category,
  editingId,
  statusMsg,
  onChangeTitle,
  onChangeContent,
  onSelectCategory,
  onSave,
  onPaste,
  onCancelEdit,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>
          {editingId ? 'Chỉnh sửa ghi chú' : 'Soạn ghi chú mới'}
        </Text>
        {editingId ? (
          <View style={styles.editTag}>
            <Text style={styles.editTagText}>Đang sửa</Text>
          </View>
        ) : null}
      </View>

      <TextInput
        style={styles.input}
        value={title}
        onChangeText={onChangeTitle}
        placeholder="Tiêu đề ghi chú..."
        placeholderTextColor="#94A3B8"
      />

      <TextInput
        style={[styles.input, styles.inputArea]}
        value={content}
        onChangeText={onChangeContent}
        placeholder="Nội dung ghi chú (tự động lưu nháp khi chuyển xuống nền)..."
        placeholderTextColor="#94A3B8"
        multiline
      />

      <View style={styles.catRow}>
        {NOTE_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, active && styles.catChipActive]}
              onPress={() => onSelectCategory(cat)}
              activeOpacity={0.8}
            >
              <Text style={[styles.catChipText, active && styles.catChipTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.editorBtnRow}>
        <TouchableOpacity style={styles.primaryBtn} onPress={onSave} activeOpacity={0.85}>
          <Text style={styles.primaryBtnText}>
            {editingId ? '✓ Cập nhật' : '+ Lưu ghi chú'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.pasteBtn} onPress={onPaste} activeOpacity={0.85}>
          <Text style={styles.pasteBtnText}>↓ Dán</Text>
        </TouchableOpacity>

        {editingId ? (
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancelEdit}
            activeOpacity={0.85}
          >
            <Text style={styles.cancelBtnText}>Hủy</Text>
          </TouchableOpacity>
        ) : null}
      </View>

      {statusMsg ? (
        <View
          style={[
            styles.statusStrip,
            statusMsg.type === 'error' && styles.statusStripWarn,
          ]}
        >
          <Text style={styles.statusStripText}>{statusMsg.text}</Text>
        </View>
      ) : null}
    </View>
  );
}
