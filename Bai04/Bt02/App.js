import React, { useState, useEffect, useMemo } from 'react';
import {
  SafeAreaView,
  StatusBar,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Alert,
  Keyboard,
  Platform,
} from 'react-native';

import { NOTEBOOK_CATEGORIES, SAMPLE_NOTES } from './data/sampleNotes';
import {
  readNotesFile,
  writeNotesFile,
  backupNotesFile,
  restoreNotesFromBackup,
  deleteNotesFile,
} from './services/notesFileService';
import styles from './styles/notebookStyles';
import Header from './components/Header';
import CategoryStatsCard from './components/CategoryStatsCard';
import NoteFormCard from './components/NoteFormCard';
import NoteCard from './components/NoteCard';

const getTodayDate = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${d.getFullYear()}`;
};

/**
 * NotebookApp — Bài 4 / Bài tập 2: Ứng dụng sổ tay cá nhân (Bai04 / Bt02)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [notes, setNotes] = useState([]);
  const [code, setCode] = useState('');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');
  const [editingCode, setEditingCode] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState('Tất cả');
  const [statusMsg, setStatusMsg] = useState(null);

  // Đọc dữ liệu từ notes.json khi khởi động; xử lý tệp chưa tồn tại hoặc JSON không hợp lệ
  useEffect(() => {
    const initLoad = async () => {
      const result = await readNotesFile();
      if (result.error) {
        setNotes([]);
        setStatusMsg({ type: 'error', text: result.error });
        return;
      }

      if (!result.exists) {
        // Lần đầu chưa có tệp notes.json -> khởi tạo sẵn 10 ghi chú mẫu để kiểm thử
        await writeNotesFile(SAMPLE_NOTES);
        setNotes(SAMPLE_NOTES);
        setStatusMsg({
          type: 'success',
          text: 'Tệp notes.json chưa tồn tại — đã tạo sẵn 10 ghi chú mẫu.',
        });
        return;
      }

      setNotes(result.notes);
      setStatusMsg({
        type: 'success',
        text: `✓ Đã đọc ${result.notes.length} ghi chú từ notes.json.`,
      });
    };

    initLoad();
  }, []);

  const persistNotes = async (nextNotes, successText) => {
    setNotes(nextNotes);
    try {
      await writeNotesFile(nextNotes);
      if (successText) {
        setStatusMsg({ type: 'success', text: successText });
      }
    } catch (_) {
      setStatusMsg({
        type: 'error',
        text: 'Lỗi khi ghi dữ liệu xuống tệp notes.json.',
      });
    }
  };

  const handleSaveNote = async () => {
    Keyboard.dismiss();
    const cleanCode = code.trim().toUpperCase();
    if (!cleanCode || !title.trim() || !content.trim()) {
      setStatusMsg({
        type: 'error',
        text: 'Vui lòng nhập đầy đủ mã, tiêu đề và nội dung ghi chú!',
      });
      return;
    }

    if (editingCode) {
      const updated = notes.map((item) =>
        item.code === editingCode
          ? {
              ...item,
              title: title.trim(),
              content: content.trim(),
              category,
              updatedAt: getTodayDate(),
            }
          : item
      );
      await persistNotes(updated, `✓ Đã cập nhật ghi chú ${editingCode} vào notes.json.`);
    } else {
      const duplicate = notes.some(
        (item) => item.code.toUpperCase() === cleanCode
      );
      if (duplicate) {
        setStatusMsg({
          type: 'error',
          text: `Mã ghi chú "${cleanCode}" đã tồn tại!`,
        });
        return;
      }
      const newNote = {
        code: cleanCode,
        title: title.trim(),
        content: content.trim(),
        category,
        updatedAt: getTodayDate(),
      };
      await persistNotes(
        [newNote, ...notes],
        `✓ Đã thêm ghi chú ${cleanCode} và lưu vào notes.json.`
      );
    }

    setCode('');
    setTitle('');
    setContent('');
    setEditingCode(null);
  };

  const handleDeleteNote = (target) => {
    const performDelete = async () => {
      const next = notes.filter((n) => n.code !== target.code);
      await persistNotes(next, `✕ Đã xóa ghi chú ${target.code} khỏi notes.json.`);
      if (editingCode === target.code) {
        setEditingCode(null);
        setCode('');
        setTitle('');
        setContent('');
      }
    };

    if (Platform.OS === 'web') {
      performDelete();
      return;
    }
    Alert.alert('Xác nhận xóa', `Xóa ghi chú ${target.code} (${target.title})?`, [
      { text: 'Hủy bỏ', style: 'cancel' },
      { text: 'Xóa', style: 'destructive', onPress: performDelete },
    ]);
  };

  const handleBackup = async () => {
    try {
      await backupNotesFile();
      setStatusMsg({
        type: 'success',
        text: `⇪ Đã sao lưu ${notes.length} ghi chú sang notes_backup.json.`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: 'Không tìm thấy notes.json hợp lệ để sao lưu.',
      });
    }
  };

  const handleRestore = async () => {
    try {
      const restored = await restoreNotesFromBackup();
      setNotes(restored);
      setStatusMsg({
        type: 'success',
        text: `↺ Đã khôi phục ${restored.length} ghi chú từ notes_backup.json!`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'error',
        text: 'Chưa có tệp sao lưu hoặc dữ liệu sao lưu không hợp lệ.',
      });
    }
  };

  const handleWipeAll = () => {
    const performWipe = async () => {
      await deleteNotesFile();
      setNotes([]);
      setEditingCode(null);
      setStatusMsg({
        type: 'error',
        text: 'Đã xóa tệp notes.json (có thể nhấn "Khôi phục" hoặc "+ 10 mẫu").',
      });
    };

    if (Platform.OS === 'web') {
      performWipe();
      return;
    }
    Alert.alert(
      'Xác nhận xóa dữ liệu',
      'Xóa tệp notes.json hiện tại? (Bản sao lưu notes_backup.json vẫn được giữ lại)',
      [
        { text: 'Hủy bỏ', style: 'cancel' },
        { text: 'Xóa tệp', style: 'destructive', onPress: performWipe },
      ]
    );
  };

  const handleSeed10Notes = async () => {
    await persistNotes(
      SAMPLE_NOTES,
      '✓ Đã nạp lại 10 ghi chú mẫu (NB01–NB10) vào notes.json.'
    );
  };

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((n) => {
      const matchCat = filterCat === 'Tất cả' || n.category === filterCat;
      const matchQ =
        !q ||
        n.code.toLowerCase().includes(q) ||
        n.title.toLowerCase().includes(q) ||
        n.content.toLowerCase().includes(q);
      return matchCat && matchQ;
    });
  }, [notes, searchQuery, filterCat]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <FlatList
        data={filteredNotes}
        keyExtractor={(item) => item.code}
        contentContainerStyle={styles.listContent}
        keyboardShouldPersistTaps="handled"
        ListHeaderComponent={
          <>
            <Header totalNotes={notes.length} />

            <View style={styles.sectionWrap}>
              <CategoryStatsCard
                notes={notes}
                onBackup={handleBackup}
                onRestore={handleRestore}
                onWipeAll={handleWipeAll}
              />

              <NoteFormCard
                code={code}
                title={title}
                content={content}
                category={category}
                editingCode={editingCode}
                statusMsg={statusMsg}
                onChangeCode={setCode}
                onChangeTitle={setTitle}
                onChangeContent={setContent}
                onSelectCategory={setCategory}
                onSave={handleSaveNote}
                onSeedSample={handleSeed10Notes}
                onCancelEdit={() => {
                  setEditingCode(null);
                  setCode('');
                  setTitle('');
                  setContent('');
                }}
              />

              <TextInput
                style={styles.searchInput}
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Tìm kiếm ghi chú theo mã, tiêu đề hoặc nội dung..."
                placeholderTextColor="#94A3B8"
              />

              <View style={styles.chipRow}>
                {['Tất cả', ...NOTEBOOK_CATEGORIES].map((cat) => {
                  const active = filterCat === cat;
                  return (
                    <TouchableOpacity
                      key={cat}
                      style={[styles.catChip, active && styles.catChipActive]}
                      onPress={() => setFilterCat(cat)}
                      activeOpacity={0.85}
                    >
                      <Text
                        style={[
                          styles.catChipText,
                          active && styles.catChipTextActive,
                        ]}
                      >
                        {cat}
                      </Text>
                    </TouchableOpacity>
                  );
                })}
              </View>
            </View>
          </>
        }
        renderItem={({ item }) => (
          <NoteCard
            note={item}
            onEdit={(note) => {
              setEditingCode(note.code);
              setCode(note.code);
              setTitle(note.title);
              setContent(note.content);
              setCategory(note.category);
              setStatusMsg({
                type: 'success',
                text: `Đang chỉnh sửa ghi chú ${note.code}`,
              });
            }}
            onDelete={handleDeleteNote}
          />
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Chưa có ghi chú phù hợp. Hãy thêm ghi chú hoặc bấm "Khôi phục" / "+ 10 mẫu".
          </Text>
        }
      />
    </SafeAreaView>
  );
}
