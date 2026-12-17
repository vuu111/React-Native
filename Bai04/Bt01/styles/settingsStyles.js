import { Platform, StyleSheet } from 'react-native';

export const LIGHT_THEME = {
  bg: '#F1F5F9',
  card: '#FFFFFF',
  cardBorder: '#E2E8F0',
  inputBg: '#F8FAFC',
  inputBorder: '#CBD5E1',
  textPrimary: '#0F172A',
  textSecondary: '#475569',
  textMuted: '#64748B',
  headerBg: '#0F172A',
  chipBg: '#F1F5F9',
  chipBorder: '#CBD5E1',
  divider: '#E2E8F0',
  previewBg: '#EEF2FF',
  previewBorder: '#C7D2FE',
};

export const DARK_THEME = {
  bg: '#020617',
  card: '#0F172A',
  cardBorder: '#1E293B',
  inputBg: '#1E293B',
  inputBorder: '#334155',
  textPrimary: '#F8FAFC',
  textSecondary: '#CBD5E1',
  textMuted: '#94A3B8',
  headerBg: '#1E1B4B',
  chipBg: '#1E293B',
  chipBorder: '#334155',
  divider: '#1E293B',
  previewBg: '#1E293B',
  previewBorder: '#4338CA',
};

const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
  android: { elevation: 5 },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.12,
    shadowRadius: 12,
  },
});

export default StyleSheet.create({
  safeArea: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 36,
  },

  // Header
  header: {
    paddingTop: Platform.OS === 'android' ? 40 : 18,
    paddingBottom: 22,
    paddingHorizontal: 18,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    ...cardShadow,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  appBadge: {
    marginLeft: 9,
    backgroundColor: '#6366F1',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
    transform: [{ rotate: '-2deg' }],
  },
  appBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  themePill: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(255, 255, 255, 0.14)',
    borderWidth: 1,
    borderColor: 'rgba(255, 255, 255, 0.3)',
  },
  themePillText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '700',
  },
  headerSub: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  headerMeta: {
    fontSize: 11.5,
    color: '#94A3B8',
    marginTop: 3,
  },

  bodyWrap: {
    paddingHorizontal: 16,
    marginTop: 16,
  },

  card: {
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 24,
    borderWidth: 1,
    borderBottomWidth: 3.5,
    borderBottomColor: '#6366F1',
    padding: 16,
    marginBottom: 16,
    ...cardShadow,
  },
  cardTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    marginBottom: 12,
  },
  fieldGroup: {
    marginBottom: 12,
  },
  label: {
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 5,
  },
  input: {
    borderWidth: 1.5,
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 14,
  },
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 999,
    borderWidth: 1,
  },
  chipActive: {
    backgroundColor: '#4F46E5',
    borderColor: '#4F46E5',
  },
  chipText: {
    fontSize: 12.5,
    fontWeight: '700',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },

  switchRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
  },
  switchLeft: {
    flex: 1,
    paddingRight: 12,
  },
  switchTitle: {
    fontSize: 14,
    fontWeight: '700',
  },
  switchDesc: {
    fontSize: 12,
    marginTop: 2,
  },

  previewBox: {
    marginTop: 12,
    borderRadius: 14,
    borderWidth: 1,
    padding: 12,
  },
  previewLabel: {
    fontSize: 11,
    fontWeight: '800',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  previewSample: {
    fontWeight: '600',
    lineHeight: 22,
  },

  btnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  saveBtn: {
    flex: 1.3,
    backgroundColor: '#4F46E5',
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
  },
  resetBtn: {
    flex: 1,
    backgroundColor: '#EF4444',
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
  },
  btnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
  statusStrip: {
    marginTop: 12,
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
    backgroundColor: '#ECFDF5',
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
  },
  statusStripError: {
    backgroundColor: '#FEF2F2',
    borderLeftColor: '#EF4444',
  },
  statusStripText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E293B',
  },

  // Modal
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalBox: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 20,
    ...cardShadow,
  },
  modalTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 8,
  },
  modalMessage: {
    fontSize: 14,
    color: '#475569',
    lineHeight: 20,
    marginBottom: 18,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  modalBtn: {
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
  },
  modalBtnCancel: {
    backgroundColor: '#E2E8F0',
  },
  modalBtnDestructive: {
    backgroundColor: '#EF4444',
  },
  modalBtnTextCancel: {
    color: '#334155',
    fontWeight: '700',
  },
  modalBtnTextConfirm: {
    color: '#FFFFFF',
    fontWeight: '700',
  },
});
