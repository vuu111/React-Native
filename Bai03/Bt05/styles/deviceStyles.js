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
    paddingBottom: 34,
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
    fontSize: 21,
    fontWeight: '800',
    color: '#FFFFFF',
    fontFamily: fontHeading,
  },
  appBadge: {
    marginLeft: 9,
    backgroundColor: '#0EA5E9',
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
  livePill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 999,
    backgroundColor: 'rgba(16, 185, 129, 0.18)',
    borderWidth: 1,
    borderColor: '#34D399',
  },
  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#34D399',
    marginRight: 6,
  },
  liveText: {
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

  // StatusMonitorCard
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
    marginBottom: 12,
  },
  cardTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
    fontFamily: fontHeading,
  },
  countTag: {
    backgroundColor: '#EEF2FF',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  countTagText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#4338CA',
  },

  // Network Banner (Green when online, Red when offline)
  netBanner: {
    borderRadius: 16,
    padding: 14,
    borderWidth: 1.5,
    marginBottom: 14,
  },
  netBannerOnline: {
    backgroundColor: '#ECFDF5',
    borderColor: '#10B981',
  },
  netBannerOffline: {
    backgroundColor: '#FEF2F2',
    borderColor: '#EF4444',
  },
  netTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  netPill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  netPillOnline: {
    backgroundColor: '#10B981',
  },
  netPillOffline: {
    backgroundColor: '#EF4444',
  },
  netPillText: {
    color: '#FFFFFF',
    fontSize: 11.5,
    fontWeight: '800',
  },
  netTypeBadge: {
    backgroundColor: 'rgba(15, 23, 42, 0.08)',
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 8,
  },
  netTypeText: {
    fontSize: 11.5,
    fontWeight: '700',
    color: '#0F172A',
  },
  netHeadline: {
    fontSize: 15.5,
    fontWeight: '800',
    marginBottom: 3,
  },
  netTextOnline: {
    color: '#065F46',
  },
  netTextOffline: {
    color: '#991B1B',
  },
  netSub: {
    fontSize: 12.5,
    color: '#334155',
    fontWeight: '500',
  },

  // AppState & Timestamps grid
  stateGrid: {
    flexDirection: 'row',
    gap: 10,
    marginBottom: 10,
  },
  metricBox: {
    flex: 1,
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
  },
  metricLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
    marginBottom: 4,
  },
  metricValue: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  appStateActive: {
    color: '#10B981',
  },
  appStateBg: {
    color: '#D97706',
  },
  timeBox: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderRadius: 14,
    padding: 12,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  timeRowDivider: {
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    marginTop: 4,
    paddingTop: 9,
  },
  timeLabel: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#475569',
  },
  timeValue: {
    fontSize: 13,
    fontWeight: '800',
    color: '#0F172A',
  },

  // EventHistoryCard
  historyCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#6366F1',
    padding: 18,
    ...cardShadow,
  },
  clearText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#0EA5E9',
  },
  eventItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderLeftWidth: 4,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    marginBottom: 9,
  },
  eventLeft: {
    flex: 1,
    paddingRight: 10,
  },
  eventTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 3,
  },
  eventSourceTag: {
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: 6,
  },
  eventSourceText: {
    fontSize: 10,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  eventTime: {
    fontSize: 11,
    fontWeight: '700',
    color: '#64748B',
  },
  eventTitle: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#0F172A',
  },
  eventDetail: {
    fontSize: 12,
    color: '#475569',
    marginTop: 2,
  },
  emptyEvents: {
    fontSize: 13,
    color: '#94A3B8',
    fontStyle: 'italic',
    textAlign: 'center',
    paddingVertical: 14,
  },
  cleanupNote: {
    marginTop: 8,
    fontSize: 11.5,
    color: '#64748B',
    fontStyle: 'italic',
  },
});
