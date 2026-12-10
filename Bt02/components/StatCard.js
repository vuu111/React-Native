import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/learningStyles';

export default function StatCard({ stats }) {
  return (
    <View style={styles.statsRow}>
      {stats.map((item) => (
        <View
          key={item.id}
          style={[styles.statCard, { borderTopColor: item.color }]}
        >
          <Text style={[styles.statValue, { color: item.color }]}>{item.value}</Text>
          <Text style={styles.statLabel}>{item.label}</Text>
          <Text style={styles.statSub}>{item.sub}</Text>
        </View>
      ))}
    </View>
  );
}
