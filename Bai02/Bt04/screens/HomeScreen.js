import React from 'react';
import {
  SafeAreaView,
  ScrollView,
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';
import styles from '../styles/multiScreenStyles';
import { ITEMS_DATA, STUDENT_PROFILE } from '../data/itemsData';
import { useAppContext } from '../data/AppContext';

export default function HomeScreen({ navigation }) {
  const { registeredIds } = useAppContext();
  const featuredItem = ITEMS_DATA[0];
  const quickItems = ITEMS_DATA.slice(1, 4);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Header thương hiệu MultiScreenApp */}
        <View style={styles.heroHeader}>
          <View style={styles.heroTopRow}>
            <View>
              <View style={styles.brandRow}>
                <Text style={styles.heroTitle}>IT Explorer</Text>
                <View style={styles.appPill}>
                  <Text style={styles.appPillText}>MultiScreenApp</Text>
                </View>
              </View>
              <Text style={styles.heroSub}>
                Xin chào, {STUDENT_PROFILE.name} · {STUDENT_PROFILE.mssv}
              </Text>
            </View>

            <TouchableOpacity
              style={styles.studentChip}
              onPress={() => navigation.navigate('ProfileTab')}
              activeOpacity={0.85}
            >
              <Text style={styles.studentChipText}>👤 {STUDENT_PROFILE.avatarText}</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* Thống kê nhanh */}
        <View style={styles.sectionWrap}>
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>{ITEMS_DATA.length}</Text>
              <Text style={styles.statLabel}>Chuyên đề</Text>
            </View>
            <View style={[styles.statBox, { borderTopColor: '#10B981' }]}>
              <Text style={styles.statNumber}>{registeredIds.length}</Text>
              <Text style={styles.statLabel}>Đã đăng ký</Text>
            </View>
            <View style={[styles.statBox, { borderTopColor: '#F59E0B' }]}>
              <Text style={styles.statNumber}>3 Tabs</Text>
              <Text style={styles.statLabel}>Stack + Tab</Text>
            </View>
          </View>
        </View>

        {/* Sự kiện nổi bật (bấm để mở DetailScreen qua Stack Navigation) */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Chuyên đề nổi bật</Text>
            <TouchableOpacity onPress={() => navigation.navigate('ListTab')}>
              <Text style={styles.sectionLink}>Xem danh sách →</Text>
            </TouchableOpacity>
          </View>

          <TouchableOpacity
            style={styles.featuredCard}
            activeOpacity={0.9}
            onPress={() => navigation.navigate('DetailScreen', { item: featuredItem })}
          >
            <View style={styles.featuredImgWrap}>
              <Image
                source={{ uri: featuredItem.image }}
                style={styles.featuredImg}
                resizeMode="cover"
              />
              {featuredItem.badge ? (
                <View style={styles.floatingBadge}>
                  <Text style={styles.floatingBadgeText}>★ {featuredItem.badge}</Text>
                </View>
              ) : null}
              <View style={styles.ratingPill}>
                <Text style={styles.ratingPillText}>★ {featuredItem.rating}</Text>
              </View>
            </View>

            <View style={styles.featuredBody}>
              <View style={styles.categoryTag}>
                <Text style={styles.categoryTagText}>{featuredItem.category}</Text>
              </View>
              <Text style={styles.featuredTitle}>{featuredItem.title}</Text>
              <Text style={styles.featuredDesc}>{featuredItem.shortDesc}</Text>

              <TouchableOpacity
                style={styles.primaryBtn}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('DetailScreen', { item: featuredItem })}
              >
                <Text style={styles.primaryBtnText}>Xem chi tiết chuyên đề</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.secondaryBtn}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('ListTab')}
              >
                <Text style={styles.secondaryBtnText}>Mở toàn bộ Danh sách →</Text>
              </TouchableOpacity>
            </View>
          </TouchableOpacity>
        </View>

        {/* Gợi ý truy cập nhanh */}
        <View style={styles.sectionWrap}>
          <View style={styles.sectionTitleRow}>
            <Text style={styles.sectionTitle}>Gợi ý dành cho bạn</Text>
          </View>

          {quickItems.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.quickCard}
              activeOpacity={0.88}
              onPress={() => navigation.navigate('DetailScreen', { item })}
            >
              <Image source={{ uri: item.image }} style={styles.quickImg} resizeMode="cover" />
              <View style={styles.quickInfo}>
                <Text style={styles.quickTitle} numberOfLines={1}>
                  {item.title}
                </Text>
                <Text style={styles.quickMeta}>
                  {item.category} · {item.date}
                </Text>
              </View>
              <View style={styles.arrowBadge}>
                <Text style={styles.arrowText}>›</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
