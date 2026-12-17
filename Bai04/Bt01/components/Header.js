import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/settingsStyles';

/**
 * Header — Thanh tiêu đề SettingsApp (My Settings)
 */
export default function Header({ isDarkMode, headerBg, strings }) {
  return (
    <View style={[styles.header, { backgroundColor: headerBg }]}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>SettingsApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>MY SETTINGS</Text>
          </View>
        </View>

        <View style={styles.themePill}>
          <Text style={styles.themePillText}>
            {isDarkMode ? strings.darkLabel : strings.lightLabel}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSub}>{strings.subtitle}</Text>
      <Text style={styles.headerMeta}>
        Bài 4 · AsyncStorage · Trần Huỳnh Vũ · CD-CNTT18B33
      </Text>
    </View>
  );
}
