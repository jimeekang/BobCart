import { Bell, CheckCircle2, Star } from 'lucide-react-native';
import { ScrollView, Text, View } from 'react-native';
import {
  Button,
  Card,
  Chip,
  TopBar,
  textStyles,
} from '../components/primitives';
import { FoodBowl } from '../components/recipe-art';
import { savedPlans } from '../data/demo';
import { colors } from '../styles/tokens';
import { styles } from './savedStyles';
import { TrustSafety } from './TrustSafety';

type Props = {
  onBack?: () => void;
  onOpenPlan: () => void;
};

export function SavedScreen({ onBack, onOpenPlan }: Props) {
  return (
    <View style={styles.container}>
      <TopBar title="Saved plans" onBack={onBack} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={textStyles.h1}>Your meal plan history</Text>
        <Text style={textStyles.body}>
          Open, regenerate, or share a previous plan.
        </Text>
        {savedPlans.map((plan) => (
          <Card key={plan.title}>
            <View style={styles.savedRow}>
              <FoodBowl size={58} />
              <View style={styles.savedCopy}>
                <Text style={styles.title}>{plan.title}</Text>
                <Text style={textStyles.label}>{plan.meta}</Text>
              </View>
              <Text style={styles.price}>{plan.total}</Text>
            </View>
          </Card>
        ))}
        <SavedDetail onOpenPlan={onOpenPlan} />
        <ShareCard />
        <Feedback />
        <Paywall />
        <Notifications />
        <TrustSafety />
      </ScrollView>
    </View>
  );
}

function SavedDetail({ onOpenPlan }: { onOpenPlan: () => void }) {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>Budget Korean week</Text>
      <Card warm>
        <View style={styles.heroRow}>
          <View>
            <Text style={textStyles.label}>Estimated total</Text>
            <Text style={styles.heroPrice}>A$48.20</Text>
          </View>
          <Chip label="Saved" selected />
        </View>
      </Card>
      {['Kimchi udon', 'Miso rice bowls', 'Gochujang chicken'].map((meal) => (
        <Card key={meal}>
          <View style={styles.heroRow}>
            <Text style={styles.title}>{meal}</Text>
            <Text style={styles.link}>Open</Text>
          </View>
        </Card>
      ))}
      <Button tone="dark" onPress={onOpenPlan}>
        Open smart cart
      </Button>
    </View>
  );
}

function ShareCard() {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>Share card</Text>
      <View style={styles.shareCard}>
        <Text style={styles.shareSmall}>BabCart week</Text>
        <Text style={styles.shareTitle}>5 dinners under</Text>
        <Text style={styles.sharePrice}>A$50</Text>
        <FoodBowl size={86} />
        <Text style={styles.shareMeals}>
          Kimchi udon{'\n'}Miso rice bowls{'\n'}Thai basil tofu
        </Text>
      </View>
      <Button>Export image</Button>
      <Button tone="secondary">Open native share</Button>
    </View>
  );
}

function Feedback() {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>How was this meal plan?</Text>
      <View style={styles.stars}>
        {[1, 2, 3, 4, 5].map((item) => (
          <Star
            key={item}
            size={22}
            fill={colors.successGold}
            color={colors.successGold}
          />
        ))}
      </View>
      <View style={styles.chipRow}>
        {['Too expensive', 'Hard to cook', 'Bad match', 'Loved it'].map(
          (label) => (
            <Chip key={label} label={label} selected={label === 'Loved it'} />
          ),
        )}
      </View>
      <Card>
        <Text style={textStyles.label}>Add a comment</Text>
        <Text style={styles.bodyDark}>
          More spicy Korean meals, fewer dairy ingredients.
        </Text>
      </Card>
      <Button>Submit feedback</Button>
    </View>
  );
}

function Paywall() {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>Unlock smarter savings</Text>
      {[
        'Unlimited meal plan regenerations',
        'Advanced substitutions',
        'More deal-aware recipes',
      ].map((item) => (
        <View key={item} style={styles.checkRow}>
          <CheckCircle2 size={18} color={colors.orange} />
          <Text style={styles.bodyDark}>{item}</Text>
        </View>
      ))}
      <Card>
        <Text style={styles.heroPrice}>A$4.99 / month</Text>
        <Text style={textStyles.label}>Closed beta: no real payment yet</Text>
      </Card>
      <Button>Notify me at launch</Button>
    </View>
  );
}

function Notifications() {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>Deal and meal reminders</Text>
      {[
        'Weekly deal refresh',
        'Meal prep reminder',
        'Price change alert',
        'Email summary',
      ].map((item, index) => (
        <Card key={item} warm={index < 2}>
          <View style={styles.checkRow}>
            <Bell
              size={18}
              color={index < 2 ? colors.orange : colors.textMuted}
            />
            <View>
              <Text style={styles.title}>{item}</Text>
              <Text style={textStyles.label}>
                Choose only reminders that are useful.
              </Text>
            </View>
          </View>
        </Card>
      ))}
      <Button>Save preferences</Button>
    </View>
  );
}
