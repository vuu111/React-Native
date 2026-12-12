import React from 'react';
import { View, Text } from 'react-native';
import styles from '../styles/bookingStyles';
import { formatCurrency } from '../data/servicesData';

/**
 * Component BookingSummary: Tóm tắt thông tin lịch hẹn (dịch vụ, ngày, giờ, khách hàng, giá)
 */
export default function BookingSummary({ service, date, time, customerName, note }) {
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryTitle}>📋 Tóm tắt lịch hẹn</Text>

      <View style={styles.summaryRow}>
        <Text style={styles.summaryKey}>Dịch vụ</Text>
        <Text style={styles.summaryVal}>{service?.name}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryKey}>Thời lượng</Text>
        <Text style={styles.summaryVal}>{service?.duration}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryKey}>Ngày hẹn</Text>
        <Text style={styles.summaryVal}>{date}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryKey}>Khung giờ</Text>
        <Text style={styles.summaryVal}>{time}</Text>
      </View>
      <View style={styles.summaryRow}>
        <Text style={styles.summaryKey}>Khách hàng</Text>
        <Text style={styles.summaryVal}>{customerName?.trim() || 'Chưa nhập tên'}</Text>
      </View>
      {note?.trim() ? (
        <View style={styles.summaryRow}>
          <Text style={styles.summaryKey}>Ghi chú</Text>
          <Text style={styles.summaryVal}>{note.trim()}</Text>
        </View>
      ) : null}
      <View style={[styles.summaryRow, { borderBottomWidth: 0 }]}>
        <Text style={styles.summaryKey}>Chi phí dự kiến</Text>
        <Text style={[styles.summaryVal, { color: '#EA580C', fontSize: 15 }]}>
          {formatCurrency(service?.price || 0)}
        </Text>
      </View>
    </View>
  );
}
