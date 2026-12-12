import React, { useState, useRef, useEffect } from 'react';
import { SafeAreaView, ScrollView, View, Text } from 'react-native';
import { useDispatch } from 'react-redux';
import styles from '../styles/shopStyles';
import { SHOP_PRODUCTS } from '../data/shopProducts';
import { addToCart } from '../store/cartSlice';
import ProductDetail from '../components/ProductDetail';

export default function DetailScreen({ route, navigation }) {
  const product = route?.params?.product || SHOP_PRODUCTS[0];
  const dispatch = useDispatch();
  const [toast, setToast] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdd = (item) => {
    dispatch(addToCart(item));
    setToast(`✓ Đã thêm "${item.name}" vào giỏ hàng Redux`);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(''), 2000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <ProductDetail
          product={product}
          onAddToCart={handleAdd}
          onGoToCart={() => navigation.navigate('CartScreen')}
        />
      </ScrollView>

      {toast ? (
        <View style={styles.toastBanner}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
