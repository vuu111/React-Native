import React from 'react';
import { View, Text, Pressable } from 'react-native';
import styles from '../styles/bookingStyles';

/**
 * Component TimeSlot: Chọn khung giờ hẹn qua props (slots, selectedTime, onSelectTime)
 */
export default function TimeSlot({ slots, selectedTime, onSelectTime }) {
  return (
    <View style={styles.selectorRow}>
      {slots.map((slot) => {
        const active = slot === selectedTime;
        return (
          <Pressable
            key={slot}
            style={[styles.timeChip, active && styles.timeChipActive]}
            onPress={() => onSelectTime?.(slot)}
          >
            <Text style={[styles.timeChipText, active && styles.chipTextActive]}>{slot}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
