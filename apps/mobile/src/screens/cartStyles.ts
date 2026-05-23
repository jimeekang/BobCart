import { StyleSheet } from 'react-native';
import { colors, spacing } from '../styles/tokens';

export const styles = StyleSheet.create({
  checkbox: {
    borderColor: colors.border,
    borderRadius: 7,
    borderWidth: 1,
    height: 14,
    width: 14,
  },
  container: {
    flex: 1,
    paddingHorizontal: spacing.screenX,
    paddingTop: spacing.md,
  },
  dealPrice: {
    color: colors.brown,
    fontSize: 24,
    fontWeight: '800',
    marginTop: spacing.lg,
  },
  detailRow: {
    color: colors.text,
    fontSize: 14,
    fontWeight: '700',
    marginTop: spacing.md,
  },
  groupHeader: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  groupTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  itemCopy: { flex: 1 },
  itemName: { color: colors.text, fontSize: 14 },
  itemRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.md,
    marginTop: spacing.md,
  },
  pricePill: {
    alignSelf: 'center',
    backgroundColor: '#F2ECE7',
    borderRadius: 16,
    marginTop: spacing.lg,
    padding: spacing.md,
  },
  saveText: { color: colors.orangeDark, fontWeight: '800' },
  scroll: { gap: spacing.lg, paddingBottom: 140 },
  section: { gap: spacing.md },
  sourceCard: {
    backgroundColor: colors.surfaceWarm,
    borderRadius: 18,
    gap: spacing.md,
    marginTop: spacing.lg,
    padding: spacing.lg,
  },
  total: {
    alignItems: 'center',
    backgroundColor: colors.brown,
    borderRadius: 18,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  totalLabel: { color: colors.surface, fontSize: 13 },
  totalPrice: { color: colors.surface, fontSize: 20, fontWeight: '800' },
  was: { color: colors.textMuted, fontSize: 12 },
});
