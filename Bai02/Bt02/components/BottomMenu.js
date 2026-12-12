import React from 'react';
import { View, TouchableOpacity, Text } from 'react-native';
import styles from '../styles/learningStyles';

export default function BottomMenu({ items, activeKey, onSelect }) {
  return (
    <View style={styles.bottomMenu}>
      {items.map((item) => {
        const isActive = item.key === activeKey;
        return (
          <TouchableOpacity
            key={item.key}
            style={[styles.menuItem, isActive && styles.menuItemActive]}
            onPress={() => onSelect(item.key)}
            activeOpacity={0.8}
          >
            <Text style={styles.menuIcon}>{item.icon}</Text>
            <Text style={[styles.menuLabel, isActive && styles.menuLabelActive]}>
              {item.label}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}
