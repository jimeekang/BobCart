import { Pressable } from 'react-native';
import { LogOut } from 'lucide-react-native';

import { SubscreenHeader } from '../../components/SubscreenHeader';
import { bobCartTokens as tokens, globalStyles } from '../../styles/global';

type Props = {
  readonly onBack?: () => void;
  readonly onSignOut: () => void;
  readonly title: string;
};

export function PreferenceHeader({ onBack, onSignOut, title }: Props) {
  return (
    <SubscreenHeader
      onBack={onBack}
      rightAction={
        onBack ? undefined : (
          <Pressable onPress={onSignOut} style={globalStyles.iconButton}>
            <LogOut color={tokens.colors.ink} size={18} />
          </Pressable>
        )
      }
      title={title}
    />
  );
}
