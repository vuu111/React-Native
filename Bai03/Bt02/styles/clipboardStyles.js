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
    fontSize: 22,
    fontWeight: '800',
    color: '#FFFFFF',
    fontFamily: fontHeading,
    letterSpacing: 0.3,
  },
  appBadge: {
    marginLeft: 10,
    backgroundColor: '#6366F1',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    transform: [{ rotate: '-2deg' }],
  },
  appBadgeText: {
    color: '#FFFFFF',
    fontSize: 10.5,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  apiCounterPill: {
    backgroundColor: 'rgba(14, 165, 233, 0.18)',
    borderWidth: 1,
    borderColor: '#38BDF8',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  apiCounterText: {
    color: '#E0F2FE',
    fontSize: 11,
    fontWeight: '700',
  },
  headerSubtitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#E2E8F0',
  },
  headerMeta: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 4,
  },

  // Body
  bodyWrap: {
    paddingHorizontal: 16,
    marginTop: 18,
  },

  // Card base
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
    marginBottom: 10,
  },
  cardTitle: {
    fontSize: 16.5,
    fontWeight: '800',
    color: '#0F172A',
    fontFamily: fontHeading,
  },

  // Character Counter Badge
  charBadge: {
    backgroundColor: '#EEF2FF',
    borderWidth: 1,
    borderColor: '#C7D2FE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  charBadgeEmpty: {
    backgroundColor: '#F8FAFC',
    borderColor: '#CBD5E1',
  },
  charBadgeText: {
    fontSize: 12,
    fontWeight: '800',
    color: '#4338CA',
  },
  charBadgeTextEmpty: {
    color: '#64748B',
  },

  // TextInput
  textInput: {
    minHeight: 118,
    backgroundColor: '#F8FAFC',
    borderWidth: 1.5,
    borderColor: '#CBD5E1',
    borderRadius: 14,
    padding: 14,
    fontSize: 14.5,
    color: '#0F172A',
    lineHeight: 21,
  },
  textInputError: {
    borderColor: '#EF4444',
    backgroundColor: '#FEF2F2',
  },
  inputFooterRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 10,
  },
  inputMetaText: {
    fontSize: 12,
    color: '#64748B',
    fontWeight: '600',
  },
  errorBanner: {
    marginTop: 10,
    backgroundColor: '#FEF2F2',
    borderLeftWidth: 4,
    borderLeftColor: '#EF4444',
    borderRadius: 10,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  errorText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#B91C1C',
  },

  // Controls
  controlsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  actionBtn: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
    paddingHorizontal: 8,
    borderRadius: 14,
    ...buttonShadow,
  },
  copyBtn: {
    backgroundColor: '#0EA5E9',
  },
  pasteBtn: {
    backgroundColor: '#10B981',
  },
  clearBtn: {
    backgroundColor: '#EF4444',
  },
  btnIcon: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: '800',
    marginBottom: 3,
  },
  btnLabel: {
    fontSize: 13.5,
    fontWeight: '800',
    color: '#FFFFFF',
  },

  // Feedback status strip
  statusBanner: {
    marginTop: 14,
    borderRadius: 12,
    paddingVertical: 10,
    paddingHorizontal: 12,
    borderLeftWidth: 4,
  },
  statusInfo: {
    backgroundColor: '#F0F9FF',
    borderLeftColor: '#0EA5E9',
  },
  statusSuccess: {
    backgroundColor: '#ECFDF5',
    borderLeftColor: '#10B981',
  },
  statusWarn: {
    backgroundColor: '#FFFBEB',
    borderLeftColor: '#F59E0B',
  },
  statusError: {
    backgroundColor: '#FEF2F2',
    borderLeftColor: '#EF4444',
  },
  statusText: {
    fontSize: 12.5,
    fontWeight: '700',
    color: '#1E293B',
    lineHeight: 18,
  },

  // Pasted Output Card
  outputCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    borderBottomColor: '#10B981',
    padding: 18,
    ...cardShadow,
  },
  pastedPill: {
    backgroundColor: '#D1FAE5',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  pastedPillText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#065F46',
  },
  pastedBox: {
    backgroundColor: '#ECFDF5',
    borderWidth: 1,
    borderColor: '#A7F3D0',
    borderRadius: 14,
    padding: 14,
  },
  pastedBoxEmpty: {
    backgroundColor: '#F8FAFC',
    borderColor: '#E2E8F0',
    borderStyle: 'dashed',
  },
  pastedText: {
    fontSize: 14.5,
    color: '#0F172A',
    lineHeight: 22,
    fontWeight: '500',
  },
  pastedPlaceholder: {
    fontSize: 13,
    color: '#94A3B8',
    fontStyle: 'italic',
    lineHeight: 20,
  },
  pastedMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#A7F3D0',
  },
  pastedMetaText: {
    fontSize: 11.5,
    color: '#047857',
    fontWeight: '700',
  },
});
