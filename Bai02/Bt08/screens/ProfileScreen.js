import React from 'react';
import { SafeAreaView, ScrollView } from 'react-native';
import styles from '../styles/travelStyles';
import { DESTINATIONS, TRAVELER_PROFILE } from '../data/destinationsData';
import { useTravel } from '../data/TravelContext';
import TravelHeader from '../components/TravelHeader';
import ProfileInfo from '../components/ProfileInfo';

export default function ProfileScreen({ navigation }) {
  const { favoriteIds } = useTravel();
  const openDrawer = () => navigation.getParent()?.getParent()?.openDrawer?.();

  return (
    <SafeAreaView style={styles.safeArea}>
      <TravelHeader
        title="Thông tin Cá nhân"
        subtitle="Hồ sơ thành viên TravellingApp"
        favCount={favoriteIds.length}
        onOpenDrawer={openDrawer}
      />
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ProfileInfo
          profile={TRAVELER_PROFILE}
          favoriteCount={favoriteIds.length}
          totalDestinations={DESTINATIONS.length}
        />
      </ScrollView>
    </SafeAreaView>
  );
}
