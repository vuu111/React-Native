import React, { useState } from 'react';
import { SafeAreaView, StatusBar, ScrollView, View, Alert, Platform } from 'react-native';

import styles from './styles/alertStyles';
import Header from './components/Header';
import ActionCard from './components/ActionCard';
import ResultBox from './components/ResultBox';
import WebConfirmModal from './components/WebConfirmModal';

const getTimeString = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`;
};

const INITIAL_RESULT = {
  status: 'idle',
  actionName: 'Khởi tạo',
  choiceLabel: 'Chưa chọn',
  title: 'Sẵn sàng tiếp nhận thao tác',
  detail: 'Nhấn Lưu thông tin, Xóa dữ liệu hoặc Thoát để xem phản hồi từ Alert API.',
  timestamp: '--:--:--',
};

/**
 * AllertApp — Bài 3 / Bài tập 1: Ứng dụng xác nhận thao tác (Bai03 / Bt01)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [latestResult, setLatestResult] = useState(INITIAL_RESULT);
  const [history, setHistory] = useState([]);
  const [sessionEnded, setSessionEnded] = useState(false);
  const [webModal, setWebModal] = useState(null);

  const recordChoice = ({ status, actionName, choiceLabel, title, detail }) => {
    const entry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      status,
      actionName,
      choiceLabel,
      title,
      detail,
      timestamp: getTimeString(),
    };
    setLatestResult(entry);
    setHistory((prev) => [entry, ...prev].slice(0, 8));
  };

  // Gọi Alert.alert gốc trên iOS/Android; hiển thị Modal tương ứng khi chạy trên Web preview
  const showAlertDialog = (title, message, buttons) => {
    if (Platform.OS === 'web') {
      setWebModal({ title, message, buttons });
      return;
    }
    Alert.alert(title, message, buttons, { cancelable: true });
  };

  // 1. Khi nhấn Lưu thông tin -> hiển thị thông báo thành công
  const handleSave = () => {
    const successDetail = 'Thông tin đã được lưu thành công vào hệ thống.';
    recordChoice({
      status: 'success',
      actionName: 'Lưu thông tin',
      choiceLabel: 'Thành công',
      title: 'Lưu thông tin thành công',
      detail: successDetail,
    });

    showAlertDialog('Thông báo thành công', successDetail, [
      {
        text: 'Đóng',
        onPress: () => {},
      },
    ]);
  };

  // 2. Khi nhấn Xóa dữ liệu -> hộp thoại xác nhận với 2 lựa chọn Đồng ý và Hủy bỏ
  const handleDelete = () => {
    showAlertDialog(
      'Xác nhận xóa dữ liệu',
      'Bạn có chắc chắn muốn xóa toàn bộ dữ liệu hiện tại? Thao tác này không thể hoàn tác.',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () =>
            recordChoice({
              status: 'cancel',
              actionName: 'Xóa dữ liệu',
              choiceLabel: 'Hủy bỏ',
              title: 'Đã hủy thao tác xóa dữ liệu',
              detail: 'Bạn đã chọn: Hủy bỏ — Dữ liệu hiện tại vẫn được giữ nguyên.',
            }),
        },
        {
          text: 'Đồng ý',
          style: 'destructive',
          onPress: () =>
            recordChoice({
              status: 'danger',
              actionName: 'Xóa dữ liệu',
              choiceLabel: 'Đồng ý',
              title: 'Đã xác nhận xóa dữ liệu',
              detail: 'Bạn đã chọn: Đồng ý — Toàn bộ dữ liệu đã được xóa.',
            }),
        },
      ]
    );
  };

  // 3. Khi nhấn Thoát -> hộp thoại xác nhận kết thúc phiên làm việc
  const handleExit = () => {
    showAlertDialog(
      'Xác nhận thoát',
      'Bạn có chắc chắn muốn kết thúc phiên làm việc hiện tại không?',
      [
        {
          text: 'Hủy bỏ',
          style: 'cancel',
          onPress: () =>
            recordChoice({
              status: 'cancel',
              actionName: 'Thoát',
              choiceLabel: 'Hủy bỏ',
              title: 'Hủy kết thúc phiên làm việc',
              detail: 'Bạn đã chọn: Hủy bỏ — Tiếp tục phiên làm việc.',
            }),
        },
        {
          text: 'Kết thúc phiên',
          style: 'destructive',
          onPress: () => {
            setSessionEnded(true);
            recordChoice({
              status: 'exit',
              actionName: 'Thoát',
              choiceLabel: 'Kết thúc phiên',
              title: 'Phiên làm việc đã kết thúc',
              detail: 'Bạn đã chọn: Kết thúc phiên — Phiên làm việc hiện tại đã được đóng.',
            });
          },
        },
      ]
    );
  };

  const handleRestartSession = () => {
    setSessionEnded(false);
    recordChoice({
      status: 'success',
      actionName: 'Phiên mới',
      choiceLabel: 'Đang hoạt động',
      title: 'Đã khởi động lại phiên làm việc',
      detail: 'Phiên làm việc mới đã sẵn sàng tiếp nhận thao tác.',
    });
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <ScrollView contentContainerStyle={styles.scrollContent}>
        <Header sessionEnded={sessionEnded} />

        <View style={styles.bodyWrap}>
          <ActionCard
            onSave={handleSave}
            onDelete={handleDelete}
            onExit={handleExit}
            sessionEnded={sessionEnded}
          />

          <ResultBox
            latestResult={latestResult}
            history={history}
            sessionEnded={sessionEnded}
            onRestartSession={handleRestartSession}
            onClearHistory={() => setHistory([])}
          />
        </View>
      </ScrollView>

      <WebConfirmModal modalConfig={webModal} onClose={() => setWebModal(null)} />
    </SafeAreaView>
  );
}
