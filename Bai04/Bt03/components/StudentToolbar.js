import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles/studentStyles';

/**
 * StudentToolbar — Tìm kiếm (mã/họ tên), lọc theo lớp học và sắp xếp (họ tên / điểm)
 */
export default function StudentToolbar({
  classes,
  searchQuery,
  filterClassId,
  sortBy,
  sortDir,
  resultCount,
  onChangeSearch,
  onSelectFilterClass,
  onToggleSort,
}) {
  const isNameActive = sortBy === 'fullname';
  const isScoreActive = sortBy === 'score';

  return (
    <View>
      <TextInput
        style={styles.searchInput}
        value={searchQuery}
        onChangeText={onChangeSearch}
        placeholder="Tìm kiếm sinh viên theo mã hoặc họ tên..."
        placeholderTextColor="#94A3B8"
      />

      <View style={styles.chipRow}>
        <TouchableOpacity
          style={[styles.chip, filterClassId === null && styles.chipActive]}
          onPress={() => onSelectFilterClass(null)}
          activeOpacity={0.85}
        >
          <Text
            style={[
              styles.chipText,
              filterClassId === null && styles.chipTextActive,
            ]}
          >
            Tất cả lớp
          </Text>
        </TouchableOpacity>

        {classes.map((cls) => {
          const active = filterClassId === cls.id;
          return (
            <TouchableOpacity
              key={cls.id}
              style={[styles.chip, active && styles.chipActive]}
              onPress={() => onSelectFilterClass(cls.id)}
              activeOpacity={0.85}
            >
              <Text style={[styles.chipText, active && styles.chipTextActive]}>
                {cls.name} ({cls.student_count})
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>

      <View style={styles.sortRow}>
        <Text style={styles.sortLabel}>Sắp xếp:</Text>

        <TouchableOpacity
          style={[styles.sortBtn, isNameActive && styles.sortBtnActive]}
          onPress={() => onToggleSort('fullname')}
          activeOpacity={0.85}
        >
          <Text
            style={[
              styles.sortBtnText,
              isNameActive && styles.sortBtnTextActive,
            ]}
          >
            Họ tên {isNameActive ? (sortDir === 'ASC' ? '↑ A–Z' : '↓ Z–A') : ''}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.sortBtn, isScoreActive && styles.sortBtnActive]}
          onPress={() => onToggleSort('score')}
          activeOpacity={0.85}
        >
          <Text
            style={[
              styles.sortBtnText,
              isScoreActive && styles.sortBtnTextActive,
            ]}
          >
            Điểm {isScoreActive ? (sortDir === 'DESC' ? '↓ Cao–Thấp' : '↑ Thấp–Cao') : ''}
          </Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.resultMetaText}>
        Hiển thị {resultCount} sinh viên
      </Text>
    </View>
  );
}
