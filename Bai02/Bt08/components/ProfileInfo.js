import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/travelStyles';

/**
 * Component ProfileInfo: Hiển thị thông tin cá nhân người dùng
 */
export default function ProfileInfo({ profile, favoriteCount, totalDestinations }) {
  return (
    <View style={styles.profileCard}>
      <View style={styles.avatarCircle}>
        <Text style={styles.avatarText}>{profile.avatarText}</Text>
      </View>
      <Text style={styles.profileName}>{profile.name}</Text>
      <Text style={styles.profileSub}>{profile.homeCity}</Text>

      <View style={[styles.infoRow, { marginTop: 14 }]}>
        <Text style={styles.infoKey}>MSSV</Text>
        <Text style={styles.infoVal}>{profile.mssv}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoKey}>Lớp</Text>
        <Text style={styles.infoVal}>{profile.className}</Text>
      </View>
      <View style={styles.infoRow}>
        <Text style={styles.infoKey}>Địa điểm đã lưu</Text>
        <Text style={[styles.infoVal, { color: '#0F766E' }]}>
          {favoriteCount} / {totalDestinations} điểm
        </Text>
      </View>
      <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
        <Text style={styles.infoKey}>Sở thích</Text>
        <Text style={[styles.infoVal, { flex: 1, marginLeft: 12, textAlign: 'right' }]}>
          {profile.bio}
        </Text>
      </View>
    </View>
  );
}
