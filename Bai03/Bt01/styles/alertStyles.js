import { Platform, StyleSheet } from 'react-native';

const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  android: {
    elevation: 5,
  },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
});

const buttonShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
  },
  android: {
    elevation: 3,
  },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
  },
});

const fontHeading = Platform.select({
  ios: 'System',
  android: 'sans-serif-medium',
  default: 'System',
});

export default StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  scrollContent: {
    paddingBottom: 32,
  },

  // Header
  header: {
    backgroundColor: '#0F172A',
    paddingTop: Platform.OS === 'android' ? 42 : 20,
    paddingBottom: 24,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    ...cardShadow,
  },
  headerTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  appTitle: {
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    fontFamily: fontHeading,
    letterSpacing: 0.3,
  },
  appBadge: {
    marginLeft: 10,
    backgroundColor: '#0EA5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    transform: [{ rotate: '-2deg' }],
  },
  appBadgeText: {
    color: '#FFFFFF',
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.5,
  },
  sessionPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  sessionPillActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.16)',
    borderColor: '#10B981',
  },
  sessionPillEnded: {
    backgroundColor: 'rgba(244, 63, 94, 0.18)',
    borderColor: '#F43F5E',
  },
  sessionDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
  sessionText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  headerSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#E2E8F0',
    marginTop: 2,
  },
  headerMeta: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },

  // Main container
  bodyWrap: {
    paddingHorizontal: 16,
    marginTop: 18,
  },

  // ActionCard
  card: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#0EA5E9',
    padding: 18,
    marginBottom: 16,
    ...cardShadow,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    fontFamily: fontHeading,
  },
  apiTag: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  apiTagText: {
    color: '#0369A1',
    fontSize: 11,
    fontWeight: '700',
  },
  cardDesc: {
    fontSize: 13,
    color: '#64748B',
    lineHeight: 19,
    marginBottom: 16,
  },

  // Buttons
  buttonStack: {
    gap: 12,
  },
  actionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 14,
    paddingHorizontal: 16,
    borderRadius: 14,
    ...buttonShadow,
  },
  saveBtn: {
    backgroundColor: '#10B981',
  },
  deleteBtn: {
    backgroundColor: '#EF4444',
  },
  exitBtn: {
    backgroundColor: '#1E293B',
  },
  btnLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  btnIconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 255, 255, 0.2)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  btnIconText: {
    fontSize: 18,
    color: '#FFFFFF',
    fontWeight: '700',
  },
  btnLabel: {
    fontSize: 15,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  btnHint: {
    fontSize: 12,
    color: 'rgba(255, 255, 255, 0.85)',
    marginTop: 2,
  },
  btnArrow: {
    fontSize: 18,
    fontWeight: '700',
    color: 'rgba(255, 255, 255, 0.9)',
    marginLeft: 8,
  },

  // ResultBox
  resultCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    padding: 18,
    marginBottom: 16,
    ...cardShadow,
  },
  resultHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  resultBanner: {
    borderRadius: 14,
    padding: 14,
    borderLeftWidth: 5,
  },
  bannerIdle: {
    backgroundColor: '#F8FAFC',
    borderLeftColor: '#94A3B8',
  },
  bannerSuccess: {
    backgroundColor: '#ECFDF5',
    borderLeftColor: '#10B981',
  },
  bannerDanger: {
    backgroundColor: '#FEF2F2',
    borderLeftColor: '#EF4444',
  },
  bannerCancel: {
    backgroundColor: '#FFFBEB',
    borderLeftColor: '#F59E0B',
  },
  bannerExit: {
    backgroundColor: '#EEF2FF',
    borderLeftColor: '#6366F1',
  },
  resultTopLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  choicePill: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  choicePillText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  timeText: {
    fontSize: 11,
    color: '#64748B',
    fontWeight: '600',
  },
  resultTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  resultMessage: {
    fontSize: 13.5,
    color: '#334155',
    lineHeight: 20,
  },
  restartBtn: {
    marginTop: 12,
    alignSelf: 'flex-start',
    backgroundColor: '#4F46E5',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 10,
  },
  restartBtnText: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '700',
  },

  // History list inside ResultBox
  historySection: {
    marginTop: 16,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
  },
  historyHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  historyTitle: {
    fontSize: 13.5,
    fontWeight: '700',
    color: '#475569',
  },
  clearHistoryText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#0EA5E9',
  },
  historyItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  historyLeft: {
    flex: 1,
    paddingRight: 8,
  },
  historyAction: {
    fontSize: 13,
    fontWeight: '700',
    color: '#0F172A',
  },
  historyChoice: {
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
  },
  historyBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  historyBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  emptyHistory: {
    fontSize: 12.5,
    color: '#94A3B8',
    fontStyle: 'italic',
  },

  // Web Fallback Modal (giả lập Alert.alert trên Web)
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
    borderWidth: 1,
    borderColor: '#E2E8F0',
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
    minWidth: 92,
    alignItems: 'center',
  },
  modalBtnCancel: {
    backgroundColor: '#E2E8F0',
  },
  modalBtnConfirm: {
    backgroundColor: '#0EA5E9',
  },
  modalBtnDestructive: {
    backgroundColor: '#EF4444',
  },
  modalBtnTextCancel: {
    color: '#334155',
    fontWeight: '700',
    fontSize: 13.5,
  },
  modalBtnTextConfirm: {
    color: '#FFFFFF',
    fontWeight: '700',
    fontSize: 13.5,
  },
});
