import { StyleSheet } from 'react-native';
import { colors, spacing } from '../styles/tokens';

export const styles = StyleSheet.create({
  chips: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginTop: spacing.xxl,
  },
  container: {
    flex: 1,
    gap: spacing.lg,
    paddingHorizontal: spacing.screenX,
    paddingVertical: spacing.md,
  },
  counter: {
    color: colors.textMuted,
    fontSize: 12,
    position: 'absolute',
    right: spacing.screenX,
    top: 62,
  },
  locationIcon: { alignSelf: 'center', marginVertical: spacing.xl },
  options: { gap: spacing.md, marginTop: spacing.xxl },
  progressFill: { backgroundColor: colors.orange, borderRadius: 3, height: 5 },
  progressTrack: { backgroundColor: colors.border, borderRadius: 3, height: 5 },
  scroll: { gap: spacing.md, paddingBottom: spacing.xl },
  summary: {
    borderColor: colors.border,
    borderRadius: 22,
    borderWidth: 1,
    gap: spacing.lg,
    marginTop: spacing.xl,
    padding: spacing.xl,
  },
  summaryLabel: { color: colors.textMuted, flex: 1, fontSize: 12 },
  summaryRow: { flexDirection: 'row', gap: spacing.lg },
  summaryValue: {
    color: colors.text,
    flex: 2,
    fontSize: 14,
    fontWeight: '800',
  },
});
