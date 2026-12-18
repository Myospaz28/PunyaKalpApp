import React from 'react';
import {
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  Home,
  Flame,
  Landmark,
  Flower2,
  CalendarDays,
  UserRound,
  ChevronRight,
  LogIn,
} from 'lucide-react-native';

import AppHeader from '../../components/common/AppHeader';
import { useAuth } from '../../context/AuthContext';
import type { Language } from '../../types/auth.types';

type Props = { language: Language };

const C = {
  primary: '#8B1A1A',
  dark: '#3D0C02',
  orange: '#E8620A',
  gold: '#C8960C',
  cream: '#FFF9F5',
  card: '#FFFBF7',
  pale: '#F5E0CC',
  muted: '#80675B',
  border: 'rgba(61,12,2,0.12)',
  white: '#FFFFFF',
};

const labels = {
  en: {
    title: 'Quick Shortcuts',
    subtitle: 'Everything you need, all in one place.',
    services: 'EXPLORE SERVICES',
    home: 'Home',
    pooja: 'Pooja',
    darshan: 'Darshan',
    chadhawa: 'Chadhawa',
    bookings: 'My Bookings',
    profile: 'My Profile',
    account: 'YOUR ACCOUNT',
    login: 'Login / Sign Up',
    loginSubtitle: 'Sign in to manage your bookings and profile.',
  },
  mr: {
    title: 'जलद शॉर्टकट',
    subtitle: 'तुमच्या सर्व सेवा एकाच ठिकाणी.',
    services: 'सेवा एक्सप्लोर करा',
    home: 'होम',
    pooja: 'पूजा',
    darshan: 'दर्शन',
    chadhawa: 'चढावा',
    bookings: 'माझी बुकिंग',
    profile: 'माझे प्रोफाइल',
    account: 'तुमचे खाते',
    login: 'लॉगिन / साइन अप',
    loginSubtitle: 'बुकिंग आणि प्रोफाइल व्यवस्थापित करण्यासाठी लॉगिन करा.',
  },
  hi: {
    title: 'क्विक शॉर्टकट',
    subtitle: 'आपकी सभी सेवाएं एक ही जगह।',
    services: 'सेवाएं एक्सप्लोर करें',
    home: 'होम',
    pooja: 'पूजा',
    darshan: 'दर्शन',
    chadhawa: 'चढ़ावा',
    bookings: 'मेरी बुकिंग',
    profile: 'मेरी प्रोफाइल',
    account: 'आपका अकाउंट',
    login: 'लॉगिन / साइन अप',
    loginSubtitle: 'अपनी बुकिंग और प्रोफाइल मैनेज करने के लिए लॉगिन करें।',
  },
} as const;

export default function MenuScreen({ language }: Props) {
  const navigation = useNavigation<any>();
  const { user } = useAuth();
  const t = labels[language] || labels.en;

  /*
   * MenuScreen is opened from the root stack, while Home, Pooja,
   * Bookings and Profile belong to the nested Main tab navigator.
   * Always navigate through Main to reach those registered routes.
   */
  const navigateMain = (screen: string, params?: object) => {
    navigation.navigate('Main', {
      screen,
      ...(params ? { params } : {}),
    });
  };

  const openHome = () => navigateMain('Home');
  const openPooja = () => navigateMain('Pooja', { screen: 'PoojaList' });
  const openDarshan = () => navigateMain('Pooja', { screen: 'Darshan' });
  const openChadhawa = () =>
    navigateMain('Pooja', { screen: 'ChadhavaPoojaList' });
  const openBookings = () => navigateMain('Bookings');
  const openProfile = () => navigateMain('Profile');
  const openLogin = () => navigateMain('Pooja', { screen: 'AuthLogin' });

  const shortcuts = [
    { key: 'home', title: t.home, Icon: Home, onPress: openHome },
    { key: 'pooja', title: t.pooja, Icon: Flame, onPress: openPooja },
    { key: 'darshan', title: t.darshan, Icon: Landmark, onPress: openDarshan },
    {
      key: 'chadhawa',
      title: t.chadhawa,
      Icon: Flower2,
      onPress: openChadhawa,
    },
    {
      key: 'bookings',
      title: t.bookings,
      Icon: CalendarDays,
      onPress: openBookings,
    },
    {
      key: 'profile',
      title: t.profile,
      Icon: UserRound,
      onPress: openProfile,
    },
  ];

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="dark-content" />

      <AppHeader
        isLoggedIn={!!user}
        showBackButton
        onBackPress={() => navigation.goBack()}
        onMenuPress={() => navigation.goBack()}
        onLoginPress={openLogin}
        onProfilePress={openProfile}
        onBrandPress={openHome}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <View style={styles.hero}>
          <View style={styles.heroIcon}>
            <Flower2 size={31} color={C.gold} />
          </View>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <Text style={styles.sectionLabel}>{t.services}</Text>

        <View style={styles.grid}>
          {shortcuts.map(({ key, title, Icon, onPress }) => (
            <Pressable
              key={key}
              style={({ pressed }) => [
                styles.shortcut,
                pressed && styles.shortcutPressed,
              ]}
              onPress={onPress}
              accessibilityRole="button"
            >
              <View style={styles.shortcutIcon}>
                <Icon size={25} color={C.orange} strokeWidth={1.9} />
              </View>

              <Text style={styles.shortcutTitle} numberOfLines={2}>
                {title}
              </Text>

              <ChevronRight size={17} color={C.gold} />
            </Pressable>
          ))}
        </View>

        {!user && (
          <>
            <Text style={styles.sectionLabel}>{t.account}</Text>

            <Pressable
              style={({ pressed }) => [
                styles.loginCard,
                pressed && styles.shortcutPressed,
              ]}
              onPress={openLogin}
              accessibilityRole="button"
            >
              <View style={styles.loginIcon}>
                <LogIn size={23} color={C.orange} />
              </View>

              <View style={styles.loginCopy}>
                <Text style={styles.loginTitle}>{t.login}</Text>
                <Text style={styles.loginSubtitle}>{t.loginSubtitle}</Text>
              </View>

              <ChevronRight size={20} color={C.orange} />
            </Pressable>
          </>
        )}

        <View style={styles.footer}>
          <Text style={styles.footerOm}>ॐ</Text>
          <Text style={styles.footerBrand}>PUNYAKALP</Text>
          <Text style={styles.footerText}>
            A journey towards divine blessings
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.cream,
  },
  content: {
    paddingBottom: 28,
  },
  hero: {
    alignItems: 'center',
    paddingHorizontal: 22,
    paddingTop: 27,
    paddingBottom: 24,
  },
  heroIcon: {
    width: 58,
    height: 58,
    borderRadius: 20,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  title: {
    color: C.dark,
    fontSize: 27,
    lineHeight: 34,
    fontWeight: '900',
    textAlign: 'center',
  },
  subtitle: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
    marginTop: 7,
  },
  sectionLabel: {
    color: C.orange,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 1.2,
    marginHorizontal: 18,
    marginTop: 8,
    marginBottom: 13,
  },
  grid: {
    paddingHorizontal: 16,
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: 11,
  },
  shortcut: {
    width: '48.5%',
    minHeight: 104,
    padding: 12,
    backgroundColor: C.card,
    borderRadius: 17,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  shortcutPressed: {
    opacity: 0.75,
    backgroundColor: '#F1E8E1',
  },
  shortcutIcon: {
    width: 42,
    height: 42,
    borderRadius: 13,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  shortcutTitle: {
    flex: 1,
    color: C.dark,
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '800',
  },
  loginCard: {
    marginHorizontal: 16,
    padding: 14,
    borderRadius: 17,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  loginIcon: {
    width: 45,
    height: 45,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
  },
  loginCopy: {
    flex: 1,
  },
  loginTitle: {
    color: C.dark,
    fontSize: 15,
    fontWeight: '900',
  },
  loginSubtitle: {
    color: C.muted,
    fontSize: 11,
    lineHeight: 16,
    marginTop: 4,
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 27,
  },
  footerOm: {
    color: C.gold,
    fontSize: 32,
  },
  footerBrand: {
    color: C.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 5,
  },
  footerText: {
    color: C.muted,
    fontSize: 11,
    marginTop: 6,
  },
});
