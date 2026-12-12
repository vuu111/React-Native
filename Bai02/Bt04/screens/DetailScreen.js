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
import { ITEMS_DATA } from '../data/itemsData';
import { useAppContext } from '../data/AppContext';

export default function DetailScreen({ route, navigation }) {
  const item = route?.params?.item || ITEMS_DATA[0];
  const { isRegistered, toggleRegister } = useAppContext();
  const registered = isRegistered(item.id);

  return (
    <SafeAreaView style={styles.detailContainer}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Ảnh đầu trang kèm nút quay lại nổi */}
        <View style={styles.detailHeroWrap}>
          <Image source={{ uri: item.image }} style={styles.detailHeroImg} resizeMode="cover" />
          <TouchableOpacity
            style={styles.detailBackFloating}
            activeOpacity={0.85}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.detailBackFloatingText}>← Quay lại</Text>
          </TouchableOpacity>
          <View style={styles.ratingPill}>
            <Text style={styles.ratingPillText}>★ {item.rating}</Text>
          </View>
        </View>

        {/* Bảng thông tin chi tiết */}
        <View style={styles.detailSheet}>
          <View style={styles.detailHeaderRow}>
            <View style={styles.categoryTag}>
              <Text style={styles.categoryTagText}>{item.category}</Text>
            </View>
            {registered ? (
              <View style={styles.registeredPill}>
                <Text style={styles.registeredPillText}>✓ Đã đăng ký tham gia</Text>
              </View>
            ) : null}
          </View>

          <Text style={styles.detailTitle}>{item.title}</Text>

          <View style={styles.infoGrid}>
            <View style={styles.infoTile}>
              <Text style={styles.infoTileLabel}>THỜI GIAN</Text>
              <Text style={styles.infoTileValue}>{item.date}</Text>
            </View>
            <View style={[styles.infoTile, { borderLeftColor: '#10B981' }]}>
              <Text style={styles.infoTileLabel}>THỜI LƯỢNG</Text>
              <Text style={styles.infoTileValue}>{item.duration}</Text>
            </View>
            <View style={[styles.infoTile, { borderLeftColor: '#F59E0B' }]}>
              <Text style={styles.infoTileLabel}>ĐỊA ĐIỂM</Text>
              <Text style={styles.infoTileValue}>{item.location}</Text>
            </View>
            <View style={[styles.infoTile, { borderLeftColor: '#0EA5E9' }]}>
              <Text style={styles.infoTileLabel}>DIỄN GIẢ</Text>
              <Text style={styles.infoTileValue}>{item.mentor}</Text>
            </View>
          </View>

          <Text style={styles.detailSectionLabel}>Mô tả chi tiết</Text>
          <Text style={styles.detailParagraph}>{item.fullDesc}</Text>

          <Text style={styles.detailSectionLabel}>Nội dung chính</Text>
          {item.highlights.map((point, index) => (
            <View key={index} style={styles.highlightRow}>
              <Text style={styles.highlightDot}>✓</Text>
              <Text style={styles.highlightText}>{point}</Text>
            </View>
          ))}

          {/* Nút hành động + Nút Quay lại */}
          <View style={styles.actionBar}>
            <TouchableOpacity
              style={registered ? styles.registerBtnDone : styles.primaryBtn}
              activeOpacity={0.85}
              onPress={() => toggleRegister(item.id)}
            >
              <Text style={styles.primaryBtnText}>
                {registered ? '✓ Đã đăng ký (Bấm để hủy)' : '+ Đăng ký tham gia ngay'}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.backBtnOutline}
              activeOpacity={0.85}
              onPress={() => navigation.goBack()}
            >
              <Text style={styles.backBtnOutlineText}>← Quay lại màn hình trước</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
