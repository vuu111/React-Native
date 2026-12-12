import React, { useState, useMemo } from 'react';
import { SafeAreaView, View, Text, Image, FlatList, TouchableOpacity } from 'react-native';
import styles from '../styles/travelStyles';
import { DESTINATIONS, TRAVEL_CATEGORIES } from '../data/destinationsData';
import { useTravel } from '../data/TravelContext';
import TravelHeader from '../components/TravelHeader';
import CategoryList from '../components/CategoryList';
import DestinationCard from '../components/DestinationCard';

export default function HomeScreen({ navigation }) {
  const [activeCat, setActiveCat] = useState('Tất cả');
  const { favoriteIds, isFavorite, toggleFavorite } = useTravel();

  const featured = DESTINATIONS[0];
  const filteredDestinations = useMemo(() => {
    if (activeCat === 'Tất cả') return DESTINATIONS;
    return DESTINATIONS.filter((d) => d.category === activeCat);
  }, [activeCat]);

  const openDrawer = () => navigation.getParent()?.getParent()?.openDrawer?.();

  return (
    <SafeAreaView style={styles.safeArea}>
      <TravelHeader
        title="TravellingApp"
        subtitle="Khám phá 6 điểm đến tuyệt đẹp"
        favCount={favoriteIds.length}
        onOpenDrawer={openDrawer}
      />

      <FlatList
        data={filteredDestinations}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrap}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <View style={styles.bannerWrap}>
              <TouchableOpacity
                style={styles.heroBanner}
                activeOpacity={0.9}
                onPress={() => navigation.navigate('DestinationDetail', { item: featured })}
              >
                <Image
                  source={{ uri: featured.image }}
                  style={styles.heroBannerImg}
                  resizeMode="cover"
                />
                <View style={styles.heroHotBadge}>
                  <Text style={styles.heroHotText}>★ ĐIỂM ĐẾN NỔI BẬT</Text>
                </View>
                <View style={styles.heroBannerOverlay}>
                  <Text style={styles.heroBannerTitle}>{featured.name}</Text>
                  <Text style={styles.heroBannerSub}>
                    📍 {featured.location} · {featured.priceLabel}
                  </Text>
                </View>
              </TouchableOpacity>
            </View>

            <CategoryList
              categories={TRAVEL_CATEGORIES}
              activeCategory={activeCat}
              onSelectCategory={setActiveCat}
            />
          </>
        }
        renderItem={({ item }) => (
          <DestinationCard
            item={item}
            isFavorite={isFavorite(item.id)}
            onToggleFavorite={toggleFavorite}
            onPress={(dest) => navigation.navigate('DestinationDetail', { item: dest })}
          />
        )}
      />
    </SafeAreaView>
  );
}
