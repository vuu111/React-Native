import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/profileStyles';

const getInitials = (name) => {
  const parts = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'SV';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
};

/**
 * ProfileSummaryCard — Hiển thị hồ sơ đã đọc tự động từ AsyncStorage + nút nạp lại form & xóa hồ sơ
 */
export default function ProfileSummaryCard({
  savedProfile,
  onLoadToForm,
  onRequestDelete,
}) {
  return (
    <View style={styles.profileCard}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Hồ sơ đã lưu (AsyncStorage)</Text>
      </View>

      {!savedProfile ? (
        <View style={styles.emptyProfileBox}>
          <Text style={styles.emptyProfileText}>
            Chưa có dữ liệu hồ sơ trong AsyncStorage. Hãy điền đầy đủ thông tin ở biểu mẫu trên và nhấn "Lưu hồ sơ".
          </Text>
        </View>
      ) : (
        <>
          <View style={styles.avatarBanner}>
            <View style={styles.avatarCircle}>
              <Text style={styles.avatarText}>
                {getInitials(savedProfile.fullName)}
              </Text>
            </View>
            <View style={{ flex: 1 }}>
              <Text style={styles.profileName}>{savedProfile.fullName}</Text>
              <Text style={styles.profileSub}>
                {savedProfile.studentId} · {savedProfile.className}
              </Text>
            </View>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Mã sinh viên</Text>
            <Text style={styles.infoVal}>{savedProfile.studentId}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Họ và tên</Text>
            <Text style={styles.infoVal}>{savedProfile.fullName}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Lớp</Text>
            <Text style={styles.infoVal}>{savedProfile.className}</Text>
          </View>
          <View style={styles.infoRow}>
            <Text style={styles.infoKey}>Email</Text>
            <Text style={styles.infoVal}>{savedProfile.email}</Text>
          </View>
          <View style={[styles.infoRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.infoKey}>Sở thích</Text>
            <Text style={styles.infoVal}>{savedProfile.hobbies}</Text>
          </View>

          <Text style={styles.updatedStamp}>
            Lưu gần nhất: {savedProfile.updatedAt}
          </Text>

          <View style={styles.profileBtnRow}>
            <TouchableOpacity
              style={styles.editLoadedBtn}
              activeOpacity={0.85}
              onPress={onLoadToForm}
            >
              <Text style={styles.editLoadedText}>✎ Nạp vào form sửa</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.deleteProfileBtn}
              activeOpacity={0.85}
              onPress={onRequestDelete}
            >
              <Text style={styles.deleteProfileText}>✕ Xóa hồ sơ</Text>
            </TouchableOpacity>
          </View>
        </>
      )}
    </View>
  );
}
