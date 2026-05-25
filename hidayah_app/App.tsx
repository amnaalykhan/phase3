import 'react-native-gesture-handler';
import { useEffect } from 'react';
import { Platform } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { Audio } from 'expo-av';
import { initI18n } from './src/utils/i18n';
import AppNavigator from './src/navigation';

// Kick off locale detection once at module load — non-blocking so we
// don't slow first render. Components read translated strings lazily.
initI18n();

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
  useEffect(() => {
    // By default, expo-av on iOS won't play audio when the device is in
    // silent mode (the side switch). Explicitly opt in so Qur'an / 99
    // Names / Adhan recitations play regardless.
    Audio.setAudioModeAsync({
      playsInSilentModeIOS: true,
      staysActiveInBackground: false,
      shouldDuckAndroid: true,
    }).catch(() => {});
  }, []);

  return (
    <GestureHandlerRootView style={rootStyle}>
      <StatusBar style="light" backgroundColor="#0A1F12" />
      <AppNavigator />
    </GestureHandlerRootView>
  );
}
