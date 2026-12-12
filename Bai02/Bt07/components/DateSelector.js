import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from '../styles/bookingStyles';

/**
 * Component DateSelector: Chọn ngày đặt lịch qua props (dates, selectedDate, onSelectDate)
 */
export default function DateSelector({ dates, selectedDate, onSelectDate }) {
  return (
    <View style={styles.selectorRow}>
      {dates.map((item) => {
        const active = item.date === selectedDate;
        return (
          <Pressable
            key={item.id}
            style={[styles.dateChip, active && styles.dateChipActive]}
            onPress={() => onSelectDate?.(item.date)}
          >
            <Text style={[styles.dateChipTitle, active && styles.chipTextActive]}>
              {item.label}
            </Text>
            <Text style={[styles.dateChipSub, active && styles.chipTextActive]}>
              {item.date}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
