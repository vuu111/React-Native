import React, { useState } from 'react';
import { SafeAreaView, ScrollView, View, Text, TextInput, Pressable } from 'react-native';
import styles from '../styles/bookingStyles';
import { AVAILABLE_DATES, SERVICES, TIME_SLOTS } from '../data/servicesData';
import DateSelector from '../components/DateSelector';
import TimeSlot from '../components/TimeSlot';
import BookingSummary from '../components/BookingSummary';

export default function BookingScreen({ route, navigation }) {
  const service = route?.params?.service || SERVICES[0];
  const [selectedDate, setSelectedDate] = useState(AVAILABLE_DATES[0].date);
  const [selectedTime, setSelectedTime] = useState(TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState('Trần Huỳnh Vũ');
  const [note, setNote] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  const handleContinue = () => {
    if (!customerName.trim()) {
      setErrorMsg('Vui lòng nhập tên khách hàng trước khi tiếp tục.');
      return;
    }
    setErrorMsg('');
    navigation.navigate('ConfirmationScreen', {
      service,
      date: selectedDate,
      time: selectedTime,
      customerName: customerName.trim(),
      note: note.trim(),
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.scrollContent}>
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>Đặt lịch: {service.name}</Text>

          <Text style={styles.fieldLabel}>1. Chọn ngày hẹn</Text>
          <DateSelector
            dates={AVAILABLE_DATES}
            selectedDate={selectedDate}
            onSelectDate={setSelectedDate}
          />

          <Text style={styles.fieldLabel}>2. Chọn khung giờ</Text>
          <TimeSlot
            slots={TIME_SLOTS}
            selectedTime={selectedTime}
            onSelectTime={setSelectedTime}
          />

          <Text style={styles.fieldLabel}>3. Tên khách hàng</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Nhập họ tên khách hàng..."
            placeholderTextColor="#94A3B8"
            value={customerName}
            onChangeText={(text) => {
              setCustomerName(text);
              if (errorMsg) setErrorMsg('');
            }}
          />
          {errorMsg ? <Text style={styles.errorText}>{errorMsg}</Text> : null}

          <Text style={styles.fieldLabel}>4. Ghi chú thêm (tùy chọn)</Text>
          <TextInput
            style={styles.textInput}
            placeholder="Ví dụ: Yêu cầu nhân viên tư vấn thêm..."
            placeholderTextColor="#94A3B8"
            value={note}
            onChangeText={setNote}
          />
        </View>

        <BookingSummary
          service={service}
          date={selectedDate}
          time={selectedTime}
          customerName={customerName}
          note={note}
        />

        <View style={{ paddingHorizontal: 16 }}>
          <Pressable style={styles.primaryBtn} onPress={handleContinue}>
            <Text style={styles.primaryBtnText}>Tiếp tục kiểm tra & Xác nhận →</Text>
          </Pressable>

          <Pressable style={styles.outlineBtn} onPress={() => navigation.goBack()}>
            <Text style={styles.outlineBtnText}>← Quay lại chi tiết dịch vụ</Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
