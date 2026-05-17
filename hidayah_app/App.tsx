import 'react-native-gesture-handler';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import AppNavigator from './src/navigation';

// On web, force the html/body/#root chain to a real height so child
// ScrollViews can compute an `overflow: auto` viewport. Without this,
// react-native-web collapses to content-height and nothing scrolls.
if (Platform.OS === 'web' && typeof document !== 'undefined') {
  const style = document.createElement('style');
  style.innerHTML = `
    html, body, #root, #root > div {
      height: 100%;
      margin: 0;
      padding: 0;
      overflow: hidden;
    }
    body { background-color: #0A1F12; }
  `;
  document.head.appendChild(style);
}

const rootStyle: any =
  Platform.OS === 'web' ? { flex: 1, height: '100%' } : { flex: 1 };

export default function App() {
  return (
    <GestureHandlerRootView style={rootStyle}>
      <StatusBar style="light" backgroundColor="#0A1F12" />
      <AppNavigator />
    </GestureHandlerRootView>
  );
}
