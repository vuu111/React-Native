import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  ScrollView,
} from 'react-native';

import { CATEGORIES, DEPARTURE_DATES, TOURS } from './data/toursData';
import styles from './styles/appStyles';
import Header from './components/Header';
import FeaturedBanner from './components/FeaturedBanner';
import TourCard from './components/TourCard';
import TourDetail from './components/TourDetail';
import BookingCart from './components/BookingCart';
import BottomTabBar from './components/BottomTabBar';

/**
 * MyApp_V2 — Bài 2: Xây dựng giao diện ứng dụng với React Native (Bai02 / Bt01)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [activeTab, setActiveTab] = useState('explore'); // 'explore' | 'saved' | 'cart'
  const [selectedTour, setSelectedTour] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('Tất cả');
  const [favorites, setFavorites] = useState(['ha-long', 'hoi-an']);
  const [cart, setCart] = useState([]);
  const [selectedDate, setSelectedDate] = useState(DEPARTURE_DATES[0]);
  const [bookingModalVisible, setBookingModalVisible] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState(null);

  const filteredTours = useMemo(() => {
    const source =
      activeTab === 'saved'
        ? TOURS.filter((t) => favorites.includes(t.id))
        : TOURS;

    return source.filter((item) => {
      const matchCategory =
        activeCategory === 'Tất cả' || item.category === activeCategory;
      const keyword = searchQuery.trim().toLowerCase();
      const matchSearch =
        !keyword ||
        item.name.toLowerCase().includes(keyword) ||
        item.location.toLowerCase().includes(keyword) ||
        item.region.toLowerCase().includes(keyword);
      return matchCategory && matchSearch;
    });
  }, [activeTab, activeCategory, searchQuery, favorites]);

  const totalGuests = useMemo(
    () => cart.reduce((sum, item) => sum + item.qty, 0),
    [cart]
  );

  const totalAmount = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cart]
  );

  const toggleFavorite = (id) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const addToCart = (tour) => {
    setConfirmedOrder(null);
    setCart((prev) => {
      const exists = prev.find((i) => i.id === tour.id);
      if (exists) {
        return prev.map((i) =>
          i.id === tour.id ? { ...i, qty: i.qty + 1 } : i
        );
      }
      return [...prev, { ...tour, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const handleConfirmBooking = () => {
    setConfirmedOrder({
      code: 'VT-' + Math.floor(1000 + Math.random() * 9000),
      customer: customerName.trim() || 'Khách hàng',
      phone: customerPhone.trim() || 'Chưa cập nhật',
      date: selectedDate,
      total: totalAmount,
      guests: totalGuests,
    });
    setCart([]);
    setCustomerName('');
    setCustomerPhone('');
    setBookingModalVisible(false);
  };

  if (selectedTour) {
    return (
      <TourDetail
        tour={selectedTour}
        isFav={favorites.includes(selectedTour.id)}
        onBack={() => setSelectedTour(null)}
        onToggleFavorite={toggleFavorite}
        onBookNow={() => {
          addToCart(selectedTour);
          setSelectedTour(null);
          setActiveTab('cart');
        }}
      />
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#0F766E" />

      <Header totalGuests={totalGuests} onOpenCart={() => setActiveTab('cart')} />

      {activeTab !== 'cart' ? (
        <View style={{ flex: 1 }}>
          <View style={styles.searchWrap}>
            <TextInput
              style={styles.searchInput}
              placeholder="Tìm điểm đến, vùng miền (Hạ Long, Huế, Đà Nẵng...)"
              placeholderTextColor="#64748B"
              value={searchQuery}
              onChangeText={setSearchQuery}
            />
          </View>

          <View style={styles.catWrap}>
            <ScrollView horizontal showsHorizontalScrollIndicator={false}>
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    onPress={() => setActiveCategory(cat)}
                    style={[styles.catChip, active && styles.catChipActive]}
                  >
                    <Text style={[styles.catText, active && styles.catTextActive]}>
                      {cat}
                    </Text>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </View>

          <FlatList
            data={filteredTours}
            keyExtractor={(item) => item.id}
            numColumns={2}
            columnWrapperStyle={styles.row}
            contentContainerStyle={styles.listContent}
            ListHeaderComponent={
              activeTab === 'explore' && !searchQuery && activeCategory === 'Tất cả' ? (
                <FeaturedBanner tour={TOURS[0]} onSelect={setSelectedTour} />
              ) : null
            }
            ListEmptyComponent={
              <Text style={styles.empty}>
                {activeTab === 'saved'
                  ? 'Bạn chưa lưu tour yêu thích nào.'
                  : 'Không tìm thấy tour phù hợp.'}
              </Text>
            }
            renderItem={({ item }) => (
              <TourCard
                item={item}
                isFav={favorites.includes(item.id)}
                onSelect={setSelectedTour}
                onToggleFavorite={toggleFavorite}
                onAddToCart={addToCart}
              />
            )}
          />
        </View>
      ) : (
        <BookingCart
          cart={cart}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
          onUpdateQty={updateQty}
          onRemoveFromCart={removeFromCart}
          totalGuests={totalGuests}
          totalAmount={totalAmount}
          confirmedOrder={confirmedOrder}
          onExploreAfterConfirm={() => {
            setConfirmedOrder(null);
            setActiveTab('explore');
          }}
          bookingModalVisible={bookingModalVisible}
          onOpenModal={() => setBookingModalVisible(true)}
          onCloseModal={() => setBookingModalVisible(false)}
          customerName={customerName}
          onChangeName={setCustomerName}
          customerPhone={customerPhone}
          onChangePhone={setCustomerPhone}
          onConfirmBooking={handleConfirmBooking}
        />
      )}

      <BottomTabBar
        activeTab={activeTab}
        favoritesCount={favorites.length}
        totalGuests={totalGuests}
        onSelectTab={setActiveTab}
      />
    </SafeAreaView>
  );
}
