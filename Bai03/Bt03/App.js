import React from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  FlatList,
  Alert,
  Platform,
  useWindowDimensions,
} from 'react-native';

import { PRODUCTS, formatCurrency } from './data/productsData';
import styles from './styles/screenStyles';
import ScreenInfoBanner from './components/ScreenInfoBanner';
import ProductCard from './components/ProductCard';

/**
 * Xác định số cột hiển thị theo chiều rộng vùng hiển thị:
 * - Hẹp (< 520px): 1 cột
 * - Rộng vừa (520px - 859px): 2 cột
 * - Rất rộng (>= 860px): 3 cột
 */
const getColumnCount = (width) => {
  if (width >= 860) return 3;
  if (width >= 520) return 2;
  return 1;
};

/**
 * ScreenApp — Bài 3 / Bài tập 3: Ứng dụng nhận diện kích thước màn hình (Bai03 / Bt03)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  // useWindowDimensions() tự động cập nhật khi xoay màn hình hoặc thay đổi kích thước cửa sổ
  const { width, height } = useWindowDimensions();
  const isLandscape = width > height;
  const numColumns = getColumnCount(width);

  const handleSelectProduct = (product) => {
    const msg = `${product.name} · ${formatCurrency(product.price)}\nMàn hình: ${Math.round(
      width
    )} × ${Math.round(height)} px (${numColumns} cột)`;
    if (Platform.OS !== 'web') {
      Alert.alert('Chi tiết sản phẩm', msg);
    }
  };

  const layoutDescription =
    numColumns === 1
      ? 'Vùng hiển thị hẹp → 1 cột'
      : numColumns === 2
      ? 'Vùng hiển thị rộng → 2 cột'
      : 'Vùng hiển thị lớn → 3 cột';

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <FlatList
        key={`grid-${numColumns}`}
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        numColumns={numColumns}
        columnWrapperStyle={numColumns > 1 ? styles.rowWrapper : undefined}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <>
            <ScreenInfoBanner
              width={width}
              height={height}
              isLandscape={isLandscape}
              numColumns={numColumns}
            />

            <View style={styles.sectionHeader}>
              <Text style={styles.sectionTitle}>
                Danh sách sản phẩm ({PRODUCTS.length})
              </Text>
              <View style={styles.layoutTag}>
                <Text style={styles.layoutTagText}>{layoutDescription}</Text>
              </View>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <View style={numColumns === 1 ? styles.singleColWrap : { flex: 1 }}>
            <ProductCard
              product={item}
              numColumns={numColumns}
              onPress={handleSelectProduct}
            />
          </View>
        )}
      />
    </SafeAreaView>
  );
}
