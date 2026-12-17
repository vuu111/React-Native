import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import { NOTEBOOK_CATEGORIES } from '../data/sampleNotes';
import styles from '../styles/notebookStyles';

/**
 * NoteFormCard — Biểu mẫu thêm/sửa ghi chú (Mã, Tiêu đề, Nội dung, Danh mục)
 */
export default function NoteFormCard({
  code,
  title,
  content,
  category,
  editingCode,
  statusMsg,
  onChangeCode,
  onChangeTitle,
  onChangeContent,
  onSelectCategory,
  onSave,
  onSeedSample,
  onCancelEdit,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>
          {editingCode ? `Cập nhật ghi chú (${editingCode})` : 'Thêm ghi chú mới'}
        </Text>
      </View>

      <View style={styles.rowInputs}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          value={code}
          onChangeText={onChangeCode}
          placeholder="Mã (VD: NB11)"
          placeholderTextColor="#94A3B8"
          editable={!editingCode}
          autoCapitalize="characters"
        />
        <TextInput
          style={[styles.input, { flex: 2 }]}
          value={title}
          onChangeText={onChangeTitle}
          placeholder="Tiêu đề ghi chú..."
          placeholderTextColor="#94A3B8"
        />
      </View>

      <TextInput
        style={[styles.input, styles.inputArea]}
        value={content}
        onChangeText={onChangeContent}
        placeholder="Nội dung ghi chú..."
        placeholderTextColor="#94A3B8"
        multiline
      />

      <View style={styles.chipRow}>
        {NOTEBOOK_CATEGORIES.map((cat) => {
          const active = category === cat;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, active && styles.catChipActive]}
              onPress={() => onSelectCategory(cat)}
              activeOpacity={0.85}
            >
              <Text style={[styles.catChipText, active && styles.catChipTextActive]}>
                {cat}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.formBtnRow}>
        <TouchableOpacity style={styles.saveBtn} onPress={onSave} activeOpacity={0.85}>
          <Text style={styles.btnLabelWhite}>
            {editingCode ? '✓ Lưu cập nhật' : '+ Thêm ghi chú'}
          </Text>
        </TouchableOpacity>

        {editingCode ? (
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancelEdit}
            activeOpacity={0.85}
          >
            <Text style={styles.btnLabelDark}>Hủy</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.seedBtn}
            onPress={onSeedSample}
            activeOpacity={0.85}
          >
            <Text style={styles.btnLabelWhite}>+ 10 mẫu</Text>
          </TouchableOpacity>
        )}
      </View>

      {statusMsg ? (
        <View
          style={[
            styles.statusBanner,
            statusMsg.type === 'error' && styles.statusError,
          ]}
        >
          <Text style={styles.statusText}>{statusMsg.text}</Text>
        </View>
      ) : null}
    </View>
  );
}
