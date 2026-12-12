import React from 'react';
import { SafeAreaView, FlatList, Text } from 'react-native';
import styles from '../styles/travelStyles';
import { DESTINATIONS } from '../data/destinationsData';
import { useTravel } from '../data/TravelContext';
import TravelHeader from '../components/TravelHeader';
import FavoriteCard from '../components/FavoriteCard';

export default function FavoritesScreen({ navigation }) {
  const { favoriteIds, toggleFavorite } = useTravel();
  const favList = DESTINATIONS.filter((item) => favoriteIds.includes(item.id));
  const openDrawer = () => navigation.getParent()?.getParent()?.openDrawer?.();

  return (
    <SafeAreaView style={styles.safeArea}>
      <TravelHeader
        title="Danh sách Yêu thích"
        subtitle="Các địa điểm bạn đã đánh dấu lưu"
        favCount={favList.length}
        onOpenDrawer={openDrawer}
      />

      <FlatList
        data={favList}
        keyExtractor={(item) => item.id}
        contentContainerStyle={[styles.listContent, { paddingTop: 14 }]}
        renderItem={({ item }) => (
          <FavoriteCard
            item={item}
            onPress={(dest) => navigation.navigate('DestinationDetail', { item: dest })}
            onRemove={toggleFavorite}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Chưa có địa điểm yêu thích nào. Hãy bấm ♡ ở Trang chủ để lưu!
          </Text>
        }
      />
    </SafeAreaView>
  );
}
