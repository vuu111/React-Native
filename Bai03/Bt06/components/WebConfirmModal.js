import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/noteStyles';

/**
 * WebConfirmModal — Hộp thoại xác nhận xóa trên Web (Alert.alert dùng trên iOS/Android)
 */
export default function WebConfirmModal({ visible, title, message, onCancel, onConfirm }) {
  return (
    <Modal transparent visible={visible} animationType="fade" onRequestClose={onCancel}>
      <View style={styles.modalOverlay}>
        <View style={styles.modalBox}>
          <Text style={styles.modalTitle}>{title}</Text>
          <Text style={styles.modalMessage}>{message}</Text>
          <View style={styles.modalActions}>
            <TouchableOpacity
              style={[styles.modalBtn, styles.modalBtnCancel]}
              onPress={onCancel}
              activeOpacity={0.85}
            >
              <Text style={styles.modalBtnTextCancel}>Hủy bỏ</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.modalBtn, styles.modalBtnDestructive]}
              onPress={onConfirm}
              activeOpacity={0.85}
            >
              <Text style={styles.modalBtnTextConfirm}>Xóa ghi chú</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
