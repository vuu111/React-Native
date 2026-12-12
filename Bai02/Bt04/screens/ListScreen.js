import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  View,
  Text,
  TextInput,
  ScrollView,
  FlatList,
  Image,
  TouchableOpacity,
} from 'react-native';
import styles from '../styles/multiScreenStyles';
import { CATEGORIES, ITEMS_DATA } from '../data/itemsData';
import { useAppContext } from '../data/AppContext';

export default function ListScreen({ navigation }) {
  const [searchText, setSearchText] = useState('');
  const [activeCat, setActiveCat] = useState('Tất cả');
  const { isRegistered } = useAppContext();

  const filteredItems = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return ITEMS_DATA.filter((item) => {
      const matchCat = activeCat === 'Tất cả' || item.category === activeCat;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.shortDesc.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [searchText, activeCat]);

  const renderListItem = ({ item }) => {
    const registered = isRegistered(item.id);
    return (
      <TouchableOpacity
        style={styles.listCard}
        activeOpacity={0.88}
        onPress={() => navigation.navigate('DetailScreen', { item })}
      >
        <View style={styles.listCardRow}>
          <View style={styles.listThumbWrap}>
            <Image source={{ uri: item.image }} style={styles.listThumb} resizeMode="cover" />
            {item.badge ? (
              <View style={styles.miniBadge}>
                <Text style={styles.miniBadgeText}>{item.badge}</Text>
              </View>
            ) : null}
          </View>

          <View style={styles.listCardBody}>
            <View style={styles.listMetaRow}>
              <View style={styles.categoryTag}>
                <Text style={styles.categoryTagText}>{item.category}</Text>
              </View>
              {registered ? (
                <View style={styles.registeredPill}>
                  <Text style={styles.registeredPillText}>✓ Đã đăng ký</Text>
                </View>
              ) : null}
            </View>

            <Text style={styles.listTitle} numberOfLines={2}>
              {item.title}
            </Text>
            <Text style={styles.listDesc} numberOfLines={2}>
              {item.shortDesc}
            </Text>

            <View style={styles.listFooter}>
              <Text style={styles.listDate}>🗓 {item.date}</Text>
              <View style={styles.detailChip}>
                <Text style={styles.detailChipText}>Chi tiết ›</Text>
              </View>
            </View>
          </View>
        </View>
      </TouchableOpacity>
    );
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.heroHeader}>
        <View style={styles.heroTopRow}>
          <View>
            <Text style={styles.heroTitle}>Danh sách Chuyên đề</Text>
            <Text style={styles.heroSub}>
              Chọn một mục bất kỳ để mở DetailScreen
            </Text>
          </View>
          <View style={styles.studentChip}>
            <Text style={styles.studentChipText}>{filteredItems.length} mục</Text>
          </View>
        </View>
      </View>

      <View style={styles.searchWrap}>
        <TextInput
          style={styles.searchInput}
          placeholder="Tìm chuyên đề (Navigation, UI/UX, API, AI...)"
          placeholderTextColor="#64748B"
          value={searchText}
          onChangeText={setSearchText}
        />
      </View>

      <View style={styles.catScroll}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          {CATEGORIES.map((cat) => {
            const active = activeCat === cat;
            return (
              <TouchableOpacity
                key={cat}
                style={[styles.catChip, active && styles.catChipActive]}
                onPress={() => setActiveCat(cat)}
              >
                <Text style={[styles.catChipText, active && styles.catChipTextActive]}>
                  {cat}
                </Text>
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>

      <FlatList
        data={filteredItems}
        keyExtractor={(item) => item.id}
        renderItem={renderListItem}
        contentContainerStyle={styles.listContent}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Không tìm thấy chuyên đề phù hợp.</Text>
        }
      />
    </SafeAreaView>
  );
}
