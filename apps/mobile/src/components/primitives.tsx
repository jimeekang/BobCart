import type { LucideIcon } from 'lucide-react-native';
import { Home, ListChecks, Save, ShoppingCart } from 'lucide-react-native';
import type { PropsWithChildren } from 'react';
import { Pressable, Text, View } from 'react-native';
import { colors } from '../styles/tokens';
import { styles, textStyles } from './primitiveStyles';

export type TabKey = 'home' | 'plan' | 'cart' | 'saved';

type ButtonProps = PropsWithChildren<{
  icon?: LucideIcon;
  onPress?: () => void;
  tone?: 'orange' | 'dark' | 'secondary';
}>;

export function Button({
  children,
  icon: Icon,
  onPress,
  tone = 'orange',
}: ButtonProps) {
  const iconColor = tone === 'secondary' ? colors.brown : colors.surface;
  return (
    <Pressable
      accessibilityRole="button"
      onPress={onPress}
      style={[
        styles.button,
        tone === 'dark' && styles.darkButton,
        tone === 'secondary' && styles.secondaryButton,
      ]}
    >
      <View style={styles.buttonInner}>
        {Icon && <Icon size={17} color={iconColor} strokeWidth={2.5} />}
        <Text
          style={[
            styles.buttonText,
            tone === 'secondary' && styles.secondaryText,
          ]}
        >
          {children}
        </Text>
      </View>
    </Pressable>
  );
}

export function Card({
  children,
  warm = false,
}: PropsWithChildren<{ warm?: boolean }>) {
  return <View style={[styles.card, warm && styles.warmCard]}>{children}</View>;
}

export function Chip({
  label,
  selected = false,
}: {
  label: string;
  selected?: boolean;
}) {
  return (
    <View style={[styles.chip, selected && styles.selectedChip]}>
      <Text style={[styles.chipText, selected && styles.selectedChipText]}>
        {label}
      </Text>
    </View>
  );
}

export function SelectionRow({
  title,
  subtitle,
  selected,
}: {
  title: string;
  subtitle: string;
  selected?: boolean;
}) {
  return (
    <View style={[styles.selection, selected && styles.selectionActive]}>
      <View style={[styles.radio, selected && styles.radioActive]} />
      <View>
        <Text style={styles.selectionTitle}>{title}</Text>
        <Text style={styles.muted}>{subtitle}</Text>
      </View>
    </View>
  );
}

export function TopBar({
  title,
  onBack,
}: {
  title: string;
  onBack?: () => void;
}) {
  return (
    <View style={styles.topBar}>
      <Pressable onPress={onBack} style={styles.backButton}>
        <Text style={styles.backText}>{onBack ? '‹' : ''}</Text>
      </Pressable>
      <Text style={styles.topTitle}>{title}</Text>
      <View style={styles.backButton} />
    </View>
  );
}

export function BottomTabs({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (tab: TabKey) => void;
}) {
  const tabs: { key: TabKey; label: string; Icon: LucideIcon }[] = [
    { key: 'home', label: 'Home', Icon: Home },
    { key: 'plan', label: 'Plan', Icon: ListChecks },
    { key: 'cart', label: 'Cart', Icon: ShoppingCart },
    { key: 'saved', label: 'Saved', Icon: Save },
  ];

  return (
    <View style={styles.tabs}>
      {tabs.map(({ key, label, Icon }) => {
        const selected = active === key;
        return (
          <Pressable key={key} onPress={() => onChange(key)} style={styles.tab}>
            <Icon
              size={20}
              color={selected ? colors.orange : colors.textMuted}
              strokeWidth={2}
            />
            <Text style={[styles.tabText, selected && styles.tabTextActive]}>
              {label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}

export { textStyles };
