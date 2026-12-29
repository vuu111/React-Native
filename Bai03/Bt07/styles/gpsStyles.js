import { Platform, StyleSheet } from 'react-native';

const cardShadow = Platform.select({
  ios: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
  },
  android: { elevation: 5 },
  default: {
    shadowColor: '#0F172A',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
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

  // Header
  header: {
    backgroundColor: '#0F172A',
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
    fontFamily: fontHeading,
  },
  appBadge: {
    marginLeft: 9,
    backgroundColor: '#10B981',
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
  trackingPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  trackingActive: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: '#34D399',
  },
  trackingIdle: {
    backgroundColor: 'rgba(148, 163, 184, 0.2)',
    borderColor: '#94A3B8',
  },
  trackingPaused: {
    backgroundColor: 'rgba(245, 158, 11, 0.2)',
    borderColor: '#FBBF24',
  },
  trackingDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
  trackingText: {
    color: '#F8FAFC',
    fontSize: 11,
    fontWeight: '700',
  },
  headerSub: {
    fontSize: 14.5,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  headerMetaRow: {
    marginTop: 3,
  },
  headerMeta: {
    fontSize: 11,
    color: '#94A3B8',
  },

  bodyWrap: {
    paddingHorizontal: 16,
    marginTop: 16,
  },

  // Card
  card: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 24,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#10B981',
    padding: 16,
    marginBottom: 16,
    ...cardShadow,
  },
  cardHeaderRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
    fontFamily: fontHeading,
  },
  permBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  permGranted: {
    backgroundColor: '#D1FAE5',
  },
  permDenied: {
    backgroundColor: '#FEE2E2',
  },
  permText: {
    fontSize: 11,
    fontWeight: '800',
    color: '#0F172A',
  },

  // Permission Denied Box
  deniedBox: {
    backgroundColor: '#FEF2F2',
    borderWidth: 1.5,
    borderColor: '#EF4444',
    borderRadius: 14,
    padding: 14,
    marginBottom: 14,
  },
  deniedTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#991B1B',
    marginBottom: 4,
  },
  deniedDesc: {
    fontSize: 12.5,
    color: '#7F1D1D',
    lineHeight: 18,
    marginBottom: 10,
  },
  deniedActions: {
    flexDirection: 'row',
    gap: 8,
  },
  retryPermBtn: {
    flex: 1,
    backgroundColor: '#EF4444',
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  settingsBtn: {
    flex: 1,
    backgroundColor: '#1E293B',
    paddingVertical: 9,
    borderRadius: 10,
    alignItems: 'center',
  },
  deniedBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '800',
  },

  // Metrics Grid
  metricsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 14,
  },
  metricBox: {
    width: '48%',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 11,
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 3,
  },
  metricValue: {
    fontSize: 15,
    fontWeight: '800',
    color: '#0F172A',
  },
  metricHighlight: {
    color: '#059669',
  },

  // Action Buttons
  btnRow: {
    flexDirection: 'row',
    gap: 10,
  },
  startBtn: {
    flex: 1.4,
    backgroundColor: '#10B981',
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
  },
  stopBtn: {
    flex: 1.4,
    backgroundColor: '#EF4444',
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
  },
  shareBtn: {
    flex: 1,
    backgroundColor: '#0EA5E9',
    paddingVertical: 13,
    borderRadius: 13,
    alignItems: 'center',
  },
  actionBtnText: {
    color: '#FFFFFF',
    fontSize: 13.5,
    fontWeight: '800',
  },
  statusStrip: {
    marginTop: 12,
    backgroundColor: '#F0F9FF',
    borderLeftWidth: 4,
    borderLeftColor: '#0EA5E9',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 11,
  },
  statusErrorStrip: {
    backgroundColor: '#FEF2F2',
    borderLeftColor: '#EF4444',
  },
  statusStripText: {
    fontSize: 12,
    fontWeight: '700',
    color: '#1E293B',
  },
  statusErrorText: {
    color: '#991B1B',
  },

  // History List
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#0EA5E9',
    padding: 16,
    ...cardShadow,
  },
  clearLink: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#EF4444',
  },
  summaryStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 12,
    paddingVertical: 10,
    marginBottom: 12,
  },
  summaryCell: {
    flex: 1,
    alignItems: 'center',
  },
  summaryDivider: {
    width: 1,
    height: 28,
    backgroundColor: '#E2E8F0',
  },
  summaryVal: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  summaryLbl: {
    fontSize: 10.5,
    fontWeight: '600',
    color: '#64748B',
    marginTop: 2,
  },
  tripItem: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderLeftWidth: 4.5,
    borderLeftColor: '#10B981',
    borderRadius: 13,
    padding: 12,
    marginBottom: 10,
  },
  tripTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 5,
  },
  tripTitle: {
    fontSize: 14,
    fontWeight: '800',
    color: '#0F172A',
  },
  tripDistBadge: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
  },
  tripDistText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#065F46',
  },
  tripMeta: {
    fontSize: 12,
    color: '#475569',
    marginBottom: 8,
    lineHeight: 17,
  },
  tripActionsRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  tripCopyBtn: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tripCopyText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0369A1',
  },
  tripMapBtn: {
    backgroundColor: '#DCFCE7',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tripMapText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#166534',
  },
  tripDeleteBtn: {
    backgroundColor: '#FEE2E2',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 8,
  },
  tripDeleteText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#B91C1C',
  },
  emptyHistory: {
    textAlign: 'center',
    color: '#94A3B8',
    fontStyle: 'italic',
    paddingVertical: 16,
    fontSize: 13,
  },
});
