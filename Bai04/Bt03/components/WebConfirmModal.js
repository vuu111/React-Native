import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/studentStyles';

/**
 * WebConfirmModal — Hộp thoại xác nhận dùng trên Web thay cho Alert.alert
 */
export default function WebConfirmModal({ modal, onClose }) {
  if (!modal) return null;

  return (
    <Modal visible transparent animationType="fade" onRequestClose={onClose}>
      <View style={styles.modalBackdrop}>
        <View style={styles.modalCard}>
          <Text style={styles.modalTitle}>{modal.title}</Text>
          <Text style={styles.modalMessage}>{modal.message}</Text>
          <View style={styles.modalActions}>
            <TouchableOpacity
              style={styles.modalCancelBtn}
              onPress={onClose}
              activeOpacity={0.85}
            >
              <Text style={styles.btnLabelDark}>Hủy bỏ</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={styles.modalConfirmBtn}
              onPress={() => {
                const action = modal.onConfirm;
                onClose();
                if (action) action();
              }}
              activeOpacity={0.85}
            >
              <Text style={styles.btnLabelWhite}>Xác nhận</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
}
