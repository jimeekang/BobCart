import { Pressable, Text, TextInput, View } from 'react-native';

import type { AppLanguage } from '@bobcart/core';
import { globalStyles } from '../styles/global';
import type { getMainAppModel } from './main-app-model';

export function CartTabContent({
  language,
  model,
  onPriceEdit,
  onTogglePantryExcluded,
}: {
  readonly language: AppLanguage;
  readonly model: ReturnType<typeof getMainAppModel>;
  readonly onPriceEdit: (itemId: string, priceCents: number) => void;
  readonly onTogglePantryExcluded: (
    itemId: string,
    pantryExcluded: boolean,
  ) => void;
}) {
  const copy = language === 'ko' ? koreanCopy : englishCopy;

  return (
    <>
      <Text style={globalStyles.hero}>{copy.title}</Text>
      {model.shoppingGroups.map((group) => (
        <View key={group.store} style={globalStyles.stack}>
          <View style={globalStyles.sectionHeader}>
            <Text style={globalStyles.h2}>{group.store}</Text>
            <Text style={globalStyles.sectionAction}>{group.subtotal}</Text>
          </View>
          <View style={globalStyles.listCard}>
            {group.items.map((item) => (
              <View key={item.id} style={globalStyles.listItem}>
                <View style={globalStyles.marker} />
                <View style={globalStyles.rowMeta}>
                  <Text numberOfLines={2} style={globalStyles.rowName}>
                    {item.name}
                  </Text>
                  <Text style={globalStyles.tag}>
                    {item.pantryExcluded ? copy.excluded : item.badge}
                  </Text>
                  <View style={globalStyles.rowWrap}>
                    <Pressable
                      onPress={() =>
                        onTogglePantryExcluded(item.id, !item.pantryExcluded)
                      }
                      style={[
                        globalStyles.chip,
                        item.pantryExcluded && globalStyles.darkChip,
                      ]}
                    >
                      <Text
                        style={[
                          globalStyles.chipText,
                          item.pantryExcluded && globalStyles.darkChipText,
                        ]}
                      >
                        {copy.pantry}
                      </Text>
                    </Pressable>
                  </View>
                </View>
                <TextInput
                  inputMode="decimal"
                  onChangeText={(value) =>
                    updatePriceFromText(value, (priceCents) =>
                      onPriceEdit(item.id, priceCents),
                    )
                  }
                  style={[globalStyles.field, priceFieldStyle]}
                  value={item.price}
                />
              </View>
            ))}
          </View>
        </View>
      ))}
      <View style={globalStyles.sectionHeader}>
        <Text style={globalStyles.h2}>{copy.swaps}</Text>
        <Text style={globalStyles.sectionAction}>{copy.engine}</Text>
      </View>
      <View style={globalStyles.listCard}>
        {model.substitutions.map((swap) => (
          <View key={swap.id} style={globalStyles.listItem}>
            <View style={globalStyles.marker} />
            <View style={globalStyles.rowMeta}>
              <Text style={globalStyles.rowName}>{swap.from}</Text>
              <Text style={globalStyles.body}>{swap.to}</Text>
              <Text style={globalStyles.tag}>{swap.note}</Text>
            </View>
            <Text style={globalStyles.rowPrice}>{swap.saving}</Text>
          </View>
        ))}
      </View>
    </>
  );
}

const englishCopy = {
  engine: 'Mock engine',
  excluded: 'Pantry excluded',
  pantry: 'Pantry',
  swaps: 'Cheaper swaps',
  title: 'Smart cart',
};

const koreanCopy = {
  engine: '목업 엔진',
  excluded: '보유 재료 제외',
  pantry: '집에 있음',
  swaps: '더 저렴한 대체재',
  title: '스마트 장바구니',
};

const priceFieldStyle = {
  minHeight: 42,
  paddingHorizontal: 10,
  textAlign: 'right' as const,
  width: 104,
};

function updatePriceFromText(
  value: string,
  onValidPrice: (priceCents: number) => void,
) {
  const amount = Number(value.replace(/[^0-9.]/g, ''));
  if (Number.isFinite(amount)) onValidPrice(Math.round(amount * 100));
}
