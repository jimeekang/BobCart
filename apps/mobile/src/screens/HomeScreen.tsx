import { Search, SlidersHorizontal } from 'lucide-react-native';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { Button, Card, Chip, textStyles } from '../components/primitives';
import { FoodBowl } from '../components/recipe-art';
import { demoPlan, formatAud } from '../data/demo';
import { colors, spacing } from '../styles/tokens';

type Props = {
  onGenerate: () => void;
  onOpenPlan: () => void;
};

export function HomeScreen({ onGenerate, onOpenPlan }: Props) {
  return (
    <ScrollView
      contentContainerStyle={styles.scroll}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.brandRow}>
        <View style={styles.brandMark}>
          <Text style={styles.brandLetter}>B</Text>
        </View>
        <View>
          <Text style={styles.brand}>BabCart</Text>
          <Text style={textStyles.label}>Sydney 2000</Text>
        </View>
      </View>
      <Text style={styles.headline}>
        What are we <Text style={styles.orange}>cooking</Text> this week?
      </Text>
      <View style={styles.search}>
        <Search size={18} color={colors.textMuted} />
        <Text style={styles.searchText}>Search meals, ingredients, stores</Text>
        <SlidersHorizontal size={18} color={colors.orange} />
      </View>
      <View style={styles.chips}>
        <Chip label="A$50 budget" selected />
        <Chip label="5 dinners" />
        <Chip label="2 people" />
      </View>
      <View style={styles.generate}>
        <View>
          <Text style={styles.generateTitle}>Build a weekly plan</Text>
          <Text style={styles.generateBody}>
            Matched with local specials and smart swaps.
          </Text>
        </View>
        <Button onPress={onGenerate}>Generate</Button>
      </View>
      <View style={styles.sectionRow}>
        <Text style={textStyles.h2}>Recently planned</Text>
        <Pressable onPress={onOpenPlan}>
          <Text style={styles.link}>View all</Text>
        </Pressable>
      </View>
      <Card>
        <Pressable style={styles.recent} onPress={onOpenPlan}>
          <FoodBowl size={64} />
          <View style={styles.recentCopy}>
            <Text style={styles.cardTitle}>Kimchi rice bowls</Text>
            <Text style={textStyles.label}>
              5 meals · {formatAud(demoPlan.pricePerServeCents)} / serve
            </Text>
            <Chip label="20 min avg" selected />
          </View>
          <Text style={styles.price}>
            {formatAud(demoPlan.estimatedTotalCents)}
          </Text>
        </Pressable>
      </Card>
      <Text style={textStyles.h2}>This week's deals</Text>
      <View style={styles.dealRow}>
        {['Coles · 1/2 price', 'ALDI · Special', 'Asian · Save $3'].map(
          (deal) => (
            <Card key={deal} warm>
              <Text style={styles.dealText}>{deal}</Text>
            </Card>
          ),
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  brand: { color: colors.text, fontSize: 16, fontWeight: '800' },
  brandLetter: { color: colors.orange, fontSize: 13, fontWeight: '800' },
  brandMark: {
    alignItems: 'center',
    backgroundColor: colors.peachTint,
    borderRadius: 16,
    height: 32,
    justifyContent: 'center',
    width: 32,
  },
  brandRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  cardTitle: { color: colors.text, fontSize: 16, fontWeight: '800' },
  chips: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md },
  dealRow: { flexDirection: 'row', gap: spacing.md },
  dealText: { color: colors.orangeDark, fontSize: 12, fontWeight: '800' },
  generate: {
    alignItems: 'center',
    backgroundColor: colors.brown,
    borderRadius: 24,
    flexDirection: 'row',
    gap: spacing.lg,
    justifyContent: 'space-between',
    padding: spacing.lg,
  },
  generateBody: { color: colors.surface, fontSize: 13, marginTop: spacing.sm },
  generateTitle: { color: colors.surface, fontSize: 20, fontWeight: '800' },
  headline: {
    color: colors.text,
    fontSize: 30,
    fontWeight: '800',
    lineHeight: 36,
  },
  link: { color: colors.orange, fontSize: 12, fontWeight: '700' },
  orange: { color: colors.orange },
  price: { color: colors.brown, fontSize: 18, fontWeight: '800' },
  recent: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  recentCopy: { flex: 1, gap: spacing.sm },
  scroll: { gap: spacing.lg, padding: spacing.screenX, paddingBottom: 120 },
  search: {
    alignItems: 'center',
    backgroundColor: '#F2ECE7',
    borderRadius: 24,
    flexDirection: 'row',
    gap: spacing.md,
    height: 52,
    paddingHorizontal: spacing.lg,
  },
  searchText: { color: colors.textMuted, flex: 1, fontSize: 14 },
  sectionRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
});
