import { StyleSheet } from 'react-native';
import { colors, spacing } from '../styles/tokens';

export const styles = StyleSheet.create({
  bodyDark: { color: colors.text, fontSize: 14, lineHeight: 20 },
  checkRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  chipRow: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  container: {
    flex: 1,
    paddingHorizontal: spacing.screenX,
    paddingTop: spacing.md,
  },
  heroPrice: { color: colors.brown, fontSize: 22, fontWeight: '800' },
  heroRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  link: { color: colors.orange, fontSize: 13, fontWeight: '800' },
  price: { color: colors.brown, fontSize: 15, fontWeight: '800' },
  savedCopy: { flex: 1 },
  savedRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  scroll: { gap: spacing.lg, paddingBottom: 140 },
  section: { gap: spacing.md, paddingTop: spacing.xl },
  shareCard: {
    backgroundColor: colors.brown,
    borderRadius: 24,
    gap: spacing.md,
    padding: spacing.xl,
  },
  shareMeals: { color: colors.surface, fontSize: 14, lineHeight: 24 },
  sharePrice: { color: colors.successGold, fontSize: 40, fontWeight: '800' },
  shareSmall: { color: colors.surface, fontSize: 12, fontWeight: '800' },
  shareTitle: { color: colors.surface, fontSize: 22, fontWeight: '800' },
  stars: {
    flexDirection: 'row',
    gap: spacing.sm,
    justifyContent: 'center',
    paddingVertical: spacing.xl,
  },
  title: { color: colors.text, fontSize: 15, fontWeight: '800' },
});
