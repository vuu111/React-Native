import React from 'react';
import { View, Text, TextInput, TouchableOpacity } from 'react-native';
import styles from '../styles/settingsStyles';

const FONT_SIZE_OPTIONS = [
  { key: 'small', labelVi: 'Nhỏ (13)', labelEn: 'Small (13)', size: 13 },
  { key: 'medium', labelVi: 'Vừa (15)', labelEn: 'Medium (15)', size: 15 },
  { key: 'large', labelVi: 'Lớn (18)', labelEn: 'Large (18)', size: 18 },
];

const LANGUAGE_OPTIONS = [
  { key: 'vi', label: 'Tiếng Việt' },
  { key: 'en', label: 'English' },
];

/**
 * PersonalSettingsCard — Form cài đặt Họ tên, Email, Ngôn ngữ và Cỡ chữ
 */
export default function PersonalSettingsCard({
  settings,
  theme,
  strings,
  onUpdateField,
  onChangeLanguage,
  onChangeFontSize,
}) {
  const activeFontSize =
    FONT_SIZE_OPTIONS.find((f) => f.key === settings.fontSize)?.size || 15;

  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.cardBorder },
      ]}
    >
      <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
        {strings.personalSection}
      </Text>

      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {strings.fullNameLabel}
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.inputBg,
              borderColor: theme.inputBorder,
              color: theme.textPrimary,
              fontSize: activeFontSize,
            },
          ]}
          value={settings.fullName}
          onChangeText={(val) => onUpdateField('fullName', val)}
          placeholder={strings.fullNamePlaceholder}
          placeholderTextColor={theme.textMuted}
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {strings.emailLabel}
        </Text>
        <TextInput
          style={[
            styles.input,
            {
              backgroundColor: theme.inputBg,
              borderColor: theme.inputBorder,
              color: theme.textPrimary,
              fontSize: activeFontSize,
            },
          ]}
          value={settings.email}
          onChangeText={(val) => onUpdateField('email', val)}
          placeholder="example@gmail.com"
          placeholderTextColor={theme.textMuted}
          keyboardType="email-address"
          autoCapitalize="none"
        />
      </View>

      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {strings.languageLabel}
        </Text>
        <View style={styles.chipRow}>
          {LANGUAGE_OPTIONS.map((lang) => {
            const active = settings.language === lang.key;
            return (
              <TouchableOpacity
                key={lang.key}
                style={[
                  styles.chip,
                  { backgroundColor: theme.chipBg, borderColor: theme.chipBorder },
                  active && styles.chipActive,
                ]}
                onPress={() => onChangeLanguage(lang.key)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: theme.textSecondary },
                    active && styles.chipTextActive,
                  ]}
                >
                  {lang.label}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View style={styles.fieldGroup}>
        <Text style={[styles.label, { color: theme.textSecondary }]}>
          {strings.fontSizeLabel}
        </Text>
        <View style={styles.chipRow}>
          {FONT_SIZE_OPTIONS.map((item) => {
            const active = settings.fontSize === item.key;
            return (
              <TouchableOpacity
                key={item.key}
                style={[
                  styles.chip,
                  { backgroundColor: theme.chipBg, borderColor: theme.chipBorder },
                  active && styles.chipActive,
                ]}
                onPress={() => onChangeFontSize(item.key)}
                activeOpacity={0.85}
              >
                <Text
                  style={[
                    styles.chipText,
                    { color: theme.textSecondary },
                    active && styles.chipTextActive,
                  ]}
                >
                  {settings.language === 'en' ? item.labelEn : item.labelVi}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      <View
        style={[
          styles.previewBox,
          {
            backgroundColor: theme.previewBg,
            borderColor: theme.previewBorder,
          },
        ]}
      >
        <Text style={[styles.previewLabel, { color: theme.textMuted }]}>
          {strings.previewTitle}
        </Text>
        <Text
          style={[
            styles.previewSample,
            { color: theme.textPrimary, fontSize: activeFontSize },
          ]}
        >
          {settings.fullName || 'Trần Huỳnh Vũ'} ·{' '}
          {settings.email || 'tranvu@gmail.com'}
        </Text>
      </View>
    </View>
  );
}
