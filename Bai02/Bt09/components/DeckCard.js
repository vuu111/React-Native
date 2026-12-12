import React from 'react';
import { TouchableOpacity, View, Text } from 'react-native';
import styles from '../styles/flashcardStyles';

/**
 * Component DeckCard: Hiển thị thẻ bộ từ vựng để người dùng chọn học
 */
export default function DeckCard({ deck, onSelect }) {
  return (
    <TouchableOpacity
      style={[styles.deckCard, { borderLeftColor: deck.color }]}
      activeOpacity={0.88}
      onPress={() => onSelect?.(deck)}
    >
      <View style={styles.deckTopRow}>
        <View style={styles.deckLeft}>
          <View style={styles.deckIconBox}>
            <Text style={styles.deckIcon}>{deck.icon}</Text>
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.deckTitle}>{deck.title}</Text>
            <Text style={styles.deckLevel}>{deck.level}</Text>
          </View>
        </View>

        <View style={styles.deckCountPill}>
          <Text style={styles.deckCountText}>{deck.cards.length} thẻ</Text>
        </View>
      </View>

      <Text style={styles.deckDesc}>{deck.description}</Text>
    </TouchableOpacity>
  );
}
