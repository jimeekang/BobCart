import { View } from 'react-native';
import { colors } from '../styles/tokens';

type Props = {
  size?: number;
};

export function FoodBowl({ size = 92 }: Props) {
  const dot = size * 0.1;
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: colors.peachTint,
        alignItems: 'center',
        justifyContent: 'center',
        borderWidth: 1,
        borderColor: colors.border,
      }}
    >
      <View
        style={{
          width: size * 0.64,
          height: size * 0.64,
          borderRadius: size * 0.32,
          borderWidth: size * 0.08,
          borderColor: colors.brownDark,
          backgroundColor: '#FFE3A9',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {[
          colors.orange,
          '#FFFFFF',
          colors.successGold,
          colors.brown,
          '#E8664D',
        ].map((color, index) => (
          <View
            key={color}
            style={{
              position: 'absolute',
              width: dot,
              height: dot,
              borderRadius: dot / 2,
              backgroundColor: color,
              left: size * (0.22 + index * 0.07),
              top: size * (0.18 + (index % 2) * 0.15),
            }}
          />
        ))}
      </View>
    </View>
  );
}
