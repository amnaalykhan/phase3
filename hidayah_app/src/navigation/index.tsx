import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createStackNavigator } from '@react-navigation/stack';
import { Ionicons } from '@expo/vector-icons';
import { Platform } from 'react-native';
import { colors } from '../theme';

import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import ChatScreen from '../screens/ChatScreen';
import LibraryScreen from '../screens/LibraryScreen';
import ProfileScreen from '../screens/ProfileScreen';
import MoreScreen from '../screens/MoreScreen';
import VerseDetailScreen from '../screens/VerseDetailScreen';

// New screens
import QuranScreen from '../screens/QuranScreen';
import SurahScreen from '../screens/SurahScreen';
import PrayerScreen from '../screens/PrayerScreen';
import QiblaScreen from '../screens/QiblaScreen';
import TasbeehScreen from '../screens/TasbeehScreen';
import FastingScreen from '../screens/FastingScreen';
import NamesScreen from '../screens/NamesScreen';
import ProphetsScreen from '../screens/ProphetsScreen';
import CompanionsScreen from '../screens/CompanionsScreen';
import DuasScreen from '../screens/DuasScreen';
import SeerahScreen from '../screens/SeerahScreen';
import HajjScreen from '../screens/HajjScreen';
import JournalScreen from '../screens/JournalScreen';
import BookmarksScreen from '../screens/BookmarksScreen';
import HijriCalendarScreen from '../screens/HijriCalendarScreen';
import LocationScreen from '../screens/LocationScreen';
import PrayerSettingsScreen from '../screens/PrayerSettingsScreen';
import NotificationsScreen from '../screens/NotificationsScreen';
import AudioSettingsScreen from '../screens/AudioSettingsScreen';
import ZakatScreen from '../screens/ZakatScreen';
import HadithCollectionsScreen from '../screens/HadithCollectionsScreen';
import HadithBooksScreen from '../screens/HadithBooksScreen';
import HadithListScreen from '../screens/HadithListScreen';
import MosquesScreen from '../screens/MosquesScreen';
import OfflineDownloadsScreen from '../screens/OfflineDownloadsScreen';
import LanguageScreen from '../screens/LanguageScreen';
import { t } from '../utils/i18n';

export type RootStackParamList = {
  Splash: undefined;
  Main: undefined;
  Chat: { mood?: string; sessionId?: string; initialStory?: any };
  VerseDetail: { verse: any };
  Surah: { surah: any };
  Qibla: undefined;
  Tasbeeh: undefined;
  Fasting: undefined;
  Names: undefined;
  Prophets: undefined;
  Companions: undefined;
  Duas: undefined;
  Seerah: undefined;
  Hajj: undefined;
  Journal: undefined;
  Bookmarks: undefined;
  HijriCalendar: undefined;
  Location: undefined;
  PrayerSettings: undefined;
  Notifications: undefined;
  AudioSettings: undefined;
  Zakat: undefined;
  HadithCollections: undefined;
  HadithBooks: { collection: any };
  HadithList: { collection: any; sectionId: string; sectionName: string };
  Mosques: undefined;
  OfflineDownloads: undefined;
  Language: undefined;
  Profile: undefined;
};

export type TabParamList = {
  Home: undefined;
  Quran: undefined;
  Library: undefined;
  Prayer: undefined;
  More: undefined;
};

const Stack = createStackNavigator<RootStackParamList>();
const Tab = createBottomTabNavigator<TabParamList>();

function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        sceneStyle: { flex: 1, backgroundColor: '#0A1F12' },
        tabBarStyle: {
          backgroundColor: '#0D2015',
          borderTopColor: colors.border,
          borderTopWidth: 1,
          height: Platform.OS === 'ios' ? 85 : 65,
          paddingBottom: Platform.OS === 'ios' ? 28 : 10,
          paddingTop: 8,
        },
        tabBarActiveTintColor: colors.gold,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarLabelStyle: { fontSize: 10, fontWeight: '500' },
        tabBarIcon: ({ focused, color }) => {
          const icons: Record<string, [string, string]> = {
            Home: ['home', 'home-outline'],
            Quran: ['book', 'book-outline'],
            Library: ['library', 'library-outline'],
            Prayer: ['moon', 'moon-outline'],
            More: ['apps', 'apps-outline'],
          };
          const [filled, outline] = icons[route.name] || ['ellipse', 'ellipse-outline'];
          return <Ionicons name={(focused ? filled : outline) as any} size={22} color={color} />;
        },
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: t('tab.home') }} />
      <Tab.Screen name="Quran" component={QuranScreen} options={{ tabBarLabel: t('tab.quran') }} />
      <Tab.Screen name="Library" component={LibraryScreen} options={{ tabBarLabel: t('tab.library') }} />
      <Tab.Screen name="Prayer" component={PrayerScreen} options={{ tabBarLabel: t('tab.prayer') }} />
      <Tab.Screen name="More" component={MoreScreen} options={{ tabBarLabel: t('tab.more') }} />
    </Tab.Navigator>
  );
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false, cardStyle: { flex: 1, backgroundColor: '#0A1F12' } }}>
        <Stack.Screen name="Splash" component={SplashScreen} />
        <Stack.Screen name="Main" component={TabNavigator} />
        <Stack.Screen name="Chat" component={ChatScreen} options={{ presentation: 'card', gestureEnabled: true }} />
        <Stack.Screen name="VerseDetail" component={VerseDetailScreen} options={{ presentation: 'modal' }} />
        <Stack.Screen name="Surah" component={SurahScreen} />
        <Stack.Screen name="Qibla" component={QiblaScreen} />
        <Stack.Screen name="Tasbeeh" component={TasbeehScreen} />
        <Stack.Screen name="Fasting" component={FastingScreen} />
        <Stack.Screen name="Names" component={NamesScreen} />
        <Stack.Screen name="Prophets" component={ProphetsScreen} />
        <Stack.Screen name="Companions" component={CompanionsScreen} />
        <Stack.Screen name="Duas" component={DuasScreen} />
        <Stack.Screen name="Seerah" component={SeerahScreen} />
        <Stack.Screen name="Hajj" component={HajjScreen} />
        <Stack.Screen name="Journal" component={JournalScreen} />
        <Stack.Screen name="Bookmarks" component={BookmarksScreen} />
        <Stack.Screen name="HijriCalendar" component={HijriCalendarScreen} />
        <Stack.Screen name="Location" component={LocationScreen} />
        <Stack.Screen name="PrayerSettings" component={PrayerSettingsScreen} />
        <Stack.Screen name="Notifications" component={NotificationsScreen} />
        <Stack.Screen name="AudioSettings" component={AudioSettingsScreen} />
        <Stack.Screen name="Zakat" component={ZakatScreen} />
        <Stack.Screen name="HadithCollections" component={HadithCollectionsScreen} />
        <Stack.Screen name="HadithBooks" component={HadithBooksScreen} />
        <Stack.Screen name="HadithList" component={HadithListScreen} />
        <Stack.Screen name="Mosques" component={MosquesScreen} />
        <Stack.Screen name="OfflineDownloads" component={OfflineDownloadsScreen} />
        <Stack.Screen name="Language" component={LanguageScreen} />
        <Stack.Screen name="Profile" component={ProfileScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
