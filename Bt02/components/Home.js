import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  View,
  Text,
  TouchableOpacity,
  Alert,
} from 'react-native';

import {
  STUDENT_INFO,
  COURSE_STATS,
  COURSES,
  MENU_ITEMS,
} from '../data/learningData';
import styles from '../styles/learningStyles';
import Header from './Header';
import StatCard from './StatCard';
import CourseCard from './CourseCard';
import BottomMenu from './BottomMenu';

const STATUS_FILTERS = ['Tất cả', 'Đang học', 'Hoàn thành'];

export default function Home() {
  const [activeMenu, setActiveMenu] = useState('home');
  const [statusFilter, setStatusFilter] = useState('Tất cả');

  const visibleCourses = useMemo(() => {
    if (statusFilter === 'Tất cả') return COURSES;
    return COURSES.filter((c) => c.status === statusFilter);
  }, [statusFilter]);

  const handleCoursePress = (course) => {
    Alert.alert(
      course.title,
      `Mã môn: ${course.id}\nGiảng viên: ${course.instructor}\nTiến độ: ${course.progress}% (${course.status})`
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" backgroundColor="#312E81" />

      {/* 1. Component Header: Lời chào & Thông tin sinh viên */}
      <Header student={STUDENT_INFO} />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* 2. Component StatCard: Thống kê khóa học */}
        <StatCard stats={COURSE_STATS} />

        {/* Bộ lọc trạng thái môn học */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>📚 Danh sách môn học</Text>
          <Text style={styles.sectionCount}>{visibleCourses.length} môn</Text>
        </View>

        <View style={styles.filterRow}>
          {STATUS_FILTERS.map((f) => {
            const active = statusFilter === f;
            return (
              <TouchableOpacity
                key={f}
                style={[styles.filterChip, active && styles.filterChipActive]}
                onPress={() => setStatusFilter(f)}
              >
                <Text style={[styles.filterText, active && styles.filterTextActive]}>
                  {f}
                </Text>
              </TouchableOpacity>
            );
          })}
        </View>

        {/* 3. Component CourseCard: Từng môn học trong danh sách */}
        {visibleCourses.map((course) => (
          <CourseCard
            key={course.id}
            course={course}
            onPress={handleCoursePress}
          />
        ))}
      </ScrollView>

      {/* 4. Component BottomMenu: Thanh menu giả lập ở cuối màn hình */}
      <BottomMenu
        items={MENU_ITEMS}
        activeKey={activeMenu}
        onSelect={setActiveMenu}
      />
    </SafeAreaView>
  );
}
