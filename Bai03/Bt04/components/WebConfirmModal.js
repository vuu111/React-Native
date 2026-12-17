import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/profileStyles';

/**
 * WebConfirmModal — Hộp thoại xác nhận trước khi xóa trên Web preview
 * (Trên iOS và Android, App.js gọi trực tiếp Alert.alert)
 */
export default function WebConfirmModal({ visible, title, message, onCancel, onConfirm }) {
  return (
    <Modal
      transparent
      visible={visible}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalBox}>
          <Text style={styles.modalTitle}>{title}</Text>
          <Text style={styles.modalMessage}>{message}</Text>

          <View style={styles.modalActions}>
            <TouchableOpacity
              style={[styles.modalBtn, styles.modalBtnCancel]}
              activeOpacity={0.85}
              onPress={onCancel}
            >
              <Text style={styles.modalBtnTextCancel}>Hủy bỏ</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.modalBtn, styles.modalBtnDestructive]}
              activeOpacity={0.85}
              onPress={onConfirm}
            >
              <Text style={styles.modalBtnTextConfirm}>Xóa hồ sơ</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
