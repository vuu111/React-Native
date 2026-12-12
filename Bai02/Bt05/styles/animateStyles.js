import { Platform, StyleSheet } from 'react-native';

const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
  },
  android: { elevation: 5 },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
  },
});

const displayFont = Platform.select({
  ios: 'Avenir Next',
  android: 'sans-serif-medium',
  default: 'Segoe UI',
});

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#F0FDF4',
  },
  scrollContent: {
    paddingBottom: 32,
  },

  // --- HEADER ---
  header: {
    backgroundColor: '#064E3B',
    paddingHorizontal: 18,
    paddingTop: 18,
    paddingBottom: 22,
    borderBottomLeftRadius: 26,
    borderBottomRightRadius: 26,
    ...cardShadow,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  headerTitle: {
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
    fontFamily: displayFont,
  },
  appBadge: {
    backgroundColor: '#F59E0B',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    transform: [{ rotate: '-2deg' }],
  },
  appBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#064E3B',
  },
  headerSub: {
    fontSize: 12,
    color: '#A7F3D0',
    marginTop: 5,
  },
  streakPill: {
    backgroundColor: 'rgba(255, 255, 255, 0.15)',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(167, 243, 208, 0.35)',
  },
  streakPillText: {
    color: '#ECFDF5',
    fontSize: 11,
    fontWeight: '800',
  },

  // --- CHỌN MỤC TIÊU ---
  goalSelectorWrap: {
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  sectionHeading: {
    fontSize: 14,
    fontWeight: '800',
    color: '#064E3B',
    marginBottom: 10,
    fontFamily: displayFont,
  },
  goalChip: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 13,
    paddingVertical: 9,
    marginRight: 10,
    borderWidth: 1.5,
    borderColor: '#D1FAE5',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  goalChipActive: {
    backgroundColor: '#059669',
    borderColor: '#059669',
    transform: [{ scale: 1.03 }],
  },
  goalChipIcon: {
    fontSize: 14,
  },
  goalChipText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#065F46',
  },
  goalChipTextActive: {
    color: '#FFFFFF',
  },

  // --- PROGRESS CARD ---
  mainSection: {
    paddingHorizontal: 16,
    marginTop: 16,
  },
  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    borderWidth: 1.5,
    borderColor: '#D1FAE5',
    borderBottomWidth: 4,
    borderBottomColor: '#10B981',
    ...cardShadow,
  },
  progressCardCompleted: {
    borderColor: '#10B981',
    backgroundColor: '#ECFDF5',
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  categoryPill: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 8,
  },
  categoryText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#065F46',
  },
  statusBadge: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  statusBadgeDone: {
    backgroundColor: '#10B981',
  },
  statusBadgeText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#92400E',
  },
  statusBadgeTextDone: {
    color: '#FFFFFF',
  },
  goalTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 12,
  },
  goalIconBox: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: '#ECFDF5',
    borderWidth: 1.5,
    borderColor: '#A7F3D0',
    alignItems: 'center',
    justifyContent: 'center',
  },
  goalIconText: {
    fontSize: 22,
  },
  goalTitle: {
    flex: 1,
    fontSize: 17,
    fontWeight: '800',
    color: '#0F172A',
    fontFamily: displayFont,
  },
  goalDesc: {
    fontSize: 12.5,
    color: '#475569',
    lineHeight: 19,
    marginTop: 10,
  },
  percentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginTop: 16,
    marginBottom: 8,
  },
  percentBig: {
    fontSize: 28,
    fontWeight: '800',
    color: '#059669',
    fontFamily: displayFont,
  },
  stepCounter: {
    fontSize: 12,
    fontWeight: '700',
    color: '#334155',
  },
  trackBar: {
    width: '100%',
    height: 14,
    backgroundColor: '#E2E8F0',
    borderRadius: 999,
    overflow: 'hidden',
  },
  fillBar: {
    height: '100%',
    backgroundColor: '#10B981',
    borderRadius: 999,
  },
  stepDotsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    gap: 6,
  },
  stepDot: {
    flex: 1,
    height: 6,
    borderRadius: 999,
    backgroundColor: '#E2E8F0',
  },
  stepDotActive: {
    backgroundColor: '#059669',
  },

  // --- ACTION BUTTON ---
  actionWrap: {
    marginTop: 16,
    gap: 10,
  },
  actionBtn: {
    backgroundColor: '#059669',
    borderRadius: 16,
    paddingVertical: 15,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 3.5,
    borderBottomColor: '#064E3B',
    ...cardShadow,
  },
  actionBtnDone: {
    backgroundColor: '#0EA5E9',
    borderBottomColor: '#0369A1',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  secondaryResetBtn: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingVertical: 11,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: '#A7F3D0',
  },
  secondaryResetText: {
    color: '#065F46',
    fontSize: 13,
    fontWeight: '700',
  },

  // --- ANIMATED MESSAGE ---
  messageBox: {
    marginTop: 16,
    backgroundColor: '#064E3B',
    borderRadius: 18,
    padding: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#F59E0B',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    ...cardShadow,
  },
  messageBoxDone: {
    backgroundColor: '#047857',
    borderLeftColor: '#FDE047',
  },
  messageBadge: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: '#F59E0B',
    alignItems: 'center',
    justifyContent: 'center',
    transform: [{ rotate: '-6deg' }],
  },
  messageBadgeText: {
    fontSize: 20,
  },
  messageContent: {
    flex: 1,
  },
  messageTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  messageBody: {
    fontSize: 12,
    color: '#D1FAE5',
    lineHeight: 18,
    marginTop: 3,
  },
});

export default styles;
