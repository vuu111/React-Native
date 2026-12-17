import React from 'react';
import { Modal, View, Text, TouchableOpacity } from 'react-native';
import styles from '../styles/alertStyles';

/**
 * WebConfirmModal — Hộp thoại mô phỏng Alert.alert đa nút khi chạy trên Web preview
 * (Trên iOS và Android, App.js gọi trực tiếp Alert.alert của React Native)
 */
export default function WebConfirmModal({ modalConfig, onClose }) {
  if (!modalConfig) return null;

  return (
    <Modal
      transparent
      visible={Boolean(modalConfig)}
      animationType="fade"
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalBox}>
          <Text style={styles.modalTitle}>{modalConfig.title}</Text>
          <Text style={styles.modalMessage}>{modalConfig.message}</Text>

          <View style={styles.modalActions}>
            {modalConfig.buttons.map((btn, idx) => {
              const isCancel = btn.style === 'cancel';
              const isDestructive = btn.style === 'destructive';
              return (
                <TouchableOpacity
                  key={`${btn.text}-${idx}`}
                  style={[
                    styles.modalBtn,
                    isCancel
                      ? styles.modalBtnCancel
                      : isDestructive
                      ? styles.modalBtnDestructive
                      : styles.modalBtnConfirm,
                  ]}
                  activeOpacity={0.85}
                  onPress={() => {
                    onClose();
                    btn.onPress?.();
                  }}
                >
                  <Text
                    style={
                      isCancel ? styles.modalBtnTextCancel : styles.modalBtnTextConfirm
                    }
                  >
                    {btn.text}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>
        </View>
      </View>
    </Modal>
  );
}
