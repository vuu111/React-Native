import { Platform, StyleSheet } from 'react-native';

const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
  },
  android: { elevation: 4 },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 5 },
    shadowOpacity: 0.08,
    shadowRadius: 10,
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
  listContent: {
    paddingBottom: 38,
  },

  // Header
  header: {
    backgroundColor: '#0F172A',
    paddingTop: Platform.OS === 'android' ? 40 : 18,
    paddingBottom: 20,
    paddingHorizontal: 18,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    marginBottom: 14,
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
    marginLeft: 9,
    backgroundColor: '#10B981',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 999,
  },
  appBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  dbPill: {
    backgroundColor: 'rgba(56, 189, 248, 0.2)',
    borderWidth: 1,
    borderColor: '#38BDF8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  dbPillText: {
    color: '#E0F2FE',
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
  summaryRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 14,
  },
  summaryBox: {
    flex: 1,
    backgroundColor: 'rgba(255,255,255,0.08)',
    borderWidth: 1,
    borderColor: 'rgba(148,163,184,0.22)',
    borderRadius: 12,
    paddingVertical: 8,
    paddingHorizontal: 10,
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 17,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  summaryLabel: {
    fontSize: 10.5,
    color: '#CBD5E1',
    marginTop: 2,
    fontWeight: '600',
  },

  sectionWrap: {
    paddingHorizontal: 16,
  },

  // Tabs (Sinh viên / Lớp học)
  tabRow: {
    flexDirection: 'row',
    backgroundColor: '#E2E8F0',
    padding: 4,
    borderRadius: 14,
    marginBottom: 14,
  },
  tabBtn: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  tabBtnActive: {
    backgroundColor: '#0F172A',
    ...cardShadow,
  },
  tabBtnText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#475569',
  },
  tabBtnTextActive: {
    color: '#FFFFFF',
  },

  // Cards
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#2563EB',
    padding: 15,
    marginBottom: 14,
    ...cardShadow,
  },
  cardClassAccent: {
    borderBottomColor: '#10B981',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
    fontFamily: fontHeading,
  },
  countPill: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countPillGreen: {
    backgroundColor: '#D1FAE5',
  },
  countPillText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#1D4ED8',
  },
  countPillTextGreen: {
    color: '#047857',
  },

  // Status banner
  statusBanner: {
    marginBottom: 12,
    backgroundColor: '#ECFDF5',
    borderLeftWidth: 4,
    borderLeftColor: '#10B981',
    borderRadius: 10,
    paddingVertical: 9,
    paddingHorizontal: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusError: {
    backgroundColor: '#FEF2F2',
    borderLeftColor: '#EF4444',
  },
  statusText: {
    flex: 1,
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E293B',
  },
  statusDismiss: {
    marginLeft: 10,
    fontSize: 13,
    fontWeight: '800',
    color: '#64748B',
  },

  // Class Stats list inside ClassStatsCard
  classStatItem: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  classStatItemActive: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  classStatLeft: {
    flex: 1,
    paddingRight: 8,
  },
  classStatName: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  classStatMeta: {
    fontSize: 11.5,
    color: '#475569',
    marginTop: 2,
    fontWeight: '600',
  },
  classStatActions: {
    flexDirection: 'row',
    gap: 6,
  },

  // Inputs & Buttons
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 11,
    paddingHorizontal: 11,
    paddingVertical: 9,
    fontSize: 13.5,
    color: '#0F172A',
    marginBottom: 9,
  },
  inputLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
    marginBottom: 6,
  },
  rowInputs: {
    flexDirection: 'row',
    gap: 8,
  },
  formBtnRow: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 4,
  },
  primaryBtn: {
    flex: 2,
    backgroundColor: '#2563EB',
    paddingVertical: 11,
    borderRadius: 11,
    alignItems: 'center',
  },
  greenBtn: {
    flex: 2,
    backgroundColor: '#10B981',
    paddingVertical: 11,
    borderRadius: 11,
    alignItems: 'center',
  },
  amberBtn: {
    flex: 1,
    backgroundColor: '#F59E0B',
    paddingVertical: 11,
    borderRadius: 11,
    alignItems: 'center',
  },
  cancelBtn: {
    flex: 1,
    backgroundColor: '#E2E8F0',
    paddingVertical: 11,
    borderRadius: 11,
    alignItems: 'center',
  },
  btnLabelWhite: {
    color: '#FFFFFF',
    fontSize: 12.5,
    fontWeight: '800',
  },
  btnLabelDark: {
    color: '#334155',
    fontSize: 12.5,
    fontWeight: '700',
  },

  // Chips
  chipRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 10,
  },
  chip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 999,
    backgroundColor: '#F1F5F9',
    borderWidth: 1,
    borderColor: '#CBD5E1',
  },
  chipActive: {
    backgroundColor: '#0F172A',
    borderColor: '#0F172A',
  },
  chipText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#475569',
  },
  chipTextActive: {
    color: '#FFFFFF',
  },

  // Toolbar (Search, filter, sort)
  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 10,
    fontSize: 13.5,
    color: '#0F172A',
    marginBottom: 10,
  },
  sortRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 7,
    marginBottom: 12,
  },
  sortLabel: {
    fontSize: 12,
    fontWeight: '700',
    color: '#475569',
    marginRight: 2,
  },
  sortBtn: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 9,
  },
  sortBtnActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  sortBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#334155',
  },
  sortBtnTextActive: {
    color: '#FFFFFF',
  },
  resultMetaText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 8,
  },

  // Student Card
  studentCard: {
    marginHorizontal: 16,
    marginBottom: 11,
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderLeftWidth: 4.5,
    borderLeftColor: '#2563EB',
    padding: 14,
    ...cardShadow,
  },
  studentTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 7,
  },
  badgeGroup: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flexWrap: 'wrap',
    flex: 1,
  },
  codeBadge: {
    backgroundColor: '#0F172A',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  codeBadgeText: {
    color: '#FFFFFF',
    fontSize: 10.5,
    fontWeight: '800',
  },
  classPill: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
  },
  classPillText: {
    fontSize: 10.5,
    fontWeight: '800',
    color: '#4338CA',
  },
  scoreBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
    alignItems: 'center',
  },
  scoreBadgeText: {
    fontSize: 12.5,
    fontWeight: '800',
  },
  studentName: {
    fontSize: 15.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  studentInfo: {
    fontSize: 12.5,
    color: '#475569',
    marginBottom: 2,
  },
  studentFooter: {
    marginTop: 9,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rankText: {
    fontSize: 11.5,
    fontWeight: '800',
  },
  actionRow: {
    flexDirection: 'row',
    gap: 7,
  },
  miniEditBtn: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
  },
  miniDelBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 8,
  },
  miniBtnText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  emptyText: {
    textAlign: 'center',
    color: '#64748B',
    fontStyle: 'italic',
    paddingVertical: 24,
    paddingHorizontal: 24,
    fontSize: 13,
  },

  // Modal confirm (Web)
  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(15, 23, 42, 0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 24,
  },
  modalCard: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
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
    fontSize: 13.5,
    lineHeight: 20,
    color: '#475569',
    marginBottom: 18,
  },
  modalActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },
  modalCancelBtn: {
    backgroundColor: '#E2E8F0',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
  modalConfirmBtn: {
    backgroundColor: '#EF4444',
    paddingHorizontal: 16,
    paddingVertical: 9,
    borderRadius: 10,
  },
});
