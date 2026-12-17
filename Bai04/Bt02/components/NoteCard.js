import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/notebookStyles';

/**
 * NoteCard — Thẻ hiển thị từng ghi chú trong FlatList (Mã, Tiêu đề, Nội dung, Danh mục, Ngày cập nhật)
 */
export default function NoteCard({ note, onEdit, onDelete }) {
  return (
    <View style={styles.noteCard}>
      <View style={styles.noteTopRow}>
        <View style={styles.noteBadges}>
          <View style={styles.codeBadge}>
            <Text style={styles.codeBadgeText}>{note.code}</Text>
          </View>
          <View style={styles.catPill}>
            <Text style={styles.catPillText}>{note.category}</Text>
          </View>
        </View>
        <Text style={styles.noteDate}>Cập nhật: {note.updatedAt}</Text>
      </View>

      <Text style={styles.noteTitle}>{note.title}</Text>
      <Text style={styles.noteContent}>{note.content}</Text>

      <View style={styles.noteActions}>
        <TouchableOpacity
          style={styles.miniEditBtn}
          onPress={() => onEdit(note)}
          activeOpacity={0.85}
        >
          <Text style={styles.miniBtnText}>✎ Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.miniDelBtn}
          onPress={() => onDelete(note)}
          activeOpacity={0.85}
        >
          <Text style={styles.miniBtnText}>✕ Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
