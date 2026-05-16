import 'react-native-gesture-handler';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation';

const rootStyle: any =
  Platform.OS === 'web'
    ? { flex: 1, height: '100vh', width: '100vw', overflow: 'hidden' }
    : { flex: 1 };

export default function App() {
  return (
    <GestureHandlerRootView style={rootStyle}>
      <StatusBar style="light" backgroundColor="#0A1F12" />
      <AppNavigator />
    </GestureHandlerRootView>
  );
}
