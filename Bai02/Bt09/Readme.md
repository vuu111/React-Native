<div align="center">

# 🃏 BÀI TẬP 9: ỨNG DỤNG FLASHCARD HỌC TỪ VỰNG (`FlashCardApp`)

[![Sinh Viên](https://img.shields.io/badge/Sinh%20Vi%C3%AAn-Tr%E1%BA%A7n%20Hu%E1%BB%B3nh%20V%C5%A9-312E81?style=for-the-badge&logo=react&logoColor=white)](#)
[![MSSV](https://img.shields.io/badge/MSSV-CD--CNTT18B33-6366f1?style=for-the-badge)](#)
[![Lớp](https://img.shields.io/badge/L%E1%BB%9Bp-C%C4%90--CNTT18B-10b981?style=for-the-badge)](#)
[![Expo](https://img.shields.io/badge/Expo%20Snack-FlashCardApp-4F46E5?style=for-the-badge&logo=expo&logoColor=white)](#)

**Bài 2: Xây dựng giao diện ứng dụng với React Native · Tối đa 10.0 điểm**  
**Repository:** `React-Native → Bai02 → Bt09`

</div>

---

## 🔗 1. LINK ỨNG DỤNG TỪ EXPO (ĐẶT TÊN BÀI NỘP: `FlashCardApp`)

* **Link Expo Snack (`FlashCardApp`):** `https://snack.expo.dev/@tranvu1111/flashcardapp` *(Cập nhật đúng URL Snack sau khi lưu Snack tên **`FlashCardApp`** trên tài khoản Expo của bạn)*

---

## 📂 2. CẤU TRÚC THƯ MỤC & 5 COMPONENT BẮT BUỘC

Đáp ứng đầy đủ **5 component bắt buộc** (`DeckCard`, `Flashcard`, `ProgressBar`, `StudyControls`, `ResultSummary`) cùng hiệu ứng lật thẻ 3D và hiệu ứng hoàn thành bằng **Animated API**:

```text
Bai02/Bt09/
├── App.js                             # Chọn bộ từ -> Học Flashcard -> Tổng kết hoàn thành
├── app.json & package.json            # Cấu hình Expo (name: FlashCardApp)
├── data/flashcardsData.js             # 3 bộ từ vựng (10 thẻ React Native, 8 thẻ IT, 6 thẻ Backend)
├── styles/flashcardStyles.js          # External StyleSheet (Platform.select, backfaceVisibility, Shadow)
├── components/
│   ├── DeckCard.js                    # Thẻ chọn bộ từ vựng
│   ├── Flashcard.js                   # Thẻ lật 2 mặt (Anh <-> Việt) hiệu ứng 3D rotateY
│   ├── ProgressBar.js                 # Tiến độ học (VD: 3/10 thẻ) + thanh Animated.View
│   ├── StudyControls.js               # Nút Đã nhớ, Cần ôn tập, Quay lại, Tiếp theo
│   └── ResultSummary.js               # Tổng kết khi học hết bộ từ có hiệu ứng Animated.parallel
└── images/giao-dien-flashcardapp.png
```

---

## 📷 3. HÌNH ẢNH SỰ THAY ĐỔI GIAO DIỆN CỦA CÁC COMPONENT

![So sánh giao diện FlashCardApp trước và sau khi tạo hiệu ứng](images/giao-dien-flashcardapp.png)

---

## 💻 4. CÁC DÒNG CODE THAY ĐỔI GIAO DIỆN CỦA CÁC THÀNH PHẦN & COMPONENT

### 4.1. Component `Flashcard.js` — Hiệu ứng lật thẻ 3D `rotateY`
```jsx
// components/Flashcard.js — Lật mặt trước (English) <-> mặt sau (Tiếng Việt)
const frontRotateY = flipAnim.interpolate({ inputRange: [0, 180], outputRange: ['0deg', '180deg'] });
const backRotateY = flipAnim.interpolate({ inputRange: [0, 180], outputRange: ['180deg', '360deg'] });

<Animated.View style={[styles.cardFace, styles.cardFront, { opacity: frontOpacity, transform: [{ perspective: 1000 }, { rotateY: frontRotateY }] }]}>
  <Text style={styles.wordEn}>{card.en}</Text>
</Animated.View>
<Animated.View style={[styles.cardFace, styles.cardBack, { opacity: backOpacity, transform: [{ perspective: 1000 }, { rotateY: backRotateY }] }]}>
  <Text style={styles.wordVi}>{card.vi}</Text>
</Animated.View>
```

### 4.2. Component `ProgressBar.js`, `StudyControls.js` & `ResultSummary.js`
* **`ProgressBar.js`:** Hiển thị `{currentStep}/{total} thẻ` (VD: `3/10 thẻ`) và đếm số thẻ **Đã nhớ** / **Cần ôn tập**.
* **`StudyControls.js`:** Đầy đủ nút **`✓ Đã nhớ`**, **`↻ Cần ôn tập`**, **`← Quay lại`** và **`Tiếp theo →`**.
* **`ResultSummary.js`:** Khi học hết bộ từ, xuất hiện với `Animated.parallel` (`opacity` + `translateY` + `Animated.spring` `scale`).
