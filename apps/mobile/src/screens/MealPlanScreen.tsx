import { ScrollView, StyleSheet, Text, View } from 'react-native';
import {
  Button,
  Card,
  Chip,
  TopBar,
  textStyles,
} from '../components/primitives';
import { FoodBowl } from '../components/recipe-art';
import { demoPlan, formatAud } from '../data/demo';
import { colors, spacing } from '../styles/tokens';

type Props = {
  onBack?: () => void;
  onCart: () => void;
};

export function MealPlanScreen({ onBack, onCart }: Props) {
  return (
    <View style={styles.container}>
      <TopBar title="Meal plan" onBack={onBack} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={textStyles.h1}>{demoPlan.title}</Text>
        <Text style={textStyles.body}>
          Estimated total includes this week's matched deals.
        </Text>
        <View style={styles.hero}>
          <View>
            <Text style={styles.heroLabel}>Estimated total</Text>
            <Text style={styles.heroPrice}>
              {formatAud(demoPlan.estimatedTotalCents)}
            </Text>
          </View>
          <Text style={styles.serve}>
            {formatAud(demoPlan.pricePerServeCents)} / serve
          </Text>
        </View>
        {demoPlan.recipes.map((recipe) => (
          <Card key={recipe.id}>
            <View style={styles.mealRow}>
              <FoodBowl size={62} />
              <View style={styles.mealCopy}>
                <Text style={styles.mealTitle}>{recipe.shortName}</Text>
                <Text style={textStyles.label}>
                  {recipe.cuisine} · {recipe.difficulty}
                </Text>
                <View style={styles.chips}>
                  <Chip label={`${recipe.timeMinutes}m`} />
                  <Chip
                    label={recipe.tags.includes('spicy') ? 'spicy' : 'protein'}
                  />
                </View>
              </View>
              <Text style={styles.mealPrice}>
                {formatAud(
                  recipe.ingredients.reduce(
                    (sum, item) => sum + item.estimatedPriceCents,
                    0,
                  ),
                )}
              </Text>
            </View>
          </Card>
        ))}
        <View style={styles.actions}>
          <Button tone="secondary">Regenerate</Button>
          <Button onPress={onCart}>Save plan</Button>
        </View>
        <RecipeDetail onCart={onCart} />
      </ScrollView>
    </View>
  );
}

function RecipeDetail({ onCart }: { onCart: () => void }) {
  const recipe = demoPlan.recipes[1];
  return (
    <View style={styles.detail}>
      <Text style={textStyles.h2}>Recipe detail</Text>
      <View style={styles.imageTile}>
        <FoodBowl size={116} />
      </View>
      <Text style={textStyles.h1}>{recipe.shortName}</Text>
      <Text style={textStyles.body}>
        Fast pantry dinner with matched sauce deal.
      </Text>
      <View style={styles.stats}>
        <Stat value={`${recipe.timeMinutes}m`} label="time" />
        <Stat value={`${recipe.servings}`} label="serves" />
        <Stat value={recipe.difficulty} label="level" />
      </View>
      <Text style={textStyles.h2}>Ingredients</Text>
      {recipe.ingredients.map((ingredient, index) => (
        <View key={ingredient.key} style={styles.ingredientRow}>
          <Text style={textStyles.label}>{index + 1}.</Text>
          <Text style={styles.ingredientName}>{ingredient.name}</Text>
          <Text style={textStyles.label}>{ingredient.quantity}</Text>
        </View>
      ))}
      <Button tone="dark" onPress={onCart}>
        Add to smart cart
      </Button>
    </View>
  );
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <Card>
      <Text style={styles.statValue}>{value}</Text>
      <Text style={textStyles.label}>{label}</Text>
    </Card>
  );
}

const styles = StyleSheet.create({
  actions: { flexDirection: 'row', gap: spacing.md },
  chips: { flexDirection: 'row', gap: spacing.sm, marginTop: spacing.sm },
  container: {
    flex: 1,
    paddingHorizontal: spacing.screenX,
    paddingTop: spacing.md,
  },
  detail: { gap: spacing.lg, paddingTop: spacing.xl },
  hero: {
    alignItems: 'center',
    backgroundColor: colors.brown,
    borderRadius: 22,
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: spacing.xl,
  },
  heroLabel: { color: colors.surface, fontSize: 12 },
  heroPrice: {
    color: colors.surface,
    fontSize: 24,
    fontWeight: '800',
    marginTop: spacing.sm,
  },
  imageTile: {
    alignItems: 'center',
    backgroundColor: colors.surfaceWarm,
    borderRadius: 22,
    padding: spacing.xl,
  },
  ingredientName: { color: colors.text, flex: 1, fontSize: 14 },
  ingredientRow: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: spacing.lg,
  },
  mealCopy: { flex: 1 },
  mealPrice: { color: colors.brown, fontSize: 16, fontWeight: '800' },
  mealRow: { alignItems: 'center', flexDirection: 'row', gap: spacing.md },
  mealTitle: { color: colors.text, fontSize: 15, fontWeight: '800' },
  scroll: { gap: spacing.lg, paddingBottom: 140 },
  serve: { color: colors.successGold, fontSize: 14, fontWeight: '800' },
  statValue: {
    color: colors.brown,
    fontSize: 17,
    fontWeight: '800',
    textAlign: 'center',
  },
  stats: { flexDirection: 'row', gap: spacing.md },
});
