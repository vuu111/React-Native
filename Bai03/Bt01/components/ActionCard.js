import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/alertStyles';

/**
 * ActionCard — Khu vực chứa 3 nút thao tác: Lưu thông tin, Xóa dữ liệu, Thoát
 */
export default function ActionCard({ onSave, onDelete, onExit, sessionEnded }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHeaderRow}>
        <Text style={styles.cardTitle}>Bảng điều khiển thao tác</Text>
        <View style={styles.apiTag}>
          <Text style={styles.apiTagText}>Alert.alert()</Text>
        </View>
      </View>

      <Text style={styles.cardDesc}>
        Chọn một trong ba thao tác bên dưới để kích hoạt hộp thoại thông báo hoặc xác nhận qua React Native Alert API.
      </Text>

      <View style={styles.buttonStack}>
        <TouchableOpacity
          style={[styles.actionBtn, styles.saveBtn]}
          activeOpacity={0.85}
          onPress={onSave}
        >
          <View style={styles.btnLeft}>
            <View style={styles.btnIconBox}>
              <Text style={styles.btnIconText}>✓</Text>
            </View>
            <View>
              <Text style={styles.btnLabel}>Lưu thông tin</Text>
              <Text style={styles.btnHint}>Hiển thị hộp thoại thông báo thành công</Text>
            </View>
          </View>
          <Text style={styles.btnArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.deleteBtn]}
          activeOpacity={0.85}
          onPress={onDelete}
        >
          <View style={styles.btnLeft}>
            <View style={styles.btnIconBox}>
              <Text style={styles.btnIconText}>✕</Text>
            </View>
            <View>
              <Text style={styles.btnLabel}>Xóa dữ liệu</Text>
              <Text style={styles.btnHint}>Hộp thoại xác nhận Đồng ý / Hủy bỏ</Text>
            </View>
          </View>
          <Text style={styles.btnArrow}>→</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.actionBtn, styles.exitBtn]}
          activeOpacity={0.85}
          onPress={onExit}
        >
          <View style={styles.btnLeft}>
            <View style={styles.btnIconBox}>
              <Text style={styles.btnIconText}>↪</Text>
            </View>
            <View>
              <Text style={styles.btnLabel}>Thoát</Text>
              <Text style={styles.btnHint}>
                {sessionEnded
                  ? 'Phiên làm việc đã kết thúc — nhấn để xác nhận lại'
                  : 'Xác nhận kết thúc phiên làm việc'}
              </Text>
            </View>
          </View>
          <Text style={styles.btnArrow}>→</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
