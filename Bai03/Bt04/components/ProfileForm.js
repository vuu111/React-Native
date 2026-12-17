import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles/profileStyles';

const FORM_FIELDS = [
  {
    key: 'studentId',
    label: 'Mã sinh viên',
    placeholder: 'VD: CD-CNTT18B33',
    autoCapitalize: 'characters',
  },
  {
    key: 'fullName',
    label: 'Họ và tên',
    placeholder: 'VD: Trần Huỳnh Vũ',
    autoCapitalize: 'words',
  },
  {
    key: 'className',
    label: 'Lớp',
    placeholder: 'VD: CĐ-CNTT18B',
    autoCapitalize: 'characters',
  },
  {
    key: 'email',
    label: 'Email',
    placeholder: 'VD: tranvu@gmail.com',
    keyboardType: 'email-address',
    autoCapitalize: 'none',
  },
  {
    key: 'hobbies',
    label: 'Sở thích',
    placeholder: 'VD: Lập trình React Native, đọc sách công nghệ, cầu lông',
    multiline: true,
  },
];

const FEEDBACK_STYLE = {
  success: styles.feedbackSuccess,
  error: styles.feedbackError,
  info: styles.feedbackInfo,
};

/**
 * ProfileForm — Form nhập 5 thông tin cá nhân, kiểm tra bắt buộc và nút Lưu / Cập nhật
 */
export default function ProfileForm({
  formData,
  errors,
  hasSavedProfile,
  feedback,
  onChangeField,
  onSubmit,
  onResetForm,
}) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Thông tin hồ sơ sinh viên</Text>
        <View style={styles.modePill}>
          <Text style={styles.modePillText}>
            {hasSavedProfile ? 'Chế độ Cập nhật' : 'Tạo hồ sơ mới'}
          </Text>
        </View>
      </View>

      {FORM_FIELDS.map((field) => {
        const hasError = Boolean(errors[field.key]);
        return (
          <View key={field.key} style={styles.fieldGroup}>
            <View style={styles.fieldLabelRow}>
              <Text style={styles.fieldLabel}>
                {field.label} <Text style={styles.requiredMark}>*</Text>
              </Text>
            </View>

            <TextInput
              style={[
                styles.input,
                field.multiline && styles.inputMultiline,
                hasError && styles.inputError,
              ]}
              value={formData[field.key]}
              onChangeText={(text) => onChangeField(field.key, text)}
              placeholder={field.placeholder}
              placeholderTextColor="#94A3B8"
              keyboardType={field.keyboardType || 'default'}
              autoCapitalize={field.autoCapitalize || 'sentences'}
              multiline={Boolean(field.multiline)}
            />

            {hasError ? (
              <Text style={styles.fieldErrorText}>! {errors[field.key]}</Text>
            ) : null}
          </View>
        );
      })}

      <View style={styles.formActionsRow}>
        <TouchableOpacity
          style={[styles.primaryBtn, hasSavedProfile && styles.updateBtn]}
          activeOpacity={0.85}
          onPress={onSubmit}
        >
          <Text style={styles.primaryBtnText}>
            {hasSavedProfile ? '✓ Cập nhật hồ sơ' : '✓ Lưu hồ sơ'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryBtn}
          activeOpacity={0.85}
          onPress={onResetForm}
        >
          <Text style={styles.secondaryBtnText}>Làm mới</Text>
        </TouchableOpacity>
      </View>

      {feedback ? (
        <View
          style={[
            styles.feedbackBanner,
            FEEDBACK_STYLE[feedback.type] || styles.feedbackInfo,
          ]}
        >
          <Text style={styles.feedbackText}>{feedback.text}</Text>
        </View>
      ) : null}
    </View>
  );
}
