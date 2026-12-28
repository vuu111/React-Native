import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles/studentStyles';

/**
 * ClassStatsCard — Quản lý CRUD lớp học (classes) và thống kê số SV + điểm TB từng lớp
 */
export default function ClassStatsCard({
  classes,
  classNameInput,
  editingClassId,
  filterClassId,
  onChangeClassName,
  onSaveClass,
  onCancelEditClass,
  onEditClass,
  onDeleteClass,
  onFilterByClass,
  onResetSample,
}) {
  return (
    <View style={[styles.card, styles.cardClassAccent]}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>
          {editingClassId ? 'Cập nhật tên lớp học' : 'Quản lý & thống kê lớp học'}
        </Text>
        <View style={[styles.countPill, styles.countPillGreen]}>
          <Text style={[styles.countPillText, styles.countPillTextGreen]}>
            {classes.length} lớp
          </Text>
        </View>
      </View>

      <TextInput
        style={styles.input}
        value={classNameInput}
        onChangeText={onChangeClassName}
        placeholder="Nhập tên lớp (VD: CĐ-CNTT18C)..."
        placeholderTextColor="#94A3B8"
      />

      <View style={[styles.formBtnRow, { marginBottom: 14 }]}>
        <TouchableOpacity
          style={styles.greenBtn}
          onPress={onSaveClass}
          activeOpacity={0.85}
        >
          <Text style={styles.btnLabelWhite}>
            {editingClassId ? '✓ Lưu lớp' : '+ Thêm lớp'}
          </Text>
        </TouchableOpacity>

        {editingClassId ? (
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancelEditClass}
            activeOpacity={0.85}
          >
            <Text style={styles.btnLabelDark}>Hủy</Text>
          </TouchableOpacity>
        ) : (
          <TouchableOpacity
            style={styles.amberBtn}
            onPress={onResetSample}
            activeOpacity={0.85}
          >
            <Text style={styles.btnLabelWhite}>↺ Dữ liệu mẫu</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.inputLabel}>
        Danh sách lớp & thống kê (nhấn vào lớp để lọc sinh viên):
      </Text>

      {classes.length === 0 ? (
        <Text style={[styles.emptyText, { paddingVertical: 12 }]}>
          Chưa có lớp học nào. Hãy thêm lớp mới ở trên.
        </Text>
      ) : (
        classes.map((cls) => {
          const isSelected = filterClassId === cls.id;
          const avgText =
            cls.avg_score !== null && cls.avg_score !== undefined
              ? Number(cls.avg_score).toFixed(2)
              : '--';

          return (
            <TouchableOpacity
              key={cls.id}
              style={[
                styles.classStatItem,
                isSelected && styles.classStatItemActive,
              ]}
              onPress={() => onFilterByClass(cls.id)}
              activeOpacity={0.82}
            >
              <View style={styles.classStatLeft}>
                <Text style={styles.classStatName}>{cls.name}</Text>
                <Text style={styles.classStatMeta}>
                  {cls.student_count} sinh viên · Điểm TB: {avgText}
                </Text>
              </View>

              <View style={styles.classStatActions}>
                <TouchableOpacity
                  style={styles.miniEditBtn}
                  onPress={() => onEditClass(cls)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.miniBtnText}>Sửa</Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={styles.miniDelBtn}
                  onPress={() => onDeleteClass(cls)}
                  activeOpacity={0.85}
                >
                  <Text style={styles.miniBtnText}>Xóa</Text>
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          );
        })
      )}
    </View>
  );
}
