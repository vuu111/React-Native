import React, { useState, useMemo, useRef, useEffect } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TextInput,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Modal,
  Image,
} from 'react-native';

import { PRODUCT_CATEGORIES, PRODUCTS, formatCurrency } from './data/productsData';
import styles from './styles/productStyles';
import Header from './components/Header';
import ProductCard from './components/ProductCard';

/**
 * ProductApp — Bài tập 3: Thiết kế danh sách sản phẩm có thể tái sử dụng (Bai02 / Bt03)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [searchText, setSearchText] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [cartItems, setCartItems] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cartVisible, setCartVisible] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const toastTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showToast = (message) => {
    setToastMessage(message);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(''), 2200);
  };

  const filteredProducts = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchCat = activeCategory === 'Tất cả' || item.category === activeCategory;
      const matchQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [searchText, activeCategory]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.quantity, 0),
    [cartItems]
  );

  const cartTotal = useMemo(
    () => cartItems.reduce((sum, entry) => sum + entry.product.price * entry.quantity, 0),
    [cartItems]
  );

  const handleAddToCart = (product) => {
    setCartItems((prev) => {
      const idx = prev.findIndex((entry) => entry.product.id === product.id);
      if (idx >= 0) {
        return prev.map((entry, i) =>
          i === idx ? { ...entry, quantity: entry.quantity + 1 } : entry
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(`✓ Đã thêm ${product.name} (${formatCurrency(product.price)})`);
  };

  const handleChangeQty = (productId, delta) => {
    setCartItems((prev) =>
      prev
        .map((entry) =>
          entry.product.id === productId
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <Header
        totalProducts={PRODUCTS.length}
        cartCount={cartCount}
        onPressCart={() => setCartVisible(true)}
      />

      <View style={styles.searchBox}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm thiết bị công nghệ (Laptop, Tai nghe, Bàn phím...)"
          placeholderTextColor="#64748B"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <View style={styles.catRow}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {PRODUCT_CATEGORIES.map((cat) => {
            const active = activeCategory === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, active && styles.catChipActive]}
                onPress={() => setActiveCategory(cat)}
              >
                <Text style={[styles.catText, active && styles.catTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      {/* Kết xuất danh sách sản phẩm bằng FlatList kết hợp component ProductCard tái sử dụng */}
      <FlatList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.columnWrapper}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Không tìm thấy sản phẩm nào phù hợp.</Text>
        }
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            onSelect={setSelectedProduct}
            onAddToCart={handleAddToCart}
          />
        )}
      />

      {/* Modal xem chi tiết sản phẩm */}
      <Modal visible={Boolean(selectedProduct)} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          {selectedProduct ? (
            <View style={styles.modalCard}>
              <Image
                source={{ uri: selectedProduct.image }}
                style={styles.modalImg}
                resizeMode="cover"
              />
              <View style={styles.categoryPill}>
                <Text style={styles.categoryText}>{selectedProduct.category}</Text>
              </View>
              <Text style={styles.modalTitle}>{selectedProduct.name}</Text>
              <Text style={styles.modalPrice}>{formatCurrency(selectedProduct.price)}</Text>
              <Text style={styles.modalDesc}>{selectedProduct.description}</Text>

              <TouchableOpacity
                style={styles.buyBtn}
                onPress={() => {
                  handleAddToCart(selectedProduct);
                  setSelectedProduct(null);
                }}
              >
                <Text style={styles.buyBtnText}>+ Thêm vào giỏ hàng</Text>
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.closeBtn}
                onPress={() => setSelectedProduct(null)}
              >
                <Text style={styles.closeBtnText}>Đóng</Text>
              </TouchableOpacity>
            </View>
          ) : null}
        </View>
      </Modal>

      {/* Modal giỏ hàng */}
      <Modal visible={cartVisible} transparent animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalCard}>
            <Text style={styles.modalTitle}>🛒 Giỏ hàng ({cartCount} sản phẩm)</Text>
            {cartItems.length === 0 ? (
              <Text style={styles.modalDesc}>
                Giỏ hàng đang trống. Hãy chọn thêm thiết bị công nghệ nhé!
              </Text>
            ) : (
              <>
                <ScrollView style={styles.cartList}>
                  {cartItems.map(({ product, quantity }) => (
                    <View key={product.id} style={styles.cartRow}>
                      <View style={{ flex: 1 }}>
                        <Text style={styles.cartItemName} numberOfLines={1}>
                          {product.name}
                        </Text>
                        <Text style={styles.cartItemSub}>
                          {formatCurrency(product.price)} × {quantity}
                        </Text>
                      </View>
                      <View style={styles.cartQtyRow}>
                        <TouchableOpacity
                          style={styles.qtyBtn}
                          onPress={() => handleChangeQty(product.id, -1)}
                        >
                          <Text style={styles.qtyBtnText}>-</Text>
                        </TouchableOpacity>
                        <Text style={styles.qtyValue}>{quantity}</Text>
                        <TouchableOpacity
                          style={styles.qtyBtn}
                          onPress={() => handleChangeQty(product.id, 1)}
                        >
                          <Text style={styles.qtyBtnText}>+</Text>
                        </TouchableOpacity>
                      </View>
                    </View>
                  ))}
                </ScrollView>

                <View style={styles.cartTotalRow}>
                  <Text style={styles.cartTotalLabel}>Tổng thanh toán:</Text>
                  <Text style={styles.cartTotalValue}>{formatCurrency(cartTotal)}</Text>
                </View>

                <TouchableOpacity
                  style={styles.buyBtn}
                  onPress={() => {
                    setCartItems([]);
                    setCartVisible(false);
                    showToast('✓ Đặt hàng thành công!');
                  }}
                >
                  <Text style={styles.buyBtnText}>Xác nhận đặt hàng</Text>
                </TouchableOpacity>
              </>
            )}

            <TouchableOpacity style={styles.closeBtn} onPress={() => setCartVisible(false)}>
              <Text style={styles.closeBtnText}>Đóng</Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>

      {toastMessage ? (
        <View style={styles.toastBanner}>
          <Text style={styles.toastText}>{toastMessage}</Text>
        </View>
      ) : null}
    </SafeAreaView>
  );
}
