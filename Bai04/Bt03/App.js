import React, { useState, useEffect, useCallback } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  Alert,
  Keyboard,
  Platform,
  ActivityIndicator,
} from 'react-native';

import {
  initDatabase,
  getClassesWithStats,
  addClass,
  updateClass,
  deleteClass,
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getOverallStats,
  resetSampleData,
} from './services/studentDb';
import { validateClassName, validateStudentInput } from './utils/validators';
import styles from './styles/studentStyles';
import Header from './components/Header';
import ClassStatsCard from './components/ClassStatsCard';
import StudentFormCard from './components/StudentFormCard';
import StudentToolbar from './components/StudentToolbar';
import StudentCard from './components/StudentCard';
import WebConfirmModal from './components/WebConfirmModal';

const EMPTY_FORM = {
  classId: null,
  code: '',
  fullname: '',
  email: '',
  phone: '',
  score: '',
};

/**
 * StudentApp — Bài 4 / Bài tập 3: Ứng dụng quản lý sinh viên bằng expo-sqlite (Bai04 / Bt03)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [loading, setLoading] = useState(true);
  const [dbEngine, setDbEngine] = useState('expo-sqlite');
  const [activeTab, setActiveTab] = useState('students'); // 'students' | 'classes'

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [overallStats, setOverallStats] = useState({
    totalClasses: 0,
    totalStudents: 0,
    avgScore: null,
  });

  // Trạng thái bộ lọc & sắp xếp sinh viên
  const [searchQuery, setSearchQuery] = useState('');
  const [filterClassId, setFilterClassId] = useState(null);
  const [sortBy, setSortBy] = useState('fullname'); // 'fullname' | 'score'
  const [sortDir, setSortDir] = useState('ASC'); // 'ASC' | 'DESC'

  // Form lớp học
  const [classNameInput, setClassNameInput] = useState('');
  const [editingClassId, setEditingClassId] = useState(null);

  // Form sinh viên
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingStudentId, setEditingStudentId] = useState(null);

  // Thông báo trạng thái & hộp thoại xác nhận Web
  const [statusMsg, setStatusMsg] = useState(null);
  const [webModal, setWebModal] = useState(null);

  const showMessage = (type, text) => {
    setStatusMsg({ type, text });
  };

  const confirmAction = (title, message, onConfirm) => {
    if (Platform.OS === 'web') {
      setWebModal({ title, message, onConfirm });
      return;
    }
    Alert.alert(title, message, [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: 'Xác nhận', style: 'destructive', onPress: onConfirm },
    ]);
  };

  const loadAllData = useCallback(
    async (overrides = {}) => {
      const nextSearch =
        overrides.searchQuery !== undefined ? overrides.searchQuery : searchQuery;
      const nextFilterClassId =
        overrides.filterClassId !== undefined
          ? overrides.filterClassId
          : filterClassId;
      const nextSortBy = overrides.sortBy !== undefined ? overrides.sortBy : sortBy;
      const nextSortDir =
        overrides.sortDir !== undefined ? overrides.sortDir : sortDir;

      const [classList, studentList, summary] = await Promise.all([
        getClassesWithStats(),
        getStudents({
          search: nextSearch,
          classId: nextFilterClassId,
          sortBy: nextSortBy,
          sortDir: nextSortDir,
        }),
        getOverallStats(),
      ]);

      setClasses(classList);
      setStudents(studentList);
      setOverallStats(summary);

      setForm((prev) => {
        const stillExists = classList.some((c) => c.id === Number(prev.classId));
        if (stillExists) return prev;
        return {
          ...prev,
          classId: classList.length > 0 ? classList[0].id : null,
        };
      });
    },
    [searchQuery, filterClassId, sortBy, sortDir]
  );

  // Khởi tạo CSDL khi mở ứng dụng (tự nạp 4 lớp, 24 SV nếu CSDL trống)
  useEffect(() => {
    let mounted = true;
    const bootstrap = async () => {
      try {
        const info = await initDatabase();
        if (!mounted) return;
        setDbEngine(info.engine);
        await loadAllData();
        if (mounted) {
          showMessage(
            'success',
            info.engine === 'web-localStorage'
              ? 'Đang chạy bản xem trước Web (localStorage mô phỏng SQLite).'
              : 'Đã kết nối SQLite (student_app.db) thành công.'
          );
        }
      } catch (err) {
        if (mounted) {
          showMessage('error', `Lỗi khởi tạo CSDL: ${err.message}`);
        }
      } finally {
        if (mounted) setLoading(false);
      }
    };
    bootstrap();
    return () => {
      mounted = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Tự động truy vấn lại khi đổi từ khóa tìm kiếm, lớp lọc hoặc cách sắp xếp
  useEffect(() => {
    if (loading) return;
    loadAllData().catch((err) => {
      showMessage('error', `Lỗi truy vấn dữ liệu: ${err.message}`);
    });
  }, [searchQuery, filterClassId, sortBy, sortDir, loading, loadAllData]);

  // ---------------- XỬ LÝ LỚP HỌC ----------------
  const handleSaveClass = async () => {
    Keyboard.dismiss();
    const check = validateClassName(classNameInput);
    if (!check.valid) {
      showMessage('error', check.error);
      return;
    }

    try {
      if (editingClassId !== null) {
        await updateClass(editingClassId, check.value);
        showMessage('success', `✓ Đã cập nhật lớp "${check.value}".`);
      } else {
        await addClass(check.value);
        showMessage('success', `✓ Đã thêm lớp học "${check.value}".`);
      }
      setClassNameInput('');
      setEditingClassId(null);
      await loadAllData();
    } catch (err) {
      showMessage('error', err.message);
    }
  };

  const handleEditClass = (cls) => {
    setActiveTab('classes');
    setEditingClassId(cls.id);
    setClassNameInput(cls.name);
    showMessage('success', `Đang chỉnh sửa lớp "${cls.name}".`);
  };

  const handleDeleteClass = (cls) => {
    confirmAction(
      'Xác nhận xóa lớp học',
      `Bạn có chắc muốn xóa lớp "${cls.name}"? (Chỉ xóa được khi lớp không còn sinh viên.)`,
      async () => {
        try {
          await deleteClass(cls.id);
          if (editingClassId === cls.id) {
            setEditingClassId(null);
            setClassNameInput('');
          }
          const nextFilter = filterClassId === cls.id ? null : filterClassId;
          if (nextFilter !== filterClassId) {
            setFilterClassId(null);
          }
          await loadAllData({ filterClassId: nextFilter });
          showMessage('success', `✓ Đã xóa lớp "${cls.name}".`);
        } catch (err) {
          showMessage('error', err.message);
        }
      }
    );
  };

  const handleFilterFromClassCard = (classId) => {
    const nextFilter = filterClassId === classId ? null : classId;
    setFilterClassId(nextFilter);
    setActiveTab('students');
  };

  const handleResetSample = () => {
    confirmAction(
      'Đặt lại dữ liệu mẫu',
      'Thao tác này sẽ thay thế toàn bộ dữ liệu hiện tại bằng 4 lớp học và 24 sinh viên mẫu.',
      async () => {
        try {
          await resetSampleData();
          setEditingClassId(null);
          setClassNameInput('');
          setEditingStudentId(null);
          setForm(EMPTY_FORM);
          setSearchQuery('');
          setFilterClassId(null);
          await loadAllData({ searchQuery: '', filterClassId: null });
          showMessage('success', '✓ Đã khôi phục 4 lớp học và 24 sinh viên mẫu.');
        } catch (err) {
          showMessage('error', `Lỗi đặt lại dữ liệu: ${err.message}`);
        }
      }
    );
  };

  // ---------------- XỬ LÝ SINH VIÊN ----------------
  const handleChangeField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSaveStudent = async () => {
    Keyboard.dismiss();
    const check = validateStudentInput(form);
    if (!check.valid) {
      showMessage('error', check.error);
      return;
    }

    try {
      if (editingStudentId !== null) {
        await updateStudent(editingStudentId, check.value);
        showMessage(
          'success',
          `✓ Đã cập nhật sinh viên ${check.value.code} (${check.value.fullname}).`
        );
      } else {
        await addStudent(check.value);
        showMessage(
          'success',
          `✓ Đã thêm sinh viên ${check.value.code} (${check.value.fullname}).`
        );
      }
      setEditingStudentId(null);
      setForm((prev) => ({ ...EMPTY_FORM, classId: prev.classId }));
      await loadAllData();
    } catch (err) {
      showMessage('error', err.message);
    }
  };

  const handleEditStudent = (student) => {
    setActiveTab('students');
    setEditingStudentId(student.id);
    setForm({
      classId: student.class_id,
      code: student.code,
      fullname: student.fullname,
      email: student.email,
      phone: student.phone,
      score: String(student.score),
    });
    showMessage(
      'success',
      `Đang chỉnh sửa sinh viên ${student.code} (${student.fullname}).`
    );
  };

  const handleDeleteStudent = (student) => {
    confirmAction(
      'Xác nhận xóa sinh viên',
      `Xóa sinh viên ${student.code} — ${student.fullname}?`,
      async () => {
        try {
          await deleteStudent(student.id);
          if (editingStudentId === student.id) {
            setEditingStudentId(null);
            setForm((prev) => ({ ...EMPTY_FORM, classId: prev.classId }));
          }
          await loadAllData();
          showMessage(
            'success',
            `✓ Đã xóa sinh viên ${student.code} (${student.fullname}).`
          );
        } catch (err) {
          showMessage('error', err.message);
        }
      }
    );
  };

  const handleToggleSort = (field) => {
    if (sortBy === field) {
      setSortDir((prev) => (prev === 'ASC' ? 'DESC' : 'ASC'));
    } else {
      setSortBy(field);
      setSortDir(field === 'score' ? 'DESC' : 'ASC');
    }
  };

  if (loading) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
          <ActivityIndicator size="large" color="#2563EB" />
          <Text style={[styles.studentInfo, { marginTop: 12 }]}>
            Đang khởi tạo cơ sở dữ liệu SQLite...
          </Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <FlatList
        data={activeTab === 'students' ? students : []}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <>
            <Header overallStats={overallStats} dbEngine={dbEngine} />

            <View style={styles.sectionWrap}>
              {/* Thanh chuyển tab giữa Sinh viên và Lớp học */}
              <View style={styles.tabRow}>
                <TouchableOpacity
                  style={[
                    styles.tabBtn,
                    activeTab === 'students' && styles.tabBtnActive,
                  ]}
                  onPress={() => setActiveTab('students')}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.tabBtnText,
                      activeTab === 'students' && styles.tabBtnTextActive,
                    ]}
                  >
                    Sinh viên ({overallStats.totalStudents})
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.tabBtn,
                    activeTab === 'classes' && styles.tabBtnActive,
                  ]}
                  onPress={() => setActiveTab('classes')}
                  activeOpacity={0.85}
                >
                  <Text
                    style={[
                      styles.tabBtnText,
                      activeTab === 'classes' && styles.tabBtnTextActive,
                    ]}
                  >
                    Lớp học & Thống kê ({overallStats.totalClasses})
                  </Text>
                </TouchableOpacity>
              </View>

              {statusMsg ? (
                <View
                  style={[
                    styles.statusBanner,
                    statusMsg.type === 'error' && styles.statusError,
                  ]}
                >
                  <Text style={styles.statusText}>{statusMsg.text}</Text>
                  <TouchableOpacity onPress={() => setStatusMsg(null)}>
                    <Text style={styles.statusDismiss}>✕</Text>
                  </TouchableOpacity>
                </View>
              ) : null}

              {activeTab === 'classes' ? (
                <ClassStatsCard
                  classes={classes}
                  classNameInput={classNameInput}
                  editingClassId={editingClassId}
                  filterClassId={filterClassId}
                  onChangeClassName={setClassNameInput}
                  onSaveClass={handleSaveClass}
                  onCancelEditClass={() => {
                    setEditingClassId(null);
                    setClassNameInput('');
                  }}
                  onEditClass={handleEditClass}
                  onDeleteClass={handleDeleteClass}
                  onFilterByClass={handleFilterFromClassCard}
                  onResetSample={handleResetSample}
                />
              ) : (
                <>
                  <StudentFormCard
                    classes={classes}
                    form={form}
                    editingStudentId={editingStudentId}
                    onChangeField={handleChangeField}
                    onSaveStudent={handleSaveStudent}
                    onCancelEdit={() => {
                      setEditingStudentId(null);
                      setForm((prev) => ({
                        ...EMPTY_FORM,
                        classId: prev.classId,
                      }));
                    }}
                  />

                  <StudentToolbar
                    classes={classes}
                    searchQuery={searchQuery}
                    filterClassId={filterClassId}
                    sortBy={sortBy}
                    sortDir={sortDir}
                    resultCount={students.length}
                    onChangeSearch={setSearchQuery}
                    onSelectFilterClass={setFilterClassId}
                    onToggleSort={handleToggleSort}
                  />
                </>
              )}
            </View>
          </>
        }
        renderItem={({ item }) => (
          <StudentCard
            student={item}
            onEdit={handleEditStudent}
            onDelete={handleDeleteStudent}
          />
        )}
        ListEmptyComponent={
          activeTab === 'students' ? (
            <Text style={styles.emptyText}>
              Không tìm thấy sinh viên phù hợp với bộ lọc hiện tại.
            </Text>
          ) : null
        }
      />

      <WebConfirmModal modal={webModal} onClose={() => setWebModal(null)} />
    </SafeAreaView>
  );
}
