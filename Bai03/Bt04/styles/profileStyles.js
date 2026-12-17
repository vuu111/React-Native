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
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.14,
    shadowRadius: 6,
  },
  android: {
    elevation: 3,
  },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 3 },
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
    paddingBottom: 36,
  },
  loadingWrap: {
    padding: 32,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loadingText: {
    marginTop: 10,
    fontSize: 13.5,
    color: '#475569',
    fontWeight: '600',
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
    fontFamily: fontHeading,
  },
  appBadge: {
    marginLeft: 10,
    backgroundColor: '#10B981',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    transform: [{ rotate: '-2deg' }],
  },
  appBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  storagePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  storageSaved: {
    backgroundColor: 'rgba(16, 185, 129, 0.18)',
    borderColor: '#34D399',
  },
  storageEmpty: {
    backgroundColor: 'rgba(148, 163, 184, 0.18)',
    borderColor: '#94A3B8',
  },
  storageDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
  storageText: {
    fontSize: 11,
    fontWeight: '700',
    color: '#F8FAFC',
  },
  headerSub: {
    fontSize: 15,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  headerMeta: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },

  bodyWrap: {
    paddingHorizontal: 16,
    marginTop: 18,
  },

  // Form Card
  card: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#6366F1',
    padding: 18,
    marginBottom: 16,
    ...cardShadow,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 14,
  },
  cardTitle: {
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    fontFamily: fontHeading,
  },
  modePill: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  modePillText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#4338CA',
  },

  fieldGroup: {
    marginBottom: 13,
  },
  fieldLabelRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  fieldLabel: {
    fontSize: 13,
    fontWeight: '700',
    color: '#334155',
  },
  requiredMark: {
    color: '#EF4444',
    fontWeight: '800',
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 10,
    fontSize: 14,
    color: '#0F172A',
  },
  inputMultiline: {
    minHeight: 74,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  fieldErrorText: {
    marginTop: 4,
    fontSize: 11.5,
    fontWeight: '700',
    color: '#DC2626',
  },

  formActionsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 6,
  },
  primaryBtn: {
    flex: 2,
    backgroundColor: '#4F46E5',
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
    ...buttonShadow,
  },
  updateBtn: {
    backgroundColor: '#0EA5E9',
  },
  primaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '800',
  },
  secondaryBtn: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtnText: {
    color: '#334155',
    fontSize: 13,
    fontWeight: '700',
  },

  // Feedback Banner
  feedbackBanner: {
    marginTop: 12,
    borderRadius: 12,
    paddingVertical: 9,
    paddingHorizontal: 12,
    borderLeftWidth: 4,
  },
  feedbackSuccess: {
    backgroundColor: '#ECFDF5',
    borderLeftColor: '#10B981',
  },
  feedbackError: {
    backgroundColor: '#FEF2F2',
    borderLeftColor: '#EF4444',
  },
  feedbackInfo: {
    backgroundColor: '#F0F9FF',
    borderLeftColor: '#0EA5E9',
  },
  feedbackText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E293B',
  },

  // Saved Profile Summary Card
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#10B981',
    padding: 18,
    ...cardShadow,
  },
  avatarBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 16,
    padding: 12,
    marginBottom: 14,
  },
  avatarCircle: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#4F46E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  avatarText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: '800',
  },
  profileName: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
  },
  profileSub: {
    fontSize: 12.5,
    color: '#475569',
    fontWeight: '600',
    marginTop: 2,
  },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F1F5F9',
  },
  infoKey: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#64748B',
    width: 96,
  },
  infoVal: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: '#0F172A',
    textAlign: 'right',
  },
  profileBtnRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },
  editLoadedBtn: {
    flex: 1,
    backgroundColor: '#E0F2FE',
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
  },
  editLoadedText: {
    color: '#0369A1',
    fontSize: 13,
    fontWeight: '800',
  },
  deleteProfileBtn: {
    flex: 1,
    backgroundColor: '#EF4444',
    paddingVertical: 11,
    borderRadius: 12,
    alignItems: 'center',
    ...buttonShadow,
  },
  deleteProfileText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: '800',
  },
  emptyProfileBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
    borderRadius: 14,
    padding: 16,
    alignItems: 'center',
  },
  emptyProfileText: {
    fontSize: 13,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 19,
  },
  updatedStamp: {
    marginTop: 10,
    fontSize: 11.5,
    color: '#059669',
    fontWeight: '700',
    textAlign: 'right',
  },

  // Web Confirm Modal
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
