import { Platform } from 'react-native';
import * as FileSystem from 'expo-file-system';

const BASE_DIR = FileSystem.documentDirectory || '';
export const NOTES_FILE_URI = `${BASE_DIR}notes.json`;
export const BACKUP_FILE_URI = `${BASE_DIR}notes_backup.json`;

const WEB_NOTES_KEY = '@notebookapp_notes_json';
const WEB_BACKUP_KEY = '@notebookapp_backup_json';

const isValidNoteItem = (item) =>
  item &&
  typeof item === 'object' &&
  typeof item.code === 'string' &&
  typeof item.title === 'string' &&
  typeof item.content === 'string' &&
  typeof item.category === 'string';

const parseAndValidateNotes = (rawText) => {
  const parsed = JSON.parse(rawText);
  if (!Array.isArray(parsed) || !parsed.every(isValidNoteItem)) {
    throw new Error('INVALID_NOTES_SCHEMA');
  }
  return parsed;
};

/**
 * Đọc danh sách ghi chú từ tệp notes.json; xử lý trường hợp tệp chưa tồn tại hoặc JSON không hợp lệ
 */
export const readNotesFile = async () => {
  if (Platform.OS === 'web') {
    try {
      const raw = globalThis?.localStorage?.getItem(WEB_NOTES_KEY);
      if (raw == null) return { exists: false, notes: [], error: null };
      const notes = parseAndValidateNotes(raw);
      return { exists: true, notes, error: null };
    } catch (_) {
      return {
        exists: true,
        notes: [],
        error: 'Dữ liệu trong notes.json không hợp lệ (lỗi định dạng JSON).',
      };
    }
  }

  try {
    const info = await FileSystem.getInfoAsync(NOTES_FILE_URI);
    if (!info.exists) {
      return { exists: false, notes: [], error: null };
    }
    const raw = await FileSystem.readAsStringAsync(NOTES_FILE_URI);
    const notes = parseAndValidateNotes(raw);
    return { exists: true, notes, error: null };
  } catch (err) {
    return {
      exists: true,
      notes: [],
      error: 'Không thể đọc hoặc dữ liệu trong notes.json không hợp lệ!',
    };
  }
};

/**
 * Ghi danh sách ghi chú xuống tệp notes.json
 */
export const writeNotesFile = async (notes) => {
  const json = JSON.stringify(notes, null, 2);
  if (Platform.OS === 'web') {
    globalThis?.localStorage?.setItem(WEB_NOTES_KEY, json);
    return true;
  }
  await FileSystem.writeAsStringAsync(NOTES_FILE_URI, json);
  return true;
};

/**
 * Sao lưu notes.json sang notes_backup.json
 */
export const backupNotesFile = async () => {
  if (Platform.OS === 'web') {
    const raw = globalThis?.localStorage?.getItem(WEB_NOTES_KEY);
    if (raw == null) {
      throw new Error('FILE_NOT_FOUND');
    }
    parseAndValidateNotes(raw);
    globalThis?.localStorage?.setItem(WEB_BACKUP_KEY, raw);
    return true;
  }

  const info = await FileSystem.getInfoAsync(NOTES_FILE_URI);
  if (!info.exists) {
    throw new Error('FILE_NOT_FOUND');
  }
  const raw = await FileSystem.readAsStringAsync(NOTES_FILE_URI);
  parseAndValidateNotes(raw);
  await FileSystem.writeAsStringAsync(BACKUP_FILE_URI, raw);
  return true;
};

/**
 * Khôi phục notes.json từ bản sao lưu notes_backup.json
 */
export const restoreNotesFromBackup = async () => {
  if (Platform.OS === 'web') {
    const raw = globalThis?.localStorage?.getItem(WEB_BACKUP_KEY);
    if (raw == null) {
      throw new Error('BACKUP_NOT_FOUND');
    }
    const notes = parseAndValidateNotes(raw);
    globalThis?.localStorage?.setItem(WEB_NOTES_KEY, raw);
    return notes;
  }

  const backupInfo = await FileSystem.getInfoAsync(BACKUP_FILE_URI);
  if (!backupInfo.exists) {
    throw new Error('BACKUP_NOT_FOUND');
  }
  const raw = await FileSystem.readAsStringAsync(BACKUP_FILE_URI);
  const notes = parseAndValidateNotes(raw);
  await FileSystem.writeAsStringAsync(NOTES_FILE_URI, raw);
  return notes;
};

/**
 * Xóa tệp notes.json (giữ bản sao lưu để kiểm thử khôi phục)
 */
export const deleteNotesFile = async () => {
  if (Platform.OS === 'web') {
    globalThis?.localStorage?.removeItem(WEB_NOTES_KEY);
    return true;
  }
  const info = await FileSystem.getInfoAsync(NOTES_FILE_URI);
  if (info.exists) {
    await FileSystem.deleteAsync(NOTES_FILE_URI, { idempotent: true });
  }
  return true;
};
