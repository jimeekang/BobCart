import { Pressable, Text, View } from 'react-native';

import { globalStyles } from '../styles/global';

type Option<TValue extends string | number> = {
  label: string;
  value: TValue;
};

type OptionChipsProps<TValue extends string | number> = {
  onChange(value: TValue): void;
  options: readonly Option<TValue>[];
  value: readonly TValue[] | TValue;
};

export function OptionChips<TValue extends string | number>({
  onChange,
  options,
  value,
}: OptionChipsProps<TValue>) {
  const values = Array.isArray(value) ? value : [value];

  return (
    <View style={globalStyles.rowWrap}>
      {options.map((option) => {
        const selected = values.includes(option.value);
        return (
          <Pressable
            key={String(option.value)}
            onPress={() => onChange(option.value)}
            style={[
              globalStyles.chip,
              selected ? globalStyles.chipSelected : null,
            ]}
          >
            <Text style={globalStyles.chipText}>{option.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
