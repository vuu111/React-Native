import React, { useState, useMemo } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TouchableOpacity,
  FlatList,
} from 'react-native';

import { WEEK_DAYS, SCHEDULE_DATA } from './data/scheduleData';
import styles from './styles/scheduleStyles';
import Header from './components/Header';
import ScheduleCard from './components/ScheduleCard';

/**
 * ScheduleApp — Bài tập 6: Ứng dụng lịch học trong tuần (Bai02 / Bt06)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [selectedDayId, setSelectedDayId] = useState('T2');

  const selectedDay = WEEK_DAYS.find((d) => d.id === selectedDayId) || WEEK_DAYS[0];

  const daySchedules = useMemo(
    () => SCHEDULE_DATA.filter((item) => item.dayId === selectedDayId),
    [selectedDayId]
  );

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <Header totalClasses={SCHEDULE_DATA.length} />

      {/* 7 ngày trong tuần hiển thị theo hàng ngang */}
      <View style={styles.daysSection}>
        <View style={styles.daysTitleRow}>
          <Text style={styles.sectionLabel}>Chọn ngày trong tuần</Text>
          <Text style={styles.selectedDayHint}>
            {selectedDay.fullLabel} ({daySchedules.length} môn)
          </Text>
        </View>

        <View style={styles.daysRow}>
          {WEEK_DAYS.map((day) => {
            const active = day.id === selectedDayId;
            const hasClass = SCHEDULE_DATA.some((s) => s.dayId === day.id);
            return (
              <TouchableOpacity
                key={day.id}
                style={[styles.dayChip, active && styles.dayChipActive]}
                activeOpacity={0.85}
                onPress={() => setSelectedDayId(day.id)}
              >
                <Text style={[styles.dayShort, active && styles.dayShortActive]}>
                  {day.shortLabel}
                </Text>
                <Text style={[styles.dayNum, active && styles.dayNumActive]}>
                  {day.dateNum}
                </Text>
                <View
                  style={[
                    styles.dayDot,
                    active && styles.dayDotActive,
                    !hasClass && styles.dayDotEmpty,
                  ]}
                />
              </TouchableOpacity>
            );
          })}
        </View>
      </View>

      {/* Danh sách lịch học theo ngày đã chọn */}
      <FlatList
        data={daySchedules}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.listContent}
        renderItem={({ item }) => <ScheduleCard item={item} />}
        ListEmptyComponent={
          <View style={styles.emptyCard}>
            <Text style={styles.emptyIcon}>🎉</Text>
            <Text style={styles.emptyTitle}>
              {selectedDay.fullLabel} không có lịch học!
            </Text>
            <Text style={styles.emptyDesc}>
              Bạn có thể dành thời gian ôn tập lại bài cũ hoặc chọn ngày khác từ Thứ 2 đến Thứ 6 để xem lịch học.
            </Text>
          </View>
        }
      />
    </SafeAreaView>
  );
}
