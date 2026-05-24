import { Text, View } from 'react-native';

import { AuthGateScreen } from '../features/auth/AuthGateScreen';
import { AuthProvider, useAuth } from '../features/auth/AuthProvider';
import { globalStyles } from '../styles/global';
import { MainAppScreen } from './MainAppScreen';

function AuthenticatedContent() {
  const { status } = useAuth();

  if (status === 'signedIn') {
    return <MainAppScreen />;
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
