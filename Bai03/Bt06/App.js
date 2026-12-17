import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  SafeAreaView,
  StatusBar,
  ScrollView,
  View,
  Text,
  TextInput,
  TouchableOpacity,
  AppState,
  Keyboard,
  Alert,
  Platform,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

import styles from './styles/noteStyles';
import Header from './components/Header';
import NoteEditorCard, { NOTE_CATEGORIES } from './components/NoteEditorCard';
import SwipeableNoteItem from './components/SwipeableNoteItem';
import WebConfirmModal from './components/WebConfirmModal';

const NOTES_KEY = '@offlinenoteapp_notes';
const DRAFT_KEY = '@offlinenoteapp_draft';
const INIT_KEY = '@offlinenoteapp_initialized';

const DEFAULT_NOTES = [
  {
    id: 'N1',
    title: 'Ôn tập React Native API',
    content: 'Thực hành AsyncStorage, AppState, Clipboard, Keyboard, PanResponder và Alert.',
    category: 'Học tập',
    important: true,
    updatedAt: '08:00 · 17/12',
  },
  {
    id: 'N2',
    title: 'Lịch nộp bài Thực hành 03',
    content: 'Upload toàn bộ thư mục Bai03 lên GitHub và gắn link Expo Snack vào Readme.md.',
    category: 'Công việc',
    important: false,
    updatedAt: '08:05 · 17/12',
  },
  {
    id: 'N3',
    title: 'Ý tưởng giao diện thẻ vuốt',
    content: 'Vuốt sang phải để đánh dấu ghi chú quan trọng, vuốt sang trái để xác nhận xóa.',
    category: 'Ý tưởng',
    important: false,
    updatedAt: '08:10 · 17/12',
  },
];

const getTimeLabel = () => {
  const d = new Date();
  const pad = (n) => String(n).padStart(2, '0');
  return `${pad(d.getHours())}:${pad(d.getMinutes())} · ${pad(d.getDate())}/${pad(
    d.getMonth() + 1
  )}`;
};

/**
 * OfflineNoteApp — Bài 3 / Bài tập 6: Quản lý ghi chú Offline (Bai03 / Bt06)
 * Sinh viên: Trần Huỳnh Vũ · MSSV: CD-CNTT18B33 · Lớp: CĐ-CNTT18B
 */
export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');
  const [editingId, setEditingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCat, setFilterCat] = useState('Tất cả');
  const [statusMsg, setStatusMsg] = useState(null);
  const [hasRestoredDraft, setHasRestoredDraft] = useState(false);
  const [pendingDelete, setPendingDelete] = useState(null);

  const draftRef = useRef({ title: '', content: '', category: 'Học tập', editingId: null });
  const appStateRef = useRef(AppState.currentState || 'active');
  const clipboardFallbackRef = useRef('');

  useEffect(() => {
    draftRef.current = { title, content, category, editingId };
  }, [title, content, category, editingId]);

  // 1. Đọc danh sách ghi chú và khôi phục bản nháp từ AsyncStorage khi mở lại ứng dụng
  useEffect(() => {
    const loadData = async () => {
      try {
        const [initialized, rawNotes, rawDraft] = await Promise.all([
          AsyncStorage.getItem(INIT_KEY),
          AsyncStorage.getItem(NOTES_KEY),
          AsyncStorage.getItem(DRAFT_KEY),
        ]);

        if (rawNotes) {
          setNotes(JSON.parse(rawNotes));
        } else if (!initialized) {
          setNotes(DEFAULT_NOTES);
          await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(DEFAULT_NOTES));
          await AsyncStorage.setItem(INIT_KEY, '1');
        }

        if (rawDraft) {
          const parsedDraft = JSON.parse(rawDraft);
          if (parsedDraft.title || parsedDraft.content) {
            setTitle(parsedDraft.title || '');
            setContent(parsedDraft.content || '');
            setCategory(parsedDraft.category || 'Học tập');
            setEditingId(parsedDraft.editingId || null);
            setHasRestoredDraft(true);
            setStatusMsg({
              type: 'success',
              text: '✓ Đã tự động khôi phục nội dung đang soạn dở từ AsyncStorage.',
            });
          }
        }
      } catch (_) {}
    };

    loadData();
  }, []);

  // 2. Tự động lưu nội dung đang soạn khi chuyển ứng dụng xuống background (AppState)
  useEffect(() => {
    const sub = AppState.addEventListener('change', async (nextState) => {
      const prev = appStateRef.current;
      if (prev === 'active' && nextState.match(/inactive|background/)) {
        const currentDraft = draftRef.current;
        if (currentDraft.title.trim() || currentDraft.content.trim()) {
          try {
            await AsyncStorage.setItem(DRAFT_KEY, JSON.stringify(currentDraft));
          } catch (_) {}
        }
      }
      appStateRef.current = nextState;
    });

    return () => sub.remove();
  }, []);

  const persistNotes = async (nextNotes) => {
    setNotes(nextNotes);
    try {
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify(nextNotes));
      await AsyncStorage.setItem(INIT_KEY, '1');
    } catch (_) {}
  };

  // Lưu nháp đồng thời khi người dùng đang gõ (bảo đảm không mất dữ liệu kể cả khi đóng đột ngột)
  const saveDraftSilently = async (nextTitle, nextContent, nextCat, nextEditId) => {
    try {
      if (nextTitle.trim() || nextContent.trim()) {
        await AsyncStorage.setItem(
          DRAFT_KEY,
          JSON.stringify({
            title: nextTitle,
            content: nextContent,
            category: nextCat,
            editingId: nextEditId,
          })
        );
      } else {
        await AsyncStorage.removeItem(DRAFT_KEY);
      }
    } catch (_) {}
  };

  const handleSaveNote = async () => {
    Keyboard.dismiss();
    if (!title.trim() || !content.trim()) {
      const msg = 'Vui lòng nhập đầy đủ tiêu đề và nội dung ghi chú!';
      setStatusMsg({ type: 'error', text: msg });
      if (Platform.OS !== 'web') Alert.alert('Thiếu thông tin', msg);
      return;
    }

    let nextNotes;
    if (editingId) {
      nextNotes = notes.map((item) =>
        item.id === editingId
          ? {
              ...item,
              title: title.trim(),
              content: content.trim(),
              category,
              updatedAt: getTimeLabel(),
            }
          : item
      );
      setStatusMsg({ type: 'success', text: '✓ Đã cập nhật ghi chú thành công.' });
    } else {
      const newNote = {
        id: `N-${Date.now()}`,
        title: title.trim(),
        content: content.trim(),
        category,
        important: false,
        updatedAt: getTimeLabel(),
      };
      nextNotes = [newNote, ...notes];
      setStatusMsg({ type: 'success', text: '✓ Đã thêm ghi chú mới và lưu Offline.' });
    }

    await persistNotes(nextNotes);
    setTitle('');
    setContent('');
    setEditingId(null);
    setHasRestoredDraft(false);
    try {
      await AsyncStorage.removeItem(DRAFT_KEY);
    } catch (_) {}
  };

  const handlePasteFromClipboard = async () => {
    Keyboard.dismiss();
    let pasted = '';
    try {
      pasted = await Clipboard.getStringAsync();
    } catch (_) {
      pasted = clipboardFallbackRef.current;
    }
    if (!pasted && clipboardFallbackRef.current) {
      pasted = clipboardFallbackRef.current;
    }
    if (!pasted || !pasted.trim()) {
      setStatusMsg({ type: 'error', text: 'Clipboard hiện đang trống.' });
      return;
    }
    const merged = content ? `${content}\n${pasted}` : pasted;
    setContent(merged);
    saveDraftSilently(title, merged, category, editingId);
    setStatusMsg({ type: 'success', text: '↓ Đã dán nội dung từ Clipboard.' });
  };

  const handleCopyNote = async (note) => {
    Keyboard.dismiss();
    const text = `${note.title}\n${note.content}`;
    clipboardFallbackRef.current = text;
    try {
      await Clipboard.setStringAsync(text);
    } catch (_) {}
    setStatusMsg({
      type: 'success',
      text: `✓ Đã sao chép ghi chú "${note.title}" vào Clipboard.`,
    });
  };

  const handleToggleImportant = async (noteId) => {
    const nextNotes = notes.map((item) =>
      item.id === noteId ? { ...item, important: !item.important } : item
    );
    await persistNotes(nextNotes);
  };

  const confirmDeleteNote = async (noteToDelete) => {
    const nextNotes = notes.filter((item) => item.id !== noteToDelete.id);
    await persistNotes(nextNotes);
    if (editingId === noteToDelete.id) {
      setEditingId(null);
      setTitle('');
      setContent('');
    }
    setStatusMsg({
      type: 'success',
      text: `✕ Đã xóa ghi chú "${noteToDelete.title}".`,
    });
  };

  const handleRequestDelete = (note) => {
    if (Platform.OS === 'web') {
      setPendingDelete(note);
      return;
    }
    Alert.alert(
      'Xác nhận xóa ghi chú',
      `Bạn có chắc chắn muốn xóa ghi chú "${note.title}"?`,
      [
        { text: 'Hủy bỏ', style: 'cancel' },
        {
          text: 'Xóa ghi chú',
          style: 'destructive',
          onPress: () => confirmDeleteNote(note),
        },
      ],
      { cancelable: true }
    );
  };

  const filteredNotes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return notes.filter((item) => {
      const matchCat = filterCat === 'Tất cả' || item.category === filterCat;
      const matchQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.content.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [notes, searchQuery, filterCat]);

  return (
    <SafeAreaView style={styles.safeArea}>
      <StatusBar barStyle="light-content" backgroundColor="#0F172A" />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        <Header totalNotes={notes.length} hasDraft={hasRestoredDraft} />

        <View style={styles.bodyWrap}>
          <NoteEditorCard
            title={title}
            content={content}
            category={category}
            editingId={editingId}
            statusMsg={statusMsg}
            onChangeTitle={(val) => {
              setTitle(val);
              saveDraftSilently(val, content, category, editingId);
            }}
            onChangeContent={(val) => {
              setContent(val);
              saveDraftSilently(title, val, category, editingId);
            }}
            onSelectCategory={(cat) => {
              setCategory(cat);
              saveDraftSilently(title, content, cat, editingId);
            }}
            onSave={handleSaveNote}
            onPaste={handlePasteFromClipboard}
            onCancelEdit={() => {
              setEditingId(null);
              setTitle('');
              setContent('');
              saveDraftSilently('', '', category, null);
            }}
          />

          <View style={styles.searchCard}>
            <TextInput
              style={styles.searchInput}
              value={searchQuery}
              onChangeText={setSearchQuery}
              placeholder="Tìm kiếm ghi chú theo tiêu đề hoặc nội dung..."
              placeholderTextColor="#94A3B8"
            />
            <View style={styles.catRow}>
              {['Tất cả', ...NOTE_CATEGORIES].map((cat) => {
                const active = filterCat === cat;
                return (
                  <TouchableOpacity
                    key={cat}
                    style={[styles.catChip, active && styles.catChipActive]}
                    onPress={() => setFilterCat(cat)}
                    activeOpacity={0.8}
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
            <Text style={styles.swipeHint}>
              Mẹo: Vuốt thẻ sang phải để đánh dấu ★ Quan trọng · Vuốt sang trái để Xóa
            </Text>
          </View>

          {filteredNotes.length === 0 ? (
            <Text style={styles.emptyText}>
              Không có ghi chú nào phù hợp với bộ lọc hiện tại.
            </Text>
          ) : (
            filteredNotes.map((note) => (
              <SwipeableNoteItem
                key={note.id}
                note={note}
                onEdit={(item) => {
                  setEditingId(item.id);
                  setTitle(item.title);
                  setContent(item.content);
                  setCategory(item.category);
                  setStatusMsg({
                    type: 'success',
                    text: `Đang chỉnh sửa "${item.title}"`,
                  });
                }}
                onCopy={handleCopyNote}
                onToggleImportant={handleToggleImportant}
                onRequestDelete={handleRequestDelete}
              />
            ))
          )}
        </View>
      </ScrollView>

      <WebConfirmModal
        visible={Boolean(pendingDelete)}
        title="Xác nhận xóa ghi chú"
        message={
          pendingDelete
            ? `Bạn có chắc chắn muốn xóa ghi chú "${pendingDelete.title}"?`
            : ''
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={() => {
          const target = pendingDelete;
          setPendingDelete(null);
          if (target) confirmDeleteNote(target);
        }}
      />
    </SafeAreaView>
  );
}
