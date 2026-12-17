import React from 'react';
import { View, Text, Switch, TouchableOpacity } from 'react-native';
import styles from '../styles/settingsStyles';

/**
 * AppearanceSwitchCard — Switch Sáng/Tối, Switch Thông báo và nút Lưu / Khôi phục mặc định
 */
export default function AppearanceSwitchCard({
  settings,
  theme,
  strings,
  statusMsg,
  onToggleDarkMode,
  onToggleNotifications,
  onSave,
  onRequestReset,
}) {
  return (
    <View
      style={[
        styles.card,
        { backgroundColor: theme.card, borderColor: theme.cardBorder },
      ]}
    >
      <Text style={[styles.cardTitle, { color: theme.textPrimary }]}>
        {strings.systemSection}
      </Text>

      <View style={[styles.switchRow, { borderBottomColor: theme.divider }]}>
        <View style={styles.switchLeft}>
          <Text style={[styles.switchTitle, { color: theme.textPrimary }]}>
            {strings.darkModeTitle}
          </Text>
          <Text style={[styles.switchDesc, { color: theme.textMuted }]}>
            {strings.darkModeDesc}
          </Text>
        </View>
        <Switch
          value={settings.isDarkMode}
          onValueChange={onToggleDarkMode}
          trackColor={{ false: '#CBD5E1', true: '#6366F1' }}
          thumbColor="#FFFFFF"
        />
      </View>

      <View
        style={[
          styles.switchRow,
          { borderBottomWidth: 0, marginBottom: 10 },
        ]}
      >
        <View style={styles.switchLeft}>
          <Text style={[styles.switchTitle, { color: theme.textPrimary }]}>
            {strings.notifyTitle}
          </Text>
          <Text style={[styles.switchDesc, { color: theme.textMuted }]}>
            {settings.notificationsEnabled
              ? strings.notifyOn
              : strings.notifyOff}
          </Text>
        </View>
        <Switch
          value={settings.notificationsEnabled}
          onValueChange={onToggleNotifications}
          trackColor={{ false: '#CBD5E1', true: '#10B981' }}
          thumbColor="#FFFFFF"
        />
      </View>

      <View style={styles.btnRow}>
        <TouchableOpacity
          style={styles.saveBtn}
          onPress={onSave}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>{strings.saveBtn}</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resetBtn}
          onPress={onRequestReset}
          activeOpacity={0.85}
        >
          <Text style={styles.btnText}>{strings.resetBtn}</Text>
        </TouchableOpacity>
      </View>

      {statusMsg ? (
        <View
          style={[
            styles.statusStrip,
            statusMsg.type === 'error' && styles.statusStripError,
          ]}
        >
          <Text style={styles.statusStripText}>{statusMsg.text}</Text>
        </View>
      ) : null}
    </View>
  );
}
