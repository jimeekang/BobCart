import { ScrollView, Text, View } from 'react-native';
import {
  Button,
  Card,
  Chip,
  TopBar,
  textStyles,
} from '../components/primitives';
import { demoShoppingList, demoSubstitutes, formatAud } from '../data/demo';
import { styles } from './cartStyles';

type Props = {
  onBack?: () => void;
};

const storeLabel = {
  aldi: 'ALDI',
  asian_grocer: 'Asian grocer',
  coles: 'Coles',
  woolworths: 'Woolworths',
};

export function CartScreens({ onBack }: Props) {
  const dealItem = demoShoppingList.groups
    .flatMap((group) => group.items)
    .find((item) => item.dealBadge);
  return (
    <View style={styles.container}>
      <TopBar title="Smart cart" onBack={onBack} />
      <ScrollView
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
      >
        <Text style={textStyles.h1}>Shopping list</Text>
        <Text style={textStyles.body}>
          Grouped by store. Edit prices or exclude pantry items.
        </Text>
        <View style={styles.total}>
          <Text style={styles.totalLabel}>Estimated total</Text>
          <Text style={styles.totalPrice}>
            {formatAud(demoShoppingList.estimatedTotalCents)}
          </Text>
        </View>
        {demoShoppingList.groups.map((group) => (
          <Card key={group.store}>
            <View style={styles.groupHeader}>
              <Text style={styles.groupTitle}>{storeLabel[group.store]}</Text>
              <Text style={styles.groupTitle}>
                {formatAud(group.subtotalCents)}
              </Text>
            </View>
            {group.items.map((item) => (
              <View key={item.id} style={styles.itemRow}>
                <View style={styles.checkbox} />
                <View style={styles.itemCopy}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={textStyles.label}>{item.category}</Text>
                </View>
                {item.dealBadge && (
                  <Chip label={item.dealBadge.label} selected />
                )}
              </View>
            ))}
          </Card>
        ))}
        {dealItem?.dealBadge && <DealDetail itemName={dealItem.name} />}
        <EditItem />
        <SwapItem />
      </ScrollView>
    </View>
  );
}

function DealDetail({ itemName }: { itemName: string }) {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>Deal detail</Text>
      <Card>
        <Text style={styles.groupTitle}>{itemName}</Text>
        <Text style={textStyles.body}>Matched to a local weekly special.</Text>
        <View style={styles.sourceCard}>
          <Text style={styles.groupTitle}>Coles catalogue</Text>
          <Chip label="1/2 price" selected />
          <Text style={styles.dealPrice}>
            A$2.25 <Text style={styles.was}>was A$4.50</Text>
          </Text>
        </View>
        {[
          'Valid until · Tue 9 Jul',
          'Last updated · Today 6:10am',
          'Location · Sydney CBD region',
          'Confidence · High match',
        ].map((row) => (
          <Text key={row} style={styles.detailRow}>
            {row}
          </Text>
        ))}
      </Card>
    </View>
  );
}

function EditItem() {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>Update price or exclude pantry</Text>
      <Card>
        <Text style={styles.groupTitle}>Rice 1kg</Text>
        <Text style={textStyles.label}>ALDI · carbs</Text>
        <View style={styles.pricePill}>
          <Text style={styles.groupTitle}>A$3.20</Text>
        </View>
      </Card>
      <Card warm>
        <Text style={styles.groupTitle}>Mark as bought</Text>
        <Text style={textStyles.label}>Save checked state</Text>
      </Card>
      <Button>Save changes</Button>
    </View>
  );
}

function SwapItem() {
  return (
    <View style={styles.section}>
      <Text style={textStyles.h2}>Make it cheaper</Text>
      <Card warm>
        <Text style={textStyles.label}>Current item</Text>
        <Text style={styles.groupTitle}>Chicken breast · A$12.80</Text>
      </Card>
      {demoSubstitutes.map((option, index) => (
        <Card key={option.id} warm={index === 0}>
          <View style={styles.groupHeader}>
            <Text style={styles.groupTitle}>{option.name}</Text>
            <Text style={styles.saveText}>
              {formatAud(option.estimatedPriceCents)}
            </Text>
          </View>
          <Text style={textStyles.label}>
            Save {formatAud(option.savingCents)} · {option.note}
          </Text>
        </Card>
      ))}
      <Card>
        <Text style={styles.groupTitle}>
          Restriction check{' '}
          <Text style={styles.saveText}>No conflicts found</Text>
        </Text>
      </Card>
      <Button>Apply swap</Button>
    </View>
  );
}
