import { Text, View } from 'react-native';

import { AuthGateScreen } from '../features/auth/AuthGateScreen';
import { AuthProvider, useAuth } from '../features/auth/AuthProvider';
import { PreferenceScreen } from '../features/onboarding/PreferenceScreen';
import { globalStyles } from '../styles/global';

function AuthenticatedContent() {
  const { status } = useAuth();

  if (status === 'signedIn') {
    return <PreferenceScreen />;
  }

  if (status === 'loading') {
    return (
      <View style={globalStyles.content}>
        <Text style={globalStyles.h2}>Loading BobCart</Text>
      </View>
    );
  }

  return <AuthGateScreen />;
}

export function MobileSkeletonScreen() {
  return (
    <AuthProvider>
      <AuthenticatedContent />
    </AuthProvider>
  );
}
