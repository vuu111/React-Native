import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/profileStyles';

/**
 * Header — Thanh tiêu đề ứng dụng hồ sơ cá nhân (ProfileApp)
 */
export default function Header({ hasSavedProfile }) {
  return (
    <View style={styles.header}>
      <View style={styles.headerTopRow}>
        <View style={styles.brandRow}>
          <Text style={styles.appTitle}>ProfileApp</Text>
          <View style={styles.appBadge}>
            <Text style={styles.appBadgeText}>ASYNC STORAGE</Text>
          </View>
        </View>

        <View
          style={[
            styles.storagePill,
            hasSavedProfile ? styles.storageSaved : styles.storageEmpty,
          ]}
        >
          <View
            style={[
              styles.storageDot,
              { backgroundColor: hasSavedProfile ? '#34D399' : '#CBD5E1' },
            ]}
          />
          <Text style={styles.storageText}>
            {hasSavedProfile ? 'Đã lưu hồ sơ' : 'Chưa có hồ sơ'}
          </Text>
        </View>
      </View>

      <Text style={styles.headerSub}>Ứng dụng hồ sơ cá nhân</Text>
      <Text style={styles.headerMeta}>
        Bài 3 · AsyncStorage API · Trần Huỳnh Vũ · CD-CNTT18B33
      </Text>
    </View>
  );
}
