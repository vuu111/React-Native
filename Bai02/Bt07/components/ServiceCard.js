import React from 'react';
import { Pressable, View, Image, Text } from 'react-native';
import styles from '../styles/bookingStyles';
import { formatCurrency } from '../data/servicesData';

/**
 * Component ServiceCard: Nhận thông tin dịch vụ qua props và xử lý nhấn bằng Pressable
 */
export default function ServiceCard({ service, onPress }) {
  return (
    <Pressable
      style={({ pressed }) => [styles.serviceCard, pressed && { opacity: 0.88 }]}
      onPress={() => onPress?.(service)}
    >
      <View style={styles.serviceImgWrap}>
        <Image source={{ uri: service.image }} style={styles.serviceImg} resizeMode="cover" />
        {service.badge ? (
          <View style={styles.badgeFloat}>
            <Text style={styles.badgeFloatText}>{service.badge}</Text>
          </View>
        ) : null}
      </View>

      <View style={styles.serviceBody}>
        <View>
          <View style={styles.catPill}>
            <Text style={styles.catPillText}>{service.category}</Text>
          </View>
          <Text style={styles.serviceName} numberOfLines={2}>
            {service.name}
          </Text>
        </View>

        <View style={styles.serviceMetaRow}>
          <Text style={styles.serviceDuration}>⏱ {service.duration}</Text>
          <Text style={styles.servicePrice}>{formatCurrency(service.price)}</Text>
        </View>
      </View>
    </Pressable>
  );
}
