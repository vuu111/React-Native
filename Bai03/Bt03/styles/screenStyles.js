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
  listContent: {
    paddingBottom: 32,
  },

  // Header & ScreenInfoBanner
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
    flexWrap: 'wrap',
    gap: 8,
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
    backgroundColor: '#0EA5E9',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
    transform: [{ rotate: '-2deg' }],
  },
  appBadgeText: {
    color: '#FFFFFF',
    fontSize: 10.5,
    fontWeight: '800',
  },
  orientationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: 999,
    borderWidth: 1,
  },
  orientationPortrait: {
    backgroundColor: 'rgba(99, 102, 241, 0.2)',
    borderColor: '#818CF8',
  },
  orientationLandscape: {
    backgroundColor: 'rgba(16, 185, 129, 0.2)',
    borderColor: '#34D399',
  },
  orientationDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    marginRight: 6,
  },
  orientationText: {
    color: '#F8FAFC',
    fontSize: 11.5,
    fontWeight: '700',
  },
  headerSub: {
    fontSize: 14,
    fontWeight: '600',
    color: '#E2E8F0',
    marginBottom: 12,
  },

  // Metrics Grid inside Banner
  metricsRow: {
    flexDirection: 'row',
    gap: 10,
  },
  metricBox: {
    flex: 1,
    backgroundColor: 'rgba(255, 255, 255, 0.08)',
    borderWidth: 1,
    borderColor: 'rgba(148, 163, 184, 0.25)',
    borderRadius: 14,
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  metricLabel: {
    fontSize: 11,
    color: '#94A3B8',
    fontWeight: '600',
    marginBottom: 3,
  },
  metricValue: {
    fontSize: 16,
    fontWeight: '800',
    color: '#FFFFFF',
  },
  metricAccent: {
    color: '#38BDF8',
  },

  // Section header
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '800',
    color: '#0F172A',
    fontFamily: fontHeading,
  },
  layoutTag: {
    backgroundColor: '#E0F2FE',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 999,
  },
  layoutTagText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: '#0369A1',
  },

  // Grid wrappers
  rowWrapper: {
    paddingHorizontal: 16,
    gap: 12,
  },
  singleColWrap: {
    paddingHorizontal: 16,
  },

  // ProductCard (Grid mode: 2 or 3 columns)
  productCard: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 18,
    borderTopRightRadius: 18,
    borderBottomLeftRadius: 14,
    borderBottomRightRadius: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
    borderBottomWidth: 3.5,
    marginBottom: 14,
    overflow: 'hidden',
    ...cardShadow,
  },
  // ProductCard (Single column narrow mode: horizontal layout)
  productCardSingle: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  imageWrapGrid: {
    position: 'relative',
    width: '100%',
    height: 126,
    backgroundColor: '#E2E8F0',
  },
  imageWrapSingle: {
    position: 'relative',
    width: 122,
    minHeight: 132,
    backgroundColor: '#E2E8F0',
  },
  productImage: {
    width: '100%',
    height: '100%',
  },
  promoBadge: {
    position: 'absolute',
    top: 8,
    left: 8,
    backgroundColor: '#F59E0B',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 6,
    transform: [{ rotate: '-3deg' }],
  },
  promoBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },
  ratingBadge: {
    position: 'absolute',
    bottom: 8,
    right: 8,
    backgroundColor: 'rgba(15, 23, 42, 0.82)',
    paddingHorizontal: 7,
    paddingVertical: 3,
    borderRadius: 999,
  },
  ratingText: {
    color: '#FBBF24',
    fontSize: 10.5,
    fontWeight: '700',
  },
  cardBody: {
    flex: 1,
    padding: 12,
    justifyContent: 'space-between',
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#F1F5F9',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 6,
    marginBottom: 6,
  },
  categoryText: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#475569',
  },
  productName: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0F172A',
    marginBottom: 4,
  },
  productDesc: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 17,
    marginBottom: 8,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 4,
  },
  productPrice: {
    fontSize: 14.5,
    fontWeight: '800',
    color: '#0EA5E9',
  },
  colModeHint: {
    fontSize: 10.5,
    fontWeight: '700',
    color: '#94A3B8',
  },
});
