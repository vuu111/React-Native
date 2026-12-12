import React from 'react';
import { SafeAreaView, ScrollView, View, Text, TouchableOpacity } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import styles from '../styles/shopStyles';
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartItems,
} from '../store/cartSlice';
import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

export default function CartScreen({ navigation }) {
  const items = useSelector(selectCartItems);
  const dispatch = useDispatch();

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={{ paddingHorizontal: 14, paddingTop: 14 }}>
          {items.length === 0 ? (
            <View style={styles.summaryCard}>
              <Text style={styles.emptyText}>
                Giỏ hàng đang trống. Hãy thêm sản phẩm từ cửa hàng!
              </Text>
              <TouchableOpacity
                style={styles.primaryBtn}
                onPress={() => navigation.navigate('ShopHomeScreen')}
              >
                <Text style={styles.primaryBtnText}>← Tiếp tục mua sắm</Text>
              </TouchableOpacity>
            </View>
          ) : (
            items.map((entry) => (
              <CartItem
                key={entry.product.id}
                item={entry}
                onIncrease={(id) => dispatch(increaseQuantity(id))}
                onDecrease={(id) => dispatch(decreaseQuantity(id))}
                onRemove={(id) => dispatch(removeFromCart(id))}
              />
            ))
          )}
        </View>

        {items.length > 0 ? (
          <>
            <CartSummary />
            <View style={{ paddingHorizontal: 14 }}>
              <TouchableOpacity
                style={styles.primaryBtn}
                activeOpacity={0.85}
                onPress={() => navigation.navigate('CheckoutScreen')}
              >
                <Text style={styles.primaryBtnText}>Tiến hành thanh toán →</Text>
              </TouchableOpacity>
            </View>
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
