import React from 'react';
import { View, ScrollView, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/travelStyles';

/**
 * Component CategoryList: Danh sách bộ lọc danh mục địa điểm du lịch
 */
export default function CategoryList({ categories, activeCategory, onSelectCategory }) {
  return (
    <View style={styles.catWrap}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map((cat) => {
          const active = cat === activeCategory;
          return (
            <TouchableOpacity
              key={cat}
              style={[styles.catChip, active && styles.catChipActive]}
              activeOpacity={0.85}
              onPress={() => onSelectCategory?.(cat)}
            >
              <Text style={[styles.catText, active && styles.catTextActive]}>{cat}</Text>
            </TouchableOpacity>
          );
        })}
      </ScrollView>
    </View>
  );
}
