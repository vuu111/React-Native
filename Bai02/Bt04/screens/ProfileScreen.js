import React from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/multiScreenStyles';
import { ITEMS_DATA, STUDENT_PROFILE } from '../data/itemsData';
import { useAppContext } from '../data/AppContext';

export default function ProfileScreen({ navigation }) {
  const { registeredIds } = useAppContext();
  const registeredList = ITEMS_DATA.filter((item) => registeredIds.includes(item.id));

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.heroHeader}>
          <View style={styles.heroTopRow}>
            <View>
              <Text style={styles.heroTitle}>Hồ sơ Cá nhân</Text>
              <Text style={styles.heroSub}>Tab Cá nhân · MultiScreenApp</Text>
            </View>
            <View style={styles.appPill}>
              <Text style={styles.appPillText}>SINH VIÊN</Text>
            </View>
          </View>
        </View>

        <View style={styles.profileCard}>
          <View style={styles.avatarCircle}>
            <Text style={styles.avatarInitials}>{STUDENT_PROFILE.avatarText}</Text>
          </View>
          <Text style={styles.profileName}>{STUDENT_PROFILE.name}</Text>
          <Text style={styles.profileRole}>{STUDENT_PROFILE.department}</Text>

          <View style={[styles.profileRow, { marginTop: 14 }]}>
            <Text style={styles.profileKey}>Mã sinh viên</Text>
            <Text style={styles.profileVal}>{STUDENT_PROFILE.mssv}</Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileKey}>Lớp</Text>
            <Text style={styles.profileVal}>{STUDENT_PROFILE.className}</Text>
          </View>
          <View style={styles.profileRow}>
            <Text style={styles.profileKey}>Trường</Text>
            <Text style={styles.profileVal}>{STUDENT_PROFILE.school}</Text>
          </View>
          <View style={[styles.profileRow, { borderBottomWidth: 0 }]}>
            <Text style={styles.profileKey}>Chuyên đề đã đăng ký</Text>
            <Text style={[styles.profileVal, { color: '#4F46E5' }]}>
              {registeredList.length} / {ITEMS_DATA.length}
            </Text>
          </View>
        </View>

        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Chuyên đề đã đăng ký</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ListTab')}>
              <Text style={styles.sectionLink}>+ Chọn thêm</Text>
            </TouchableOpacity>
          </View>

          {registeredList.length === 0 ? (
            <Text style={styles.emptyText}>
              Bạn chưa đăng ký chuyên đề nào. Hãy mở tab Danh sách để chọn!
            </Text>
          ) : (
            registeredList.map((item) => (
              <TouchableOpacity
                key={item.id}
                style={styles.quickCard}
                activeOpacity={0.88}
                onPress={() => navigation.navigate('DetailScreen', { item })}
              >
                <View style={styles.quickInfo}>
                  <Text style={styles.quickTitle}>{item.title}</Text>
                  <Text style={styles.quickMeta}>
                    {item.date} · {item.location}
                  </Text>
                </View>
                <View style={styles.arrowBadge}>
                  <Text style={styles.arrowText}>›</Text>
                </View>
              </TouchableOpacity>
            ))
          )}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
