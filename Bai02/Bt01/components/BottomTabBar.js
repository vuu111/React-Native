import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/appStyles';

export default function BottomTabBar({ activeTab, favoritesCount, totalGuests, onSelectTab }) {
  const tabs = [
    { key: 'explore', label: '🧭 Khám phá' },
    { key: 'saved', label: `♥ Yêu thích (${favoritesCount})` },
    { key: 'cart', label: `🗓 Lịch trình (${totalGuests})` },
  ];

  return (
    <View style={styles.bottomBar}>
      {tabs.map((tab) => {
        const active = activeTab === tab.key;
        return (
          <TouchableOpacity
            key={tab.key}
            style={[styles.bottomTab, active && styles.bottomTabActive]}
            onPress={() => onSelectTab(tab.key)}
            activeOpacity={0.8}
          >
            <Text style={[styles.bottomTabText, active && styles.bottomTabTextActive]}>
              {tab.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
