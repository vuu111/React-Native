import React, { useState, useRef, useEffect } from 'react';
import { SafeAreaView, View, Text, FlatList } from 'react-native';
import { useDispatch } from 'react-redux';
import styles from '../styles/shopStyles';
import { SHOP_PRODUCTS } from '../data/shopProducts';
import { addToCart } from '../store/cartSlice';
import ProductCard from '../components/ProductCard';
import CartBadge from '../components/CartBadge';

export default function ShopHomeScreen({ navigation }) {
  const dispatch = useDispatch();
  const [toast, setToast] = useState('');
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const handleAdd = (product) => {
    dispatch(addToCart(product));
    setToast(`✓ Đã thêm "${product.name}" vào giỏ`);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToast(''), 2000);
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.header}>
        <View style={styles.headerRow}>
          <View>
            <View style={styles.brandRow}>
              <Text style={styles.headerTitle}>ShoppingApp</Text>
              <View style={styles.reduxPill}>
                <Text style={styles.reduxPillText}>REDUX</Text>
              </View>
            </View>
            <Text style={styles.headerSub}>
              Trần Huỳnh Vũ · CD-CNTT18B33 · {SHOP_PRODUCTS.length} sản phẩm
            </Text>
          </View>

          <CartBadge onPress={() => navigation.navigate('CartScreen')} />
        </View>
      </View>

      <FlatList
        data={SHOP_PRODUCTS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrap}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onSelect={(p) => navigation.navigate('ProductDetailScreen', { product: p })}
            onAddToCart={handleAdd}
          />
        )}
      />

      {toast ? (
        <View style={styles.toastBanner}>
          <Text style={styles.toastText}>{toast}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
