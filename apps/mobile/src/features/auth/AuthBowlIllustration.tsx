import { View } from 'react-native';
import Svg, { Circle, Defs, RadialGradient, Stop } from 'react-native-svg';

import { globalStyles } from '../../styles/global';

export function AuthBowlIllustration() {
  return (
    <View style={globalStyles.bowl}>
      <Svg height="76%" width="76%" viewBox="0 0 100 100">
        <Defs>
          <RadialGradient id="bowl" cx="50%" cy="45%" r="60%">
            <Stop offset="0%" stopColor="#F7C190" />
            <Stop offset="55%" stopColor="#E89B5C" />
            <Stop offset="56%" stopColor="#2E1F18" />
            <Stop offset="100%" stopColor="#1A100C" />
          </RadialGradient>
        </Defs>
        <Circle cx="50" cy="50" fill="url(#bowl)" r="50" />
        <Circle cx="40" cy="38" fill="#F08A3C" r="6" />
        <Circle cx="66" cy="48" fill="#C45A3F" r="5" />
        <Circle cx="38" cy="64" fill="#6F8C5C" r="5" />
        <Circle cx="60" cy="68" fill="#FFE0A8" r="4" />
      </Svg>
    </View>
  );
}
