import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import styles from '../styles/shopStyles';
import { clearCart, selectCartTotalPrice, selectCartTotalQuantity } from '../store/cartSlice';
import { formatCurrency } from '../data/shopProducts';
import CartSummary from '../components/CartSummary';

export default function CheckoutScreen({ navigation }) {
  const dispatch = useDispatch();
  const totalQuantity = useSelector(selectCartTotalQuantity);
  const totalPrice = useSelector(selectCartTotalPrice);

  const [customerName, setCustomerName] = useState('Trần Huỳnh Vũ');
  const [address, setAddress] = useState('Nha Trang, Khánh Hòa');
  const [phone, setPhone] = useState('0901234567');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [paidSnapshot, setPaidSnapshot] = useState({ qty: 0, total: 0 });

  const handleOrder = () => {
    setPaidSnapshot({ qty: totalQuantity, total: totalPrice });
    dispatch(clearCart());
    setOrderPlaced(true);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        {orderPlaced ? (
          <View style={styles.successBox}>
            <Text style={{ fontSize: 44 }}>🎉</Text>
            <Text style={styles.successTitle}>Đặt hàng thành công!</Text>
            <Text style={styles.successDesc}>
              Đơn hàng gồm {paidSnapshot.qty} sản phẩm ({formatCurrency(paidSnapshot.total)}) đã
              được xác nhận cho {customerName} tại {address}.
            </Text>

            <TouchableOpacity
              style={[styles.primaryBtn, { width: '100%', backgroundColor: '#059669' }]}
              onPress={() => navigation.popToTop()}
            >
              <Text style={styles.primaryBtnText}>🏠 Quay về cửa hàng</Text>
            </TouchableOpacity>
          </View>
        ) : (
          <>
            <View style={[styles.summaryCard, { marginTop: 14 }]}>
              <Text style={styles.summaryTitle}>📦 Thông tin nhận hàng (Giả lập)</Text>
              <TextInput
                style={styles.inputBox}
                placeholder="Họ và tên người nhận"
                value={customerName}
                onChangeText={setCustomerName}
              />
              <TextInput
                style={styles.inputBox}
                placeholder="Số điện thoại"
                value={phone}
                onChangeText={setPhone}
              />
              <TextInput
                style={styles.inputBox}
                placeholder="Địa chỉ giao hàng"
                value={address}
                onChangeText={setAddress}
              />
            </View>

            <CartSummary />

            <View style={{ paddingHorizontal: 14 }}>
              <TouchableOpacity
                style={styles.primaryBtn}
                activeOpacity={0.85}
                onPress={handleOrder}
              >
                <Text style={styles.primaryBtnText}>✓ Xác nhận đặt hàng</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.outlineBtn}
                activeOpacity={0.85}
                onPress={() => navigation.goBack()}
              >
                <Text style={styles.outlineBtnText}>← Quay lại giỏ hàng</Text>
              </TouchableOpacity>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
