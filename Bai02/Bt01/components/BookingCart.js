import React from 'react';
import { View, Text, TouchableOpacity, FlatList, Image, Modal, TextInput } from 'react-native';
import styles from '../styles/appStyles';
import { DEPARTURE_DATES, formatPrice } from '../data/toursData';

export default function BookingCart({
  cart,
  selectedDate,
  onSelectDate,
  onUpdateQty,
  onRemoveFromCart,
  totalGuests,
  totalAmount,
  confirmedOrder,
  onExploreAfterConfirm,
  bookingModalVisible,
  onOpenModal,
  onCloseModal,
  customerName,
  onChangeName,
  customerPhone,
  onChangePhone,
  onConfirmBooking,
}) {
  return (
    <View style={{ flex: 1 }}>
      {confirmedOrder ? (
        <View style={styles.confirmBox}>
          <Text style={styles.confirmTitle}>Đặt tour thành công</Text>
          <Text style={styles.confirmCode}>
            Mã đơn: {confirmedOrder.code} · Khởi hành: {confirmedOrder.date}
          </Text>
          <Text style={styles.confirmDesc}>
            Khách hàng: {confirmedOrder.customer} ({confirmedOrder.phone})
          </Text>
          <Text style={styles.confirmDesc}>
            Số lượng: {confirmedOrder.guests} khách · Tổng tiền: {formatPrice(confirmedOrder.total)}
          </Text>
          <TouchableOpacity style={styles.primaryBtn} onPress={onExploreAfterConfirm}>
            <Text style={styles.primaryBtnText}>Khám phá thêm tour</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <FlatList
          data={cart}
          keyExtractor={(item) => item.id}
          contentContainerStyle={styles.cartList}
          ListHeaderComponent={
            cart.length > 0 ? (
              <View style={styles.dateSelectorWrap}>
                <Text style={styles.dateLabel}>Chọn ngày khởi hành dự kiến:</Text>
                <View style={styles.dateRow}>
                  {DEPARTURE_DATES.map((d) => (
                    <TouchableOpacity
                      key={d}
                      onPress={() => onSelectDate(d)}
                      style={[styles.dateChip, selectedDate === d && styles.dateChipActive]}
                    >
                      <Text
                        style={[
                          styles.dateChipText,
                          selectedDate === d && styles.dateChipTextActive,
                        ]}
                      >
                        {d}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              </View>
            ) : null
          }
          ListEmptyComponent={
            <Text style={styles.empty}>
              Chưa có tour nào trong lịch trình. Hãy chọn điểm đến yêu thích!
            </Text>
          }
          renderItem={({ item }) => (
            <View style={styles.cartRow}>
              <Image source={{ uri: item.image }} style={styles.cartImage} resizeMode="cover" />
              <View style={styles.cartInfo}>
                <Text style={styles.cardName} numberOfLines={1}>
                  {item.name}
                </Text>
                <Text style={styles.cardMeta}>
                  {item.location} · {item.duration}
                </Text>
                <Text style={styles.cardPrice}>{formatPrice(item.price)}</Text>
                <View style={styles.qtyRow}>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => onUpdateQty(item.id, -1)}
                  >
                    <Text style={styles.qtyText}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.qtyNum}>{item.qty} khách</Text>
                  <TouchableOpacity
                    style={styles.qtyBtn}
                    onPress={() => onUpdateQty(item.id, 1)}
                  >
                    <Text style={styles.qtyText}>+</Text>
                  </TouchableOpacity>
                  <TouchableOpacity onPress={() => onRemoveFromCart(item.id)}>
                    <Text style={styles.removeText}>Xóa</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        />
      )}

      {cart.length > 0 && !confirmedOrder && (
        <View style={styles.footer}>
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Tổng thanh toán ({totalGuests} khách)</Text>
            <Text style={styles.total}>{formatPrice(totalAmount)}</Text>
          </View>
          <TouchableOpacity style={styles.primaryBtn} onPress={onOpenModal}>
            <Text style={styles.primaryBtnText}>Xác nhận đặt tour</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal visible={bookingModalVisible} transparent animationType="slide">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>Thông tin liên hệ đặt tour</Text>
            <Text style={styles.modalSub}>
              Khởi hành: {selectedDate} · Tổng: {formatPrice(totalAmount)}
            </Text>
            <TextInput
              style={styles.modalInput}
              placeholder="Họ và tên khách hàng"
              value={customerName}
              onChangeText={onChangeName}
            />
            <TextInput
              style={styles.modalInput}
              placeholder="Số điện thoại"
              keyboardType="phone-pad"
              value={customerPhone}
              onChangeText={onChangePhone}
            />
            <TouchableOpacity style={styles.primaryBtn} onPress={onConfirmBooking}>
              <Text style={styles.primaryBtnText}>Hoàn tất đặt tour</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.secondaryBtn} onPress={onCloseModal}>
              <Text style={styles.secondaryBtnText}>Đóng</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
