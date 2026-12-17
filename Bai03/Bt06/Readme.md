<div align="center">

# 📝 BÀI TẬP 6: ỨNG DỤNG QUẢN LÝ GHI CHÚ OFFLINE (`OfflineNoteApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-0F172A?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-OfflineNoteApp-6366F1?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 3: Sử dụng các API (Application Programming Interface) · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai03 → Bt06`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `OfflineNoteApp`)

* **Link Expo Snack (`OfflineNoteApp`):** `https://snack.expo.dev/@tranvu1111/offlinenoteapp` *(Cập nhật đúng URL Snack sau khi lưu với tên **`OfflineNoteApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & TÍCH HỢP 6 API

Ứng dụng kết hợp đầy đủ **6 API** (`AsyncStorage`, `AppState`, `Clipboard`, `Keyboard`, `PanResponder`, `Alert`) để quản lý ghi chú Offline hoàn chỉnh:

```text
Bai03/Bt06/
├── App.js                           # Điều phối AsyncStorage, AppState (tự lưu nháp), Clipboard, Keyboard & Alert
├── app.json & package.json          # Cấu hình Expo (name: OfflineNoteApp, Expo SDK 52)
├── styles/
│   └── noteStyles.js                # External StyleSheet (Platform.select, Swipe background, Note Card)
├── components/
│   ├── Header.js                    # Thanh tiêu đề OfflineNoteApp + trạng thái khôi phục nháp
│   ├── NoteEditorCard.js            # Form thêm/sửa ghi chú, phân loại 4 danh mục & nút Dán từ Clipboard
│   ├── SwipeableNoteItem.js         # Thẻ ghi chú gắn PanResponder (vuốt phải ghim ★, vuốt trái xóa)
│   └── WebConfirmModal.js           # Modal xác nhận xóa trên Web (giữ Alert.alert trên iOS/Android)
└── images/
    └── giao-dien-offlinenoteapp.png # Ảnh so sánh giao diện trước/sau & thao tác vuốt PanResponder
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện OfflineNoteApp trước và sau khi tích hợp 6 API](images/giao-dien-offlinenoteapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `SwipeableNoteItem.js` — Vuốt sang trái xóa & vuốt sang phải đánh dấu quan trọng (`PanResponder`)
* **Trước:** Thẻ ghi chú tĩnh, chỉ thao tác qua nút bấm thông thường.
* **Sau:** Tích hợp **`PanResponder`** kết hợp `Animated.Value` dịch chuyển ngang thẻ ghi chú (`translateX: panX`), hé lộ nền vàng **`★ Quan trọng`** khi vuốt sang phải (`dx >= 70`) và nền đỏ **`✕ Xóa`** khi vuốt sang trái (`dx <= -70`).

```javascript
// components/SwipeableNoteItem.js
const panResponder = useRef(
  PanResponder.create({
    onMoveShouldSetPanResponder: (_, gesture) =>
      Math.abs(gesture.dx) > 12 && Math.abs(gesture.dx) > Math.abs(gesture.dy) * 1.2,
    onPanResponderMove: (_, gesture) => {
      const clamped = Math.max(-130, Math.min(130, gesture.dx));
      panX.setValue(clamped);
    },
    onPanResponderRelease: (_, gesture) => {
      if (gesture.dx <= -70) {
        deleteRef.current?.(noteRef.current);
      } else if (gesture.dx >= 70) {
        toggleRef.current?.(noteRef.current.id);
      }
      Animated.spring(panX, { toValue: 0, useNativeDriver: true, bounciness: 8 }).start();
    },
  })
).current;
```

---

### 4.2. Tự lưu nháp khi chuyển xuống Background (`AppState` + `AsyncStorage`) trong `App.js`
* **Thay đổi:** Khi `AppState` chuyển từ `active` sang `background`/`inactive`, ứng dụng tự động lưu nội dung đang soạn vào `DRAFT_KEY`, và tự động khôi phục lại lên `NoteEditorCard` khi người dùng mở lại ứng dụng.

```javascript
// App.js — Lưu nháp tự động khi xuống nền & khôi phục khi mở lại
useEffect(() => {
  const sub = AppState.addEventListener('change', async (nextState) => {
    const prev = appStateRef.current;
    if (prev === 'active' && nextState.match(/inactive|background/)) {
      const currentDraft = draftRef.current;
      if (currentDraft.title.trim() || currentDraft.content.trim()) {
        await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(currentDraft));
      }
    }
    appStateRef.current = nextState;
  });
  return () => sub.remove();
}, []);
```

---

### 4.3. Component `NoteEditorCard.js` — Tích hợp `Clipboard`, `Keyboard.dismiss()` & `Alert`
* **Thay đổi:** Cho phép sao chép nội dung ghi chú qua `Clipboard.setStringAsync`, dán trực tiếp vào ô nội dung qua `Clipboard.getStringAsync`, tự ẩn bàn phím với `Keyboard.dismiss()` và yêu cầu xác nhận qua `Alert.alert` trước khi xóa ghi chú.
