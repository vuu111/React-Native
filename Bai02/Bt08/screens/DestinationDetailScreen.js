import React from 'react';
import { SafeAreaView, ScrollView, View, Text, Image, TouchableOpacity } from 'react-native';
import styles from '../styles/travelStyles';
import { DESTINATIONS } from '../data/destinationsData';
import { useTravel } from '../data/TravelContext';

export default function DestinationDetailScreen({ route, navigation }) {
  const item = route?.params?.item || DESTINATIONS[0];
  const { isFavorite, toggleFavorite } = useTravel();
  const fav = isFavorite(item.id);

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Image source={{ uri: item.image }} style={styles.detailImg} resizeMode="cover" />

        <View style={styles.detailSheet}>
          <Text style={styles.destLoc}>
            📍 {item.location} · {item.category} · ★ {item.rating}
          </Text>
          <Text style={[styles.profileName, { marginTop: 6 }]}>{item.name}</Text>
          <Text style={[styles.destPrice, { fontSize: 16, marginTop: 6 }]}>
            {item.priceLabel}
          </Text>
          <Text style={[styles.drawerPageText, { marginTop: 10 }]}>{item.description}</Text>

          <TouchableOpacity
            style={styles.primaryBtn}
            activeOpacity={0.85}
            onPress={() => toggleFavorite(item.id)}
          >
            <Text style={styles.primaryBtnText}>
              {fav ? '♥ Đã lưu vào Yêu thích (Bấm để bỏ)' : '♡ Thêm vào danh sách Yêu thích'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.outlineBtn}
            activeOpacity={0.85}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.outlineBtnText}>← Quay lại</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
