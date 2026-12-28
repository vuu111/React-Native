import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles/studentStyles';

/**
 * StudentFormCard — Biểu mẫu thêm / cập nhật sinh viên (students)
 */
export default function StudentFormCard({
  classes,
  form,
  editingStudentId,
  onChangeField,
  onSaveStudent,
  onCancelEdit,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>
          {editingStudentId
            ? `Cập nhật sinh viên (${form.code})`
            : 'Thêm sinh viên mới'}
        </Text>
      </View>

      <View style={styles.rowInputs}>
        <TextInput
          style={[styles.input, { flex: 1 }]}
          value={form.code}
          onChangeText={(text) => onChangeField('code', text)}
          placeholder="Mã SV (SV025)"
          placeholderTextColor="#94A3B8"
          autoCapitalize="characters"
        />
        <TextInput
          style={[styles.input, { flex: 1.8 }]}
          value={form.fullname}
          onChangeText={(text) => onChangeField('fullname', text)}
          placeholder="Họ và tên sinh viên"
          placeholderTextColor="#94A3B8"
        />
      </View>

      <TextInput
        style={styles.input}
        value={form.email}
        onChangeText={(text) => onChangeField('email', text)}
        placeholder="Email (VD: sv025@student.edu.vn)"
        placeholderTextColor="#94A3B8"
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <View style={styles.rowInputs}>
        <TextInput
          style={[styles.input, { flex: 1.4 }]}
          value={form.phone}
          onChangeText={(text) => onChangeField('phone', text)}
          placeholder="Số điện thoại (9–11 số)"
          placeholderTextColor="#94A3B8"
          keyboardType="phone-pad"
        />
        <TextInput
          style={[styles.input, { flex: 1 }]}
          value={form.score}
          onChangeText={(text) => onChangeField('score', text)}
          placeholder="Điểm (0–10)"
          placeholderTextColor="#94A3B8"
          keyboardType="decimal-pad"
        />
      </View>

      <Text style={styles.inputLabel}>Chọn lớp học:</Text>
      {classes.length === 0 ? (
        <Text style={[styles.studentInfo, { marginBottom: 10, color: '#DC2626' }]}>
          Chưa có lớp học nào. Hãy chuyển sang mục "Lớp học" để tạo lớp trước.
        </Text>
      ) : (
        <View style={styles.chipRow}>
          {classes.map((cls) => {
            const active = Number(form.classId) === cls.id;
            return (
              <TouchableOpacity
                key={cls.id}
                style={[styles.chip, active && styles.chipActive]}
                onPress={() => onChangeField('classId', cls.id)}
                activeOpacity={0.85}
              >
                <Text style={[styles.chipText, active && styles.chipTextActive]}>
                  {cls.name}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      )}

      <View style={styles.formBtnRow}>
        <TouchableOpacity
          style={styles.primaryBtn}
          onPress={onSaveStudent}
          activeOpacity={0.85}
        >
          <Text style={styles.btnLabelWhite}>
            {editingStudentId ? '✓ Lưu cập nhật' : '+ Thêm sinh viên'}
          </Text>
        </TouchableOpacity>

        {editingStudentId ? (
          <TouchableOpacity
            style={styles.cancelBtn}
            onPress={onCancelEdit}
            activeOpacity={0.85}
          >
            <Text style={styles.btnLabelDark}>Hủy</Text>
          </TouchableOpacity>
        ) : null}
      </View>
    </View>
  );
}
