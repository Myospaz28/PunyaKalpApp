// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   Pressable,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import type { NativeStackScreenProps } from '@react-navigation/native-stack';
// import {
//   CalendarDays,
//   ChevronRight,
//   MapPin,
//   RefreshCw,
// } from 'lucide-react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import api from '../../services/api';
// import AppHeader from '../../components/common/AppHeader';
// import { useAuth } from '../../context/AuthContext';
// import type { Language } from '../../types/auth.types';
// import type { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'ChadhavaPoojaList'>;

// type AnyRecord = Record<string, any>;
// type PoojaItem = {
//   id: string;
//   name: string;
//   description: string;
//   image: string;
//   date: string;
//   mandir: string;
//   raw: AnyRecord;
// };

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   white: '#FFFFFF',
//   card: '#FFFBF7',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.12)',
//   pale: '#F5E0CC',
// };

// const COPY = {
//   en: {
//     title: 'Book Chadhava',
//     subtitle: 'Choose a pooja to explore its sacred offerings.',
//     loading: 'Loading poojas...',
//     empty: 'No poojas are available right now.',
//     retry: 'Try again',
//     choose: 'Choose Chadhava',
//     date: 'Date',
//     mandir: 'Temple',
//     login: 'Login',
//     failed: 'Unable to load poojas.',
//   },
//   hi: {
//     title: 'चढ़ावा बुक करें',
//     subtitle: 'चढ़ावा देखने के लिए पूजा चुनें।',
//     loading: 'पूजा लोड हो रही है...',
//     empty: 'अभी कोई पूजा उपलब्ध नहीं है।',
//     retry: 'फिर कोशिश करें',
//     choose: 'चढ़ावा चुनें',
//     date: 'तारीख',
//     mandir: 'मंदिर',
//     login: 'लॉगिन',
//     failed: 'पूजा लोड नहीं हो सकी।',
//   },
//   mr: {
//     title: 'चढावा बुक करा',
//     subtitle: 'चढावा पाहण्यासाठी पूजा निवडा.',
//     loading: 'पूजा लोड होत आहे...',
//     empty: 'सध्या कोणतीही पूजा उपलब्ध नाही.',
//     retry: 'पुन्हा प्रयत्न करा',
//     choose: 'चढावा निवडा',
//     date: 'तारीख',
//     mandir: 'मंदिर',
//     login: 'लॉगिन',
//     failed: 'पूजा लोड करता आली नाही.',
//   },
// } as const;

// const textValue = (value: any): string =>
//   typeof value === 'string' || typeof value === 'number'
//     ? String(value).trim()
//     : '';

// const imageUrl = (value: any): string => {
//   const path = textValue(value);
//   if (!path) return '';
//   if (/^https?:\/\//i.test(path)) return path;
//   if (path.startsWith('//')) return `https:${path}`;
//   const base = String(api.defaults.baseURL ?? '')
//     .replace(/\/api\/?$/i, '')
//     .replace(/\/+$/, '');
//   return base ? `${base}/${path.replace(/^\/+/, '')}` : path;
// };

// export default function ChadhavaPoojaListScreen({
//   language,
//   navigation,
// }: Props) {
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth() as any;
//   const t = COPY[language] ?? COPY.en;

//   const [poojas, setPoojas] = useState<PoojaItem[]>([]);
//   const [loading, setLoading] = useState(true);

//   const loadPoojas = useCallback(async () => {
//     try {
//       setLoading(true);
//       const response = await api.get('/poojas');
//       const rows: AnyRecord[] = Array.isArray(response.data)
//         ? response.data
//         : response.data?.poojas ?? response.data?.data ?? [];

//       const normalized = rows
//         .map((item: AnyRecord, index: number) => ({
//           id: String(item.pooja_id ?? item.id ?? item._id ?? index + 1),
//           name:
//             textValue(item.name ?? item.pooja_name ?? item.title) || 'Pooja',
//           description: textValue(item.description ?? item.desc),
//           image: imageUrl(item.image_url ?? item.image ?? item.photo),
//           date: textValue(item.pooja_date ?? item.date),
//           mandir: textValue(
//             item.mandir_details ?? item.mandir ?? item.temple_name,
//           ),
//           raw: item,
//         }))
//         .filter(item => !!item.id);

//       setPoojas(normalized);
//     } catch (error: any) {
//       console.log('Chadhava pooja list error:', error?.response?.data || error);
//       Alert.alert(t.title, t.failed);
//       setPoojas([]);
//     } finally {
//       setLoading(false);
//     }
//   }, [t.failed, t.title]);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const openLogin = () => {
//     const root: any =
//       navigation.getParent()?.getParent() ?? navigation.getParent();
//     root?.navigate?.('Auth', { screen: 'Login' });
//   };

//   const openProfile = () => {
//     (navigation as any).navigate('Profile');
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="dark-content" />
//       <AppHeader
//         isLoggedIn={!!user}
//         showBackButton
//         onBackPress={() => navigation.goBack()}
//         onMenuPress={() => navigation.goBack()}
//         onLoginPress={openLogin}
//         onProfilePress={openProfile}
//         onBrandPress={() => navigation.popToTop()}
//       />

//       <View style={styles.heading}>
//         <View style={styles.eyebrowPill}>
//           <Text style={styles.eyebrow}>PUNYAKALP OFFERINGS</Text>
//         </View>
//         <Text style={styles.title}>{t.title}</Text>
//         <Text style={styles.subtitle}>{t.subtitle}</Text>
//       </View>

//       {loading ? (
//         <View style={styles.center}>
//           <ActivityIndicator size="large" color={C.orange} />
//           <Text style={styles.helper}>{t.loading}</Text>
//         </View>
//       ) : poojas.length === 0 ? (
//         <View style={styles.center}>
//           <Text style={styles.empty}>{t.empty}</Text>
//           <Pressable style={styles.retry} onPress={loadPoojas}>
//             <RefreshCw size={16} color={C.white} />
//             <Text style={styles.retryText}>{t.retry}</Text>
//           </Pressable>
//         </View>
//       ) : (
//         <ScrollView
//           contentContainerStyle={[
//             styles.list,
//             { paddingBottom: Math.max(insets.bottom, 16) + 24 },
//           ]}
//           showsVerticalScrollIndicator={false}
//         >
//           {poojas.map(item => (
//             <View key={item.id} style={styles.card}>
//               {item.image ? (
//                 <Image
//                   source={{ uri: item.image }}
//                   style={styles.image}
//                   resizeMode="cover"
//                 />
//               ) : (
//                 <View style={[styles.image, styles.imageFallback]}>
//                   <Text style={styles.fallbackText}>PUNYAKALP</Text>
//                 </View>
//               )}

//               <View style={styles.cardBody}>
//                 <Text style={styles.poojaName}>{item.name}</Text>
//                 {!!item.description && (
//                   <Text style={styles.description} numberOfLines={2}>
//                     {item.description}
//                   </Text>
//                 )}

//                 {!!item.date && (
//                   <View style={styles.metaRow}>
//                     <CalendarDays size={14} color={C.orange} />
//                     <Text style={styles.metaText}>
//                       {t.date}: {item.date.slice(0, 10)}
//                     </Text>
//                   </View>
//                 )}

//                 {!!item.mandir && (
//                   <View style={styles.metaRow}>
//                     <MapPin size={14} color={C.orange} />
//                     <Text style={styles.metaText} numberOfLines={1}>
//                       {t.mandir}: {item.mandir}
//                     </Text>
//                   </View>
//                 )}

//                 <Pressable
//                   style={styles.button}
//                   onPress={() =>
//                     navigation.navigate('ChadhavaOnlySelection', {
//                       selectedPooja: item.raw,
//                       selectedPackage: null,
//                     })
//                   }
//                 >
//                   <Text style={styles.buttonText}>{t.choose}</Text>
//                   <ChevronRight size={18} color={C.white} />
//                 </Pressable>
//               </View>
//             </View>
//           ))}
//         </ScrollView>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: C.cream },
//   heading: { paddingHorizontal: 20, paddingTop: 18, paddingBottom: 14 },
//   eyebrowPill: {
//     alignSelf: 'flex-start',
//     backgroundColor: '#FFF0E4',
//     borderRadius: 20,
//     paddingHorizontal: 11,
//     paddingVertical: 6,
//     marginBottom: 10,
//   },
//   eyebrow: {
//     color: C.orange,
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 1.3,
//   },
//   title: { color: C.dark, fontSize: 28, lineHeight: 35, fontWeight: '900' },
//   subtitle: { color: C.muted, fontSize: 14, lineHeight: 21, marginTop: 5 },
//   list: { paddingHorizontal: 16, paddingTop: 5, gap: 15 },
//   card: {
//     backgroundColor: C.white,
//     borderRadius: 19,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: C.border,
//     elevation: 2,
//     shadowColor: C.dark,
//     shadowOpacity: 0.06,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//   },
//   image: { width: '100%', height: 165, backgroundColor: '#F5E0CC' },
//   imageFallback: { alignItems: 'center', justifyContent: 'center' },
//   fallbackText: { color: C.primary, fontWeight: '900', letterSpacing: 2 },
//   cardBody: { padding: 15 },
//   poojaName: { color: C.dark, fontSize: 18, lineHeight: 24, fontWeight: '900' },
//   description: { color: C.muted, fontSize: 13, lineHeight: 19, marginTop: 5 },
//   metaRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 9 },
//   metaText: { color: C.muted, fontSize: 12, flex: 1 },
//   button: {
//     marginTop: 14,
//     minHeight: 46,
//     borderRadius: 13,
//     backgroundColor: C.orange,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 6,
//   },
//   buttonText: { color: C.white, fontSize: 14, fontWeight: '900' },
//   center: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 24,
//     gap: 12,
//   },
//   helper: { color: C.muted, fontSize: 13 },
//   empty: { color: C.muted, fontSize: 15, textAlign: 'center' },
//   retry: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//     backgroundColor: C.primary,
//     paddingHorizontal: 18,
//     paddingVertical: 11,
//     borderRadius: 12,
//   },
//   retryText: { color: C.white, fontWeight: '800' },
// });

import React, { useCallback, useEffect, useState } from 'react';

import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';

import {
  CalendarDays,
  ChevronRight,
  MapPin,
  RefreshCw,
} from 'lucide-react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import api from '../../services/api';
import AppHeader from '../../components/common/AppHeader';
import { useAuth } from '../../context/AuthContext';
import type { Language } from '../../types/auth.types';
import type { BookingStackParamList } from '../../types/booking.types';

// ============================================
// TYPES
// ============================================

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'ChadhavaPoojaList'>;

type AnyRecord = Record<string, any>;

type PoojaItem = {
  id: string;
  name: string;
  description: string;
  image: string;
  date: string;
  mandir: string;
  raw: AnyRecord;
};

// ============================================
// COLORS
// ============================================

const C = {
  primary: '#8B1A1A',
  dark: '#3D0C02',
  orange: '#E8620A',
  gold: '#C8960C',
  cream: '#FFF9F5',
  white: '#FFFFFF',
  card: '#FFFBF7',
  muted: '#80675B',
  border: 'rgba(61,12,2,0.12)',
  pale: '#F5E0CC',

  // Common button color - same as LoginScreen
  button: '#8B1E10',
};

// ============================================
// TRANSLATIONS
// ============================================

const COPY = {
  en: {
    title: 'Book Chadhava',
    subtitle: 'Choose a pooja to explore its sacred offerings.',
    loading: 'Loading poojas...',
    empty: 'No poojas are available right now.',
    retry: 'Try again',
    choose: 'Choose Chadhava',
    date: 'Date',
    mandir: 'Temple',
    login: 'Login',
    failed: 'Unable to load poojas.',
  },

  hi: {
    title: 'चढ़ावा बुक करें',
    subtitle: 'चढ़ावा देखने के लिए पूजा चुनें।',
    loading: 'पूजा लोड हो रही है...',
    empty: 'अभी कोई पूजा उपलब्ध नहीं है।',
    retry: 'फिर कोशिश करें',
    choose: 'चढ़ावा चुनें',
    date: 'तारीख',
    mandir: 'मंदिर',
    login: 'लॉगिन',
    failed: 'पूजा लोड नहीं हो सकी।',
  },

  mr: {
    title: 'चढावा बुक करा',
    subtitle: 'चढावा पाहण्यासाठी पूजा निवडा.',
    loading: 'पूजा लोड होत आहे...',
    empty: 'सध्या कोणतीही पूजा उपलब्ध नाही.',
    retry: 'पुन्हा प्रयत्न करा',
    choose: 'चढावा निवडा',
    date: 'तारीख',
    mandir: 'मंदिर',
    login: 'लॉगिन',
    failed: 'पूजा लोड करता आली नाही.',
  },
} as const;

// ============================================
// HELPERS
// ============================================

const textValue = (value: any): string =>
  typeof value === 'string' || typeof value === 'number'
    ? String(value).trim()
    : '';

const imageUrl = (value: any): string => {
  const path = textValue(value);

  if (!path) return '';

  if (/^https?:\/\//i.test(path)) return path;

  if (path.startsWith('//')) return `https:${path}`;

  const base = String(api.defaults.baseURL ?? '')
    .replace(/\/api\/?$/i, '')
    .replace(/\/+$/, '');

  return base ? `${base}/${path.replace(/^\/+/, '')}` : path;
};

// ============================================
// CHADHAVA POOJA LIST SCREEN
// ============================================

export default function ChadhavaPoojaListScreen({
  language,
  navigation,
}: Props) {
  const insets = useSafeAreaInsets();

  const { user } = useAuth() as any;

  const t = COPY[language] ?? COPY.en;

  const [poojas, setPoojas] = useState<PoojaItem[]>([]);
  const [loading, setLoading] = useState(true);

  // ============================================
  // LOAD POOJAS
  // ============================================

  const loadPoojas = useCallback(async () => {
    try {
      setLoading(true);

      const response = await api.get('/poojas');

      const rows: AnyRecord[] = Array.isArray(response.data)
        ? response.data
        : response.data?.poojas ?? response.data?.data ?? [];

      const normalized = rows
        .map((item: AnyRecord, index: number) => ({
          id: String(item.pooja_id ?? item.id ?? item._id ?? index + 1),

          name:
            textValue(item.name ?? item.pooja_name ?? item.title) || 'Pooja',

          description: textValue(item.description ?? item.desc),

          image: imageUrl(item.image_url ?? item.image ?? item.photo),

          date: textValue(item.pooja_date ?? item.date),

          mandir: textValue(
            item.mandir_details ?? item.mandir ?? item.temple_name,
          ),

          raw: item,
        }))
        .filter(item => !!item.id);

      setPoojas(normalized);
    } catch (error: any) {
      console.log('Chadhava pooja list error:', error?.response?.data || error);

      Alert.alert(t.title, t.failed);

      setPoojas([]);
    } finally {
      setLoading(false);
    }
  }, [t.failed, t.title]);

  useEffect(() => {
    loadPoojas();
  }, [loadPoojas]);

  // ============================================
  // NAVIGATION
  // ============================================

  const openLogin = () => {
    const root: any =
      navigation.getParent()?.getParent() ?? navigation.getParent();

    root?.navigate?.('Auth', { screen: 'Login' });
  };

  const openProfile = () => {
    (navigation as any).navigate('Profile');
  };

  // ============================================
  // UI
  // ============================================

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />

      {/* APP HEADER */}

      <AppHeader
        isLoggedIn={!!user}
        showBackButton
        onBackPress={() => navigation.goBack()}
        onMenuPress={() => navigation.goBack()}
        onLoginPress={openLogin}
        onProfilePress={openProfile}
        onBrandPress={() => navigation.popToTop()}
      />

      {/* HEADING */}

      <View style={styles.heading}>
        <View style={styles.eyebrowPill}>
          <Text style={styles.eyebrow}>PUNYAKALP OFFERINGS</Text>
        </View>

        <Text style={styles.title}>{t.title}</Text>

        <Text style={styles.subtitle}>{t.subtitle}</Text>
      </View>

      {/* LOADING */}

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={C.orange} />

          <Text style={styles.helper}>{t.loading}</Text>
        </View>
      ) : poojas.length === 0 ? (
        /* EMPTY STATE */

        <View style={styles.center}>
          <Text style={styles.empty}>{t.empty}</Text>

          <Pressable style={styles.retry} onPress={loadPoojas}>
            <RefreshCw size={16} color={C.white} />

            <Text style={styles.retryText}>{t.retry}</Text>
          </Pressable>
        </View>
      ) : (
        /* POOJA LIST */

        <ScrollView
          contentContainerStyle={[
            styles.list,
            {
              paddingBottom: Math.max(insets.bottom, 16) + 24,
            },
          ]}
          showsVerticalScrollIndicator={false}
        >
          {poojas.map(item => (
            <View key={item.id} style={styles.card}>
              {/* IMAGE */}

              {item.image ? (
                <Image
                  source={{ uri: item.image }}
                  style={styles.image}
                  resizeMode="cover"
                />
              ) : (
                <View style={[styles.image, styles.imageFallback]}>
                  <Text style={styles.fallbackText}>PUNYAKALP</Text>
                </View>
              )}

              {/* CARD BODY */}

              <View style={styles.cardBody}>
                <Text style={styles.poojaName}>{item.name}</Text>

                {!!item.description && (
                  <Text style={styles.description} numberOfLines={2}>
                    {item.description}
                  </Text>
                )}

                {/* DATE */}

                {!!item.date && (
                  <View style={styles.metaRow}>
                    <CalendarDays size={14} color={C.orange} />

                    <Text style={styles.metaText}>
                      {t.date}: {item.date.slice(0, 10)}
                    </Text>
                  </View>
                )}

                {/* TEMPLE */}

                {!!item.mandir && (
                  <View style={styles.metaRow}>
                    <MapPin size={14} color={C.orange} />

                    <Text style={styles.metaText} numberOfLines={1}>
                      {t.mandir}: {item.mandir}
                    </Text>
                  </View>
                )}

                {/* CHOOSE CHADHAVA BUTTON */}

                <Pressable
                  style={styles.button}
                  onPress={() =>
                    navigation.navigate('ChadhavaOnlySelection', {
                      selectedPooja: item.raw,
                      selectedPackage: null,
                    })
                  }
                  accessibilityRole="button"
                >
                  <Text style={styles.buttonText}>{t.choose}</Text>

                  <ChevronRight size={18} color={C.white} />
                </Pressable>
              </View>
            </View>
          ))}
        </ScrollView>
      )}
    </View>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.cream,
  },

  heading: {
    paddingHorizontal: 20,
    paddingTop: 18,
    paddingBottom: 14,
  },

  eyebrowPill: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF0E4',
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 6,
    marginBottom: 10,
  },

  eyebrow: {
    color: C.orange,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.3,
  },

  title: {
    color: C.dark,
    fontSize: 28,
    lineHeight: 35,
    fontWeight: '900',
  },

  subtitle: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 21,
    marginTop: 5,
  },

  list: {
    paddingHorizontal: 16,
    paddingTop: 5,
    gap: 15,
  },

  card: {
    backgroundColor: C.white,
    borderRadius: 19,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: C.border,
    elevation: 2,
    shadowColor: C.dark,
    shadowOpacity: 0.06,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 3,
    },
  },

  image: {
    width: '100%',
    height: 165,
    backgroundColor: '#F5E0CC',
  },

  imageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
  },

  fallbackText: {
    color: C.primary,
    fontWeight: '900',
    letterSpacing: 2,
  },

  cardBody: {
    padding: 15,
  },

  poojaName: {
    color: C.dark,
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '900',
  },

  description: {
    color: C.muted,
    fontSize: 13,
    lineHeight: 19,
    marginTop: 5,
  },

  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 9,
  },

  metaText: {
    color: C.muted,
    fontSize: 12,
    flex: 1,
  },

  // COMMON PRIMARY BUTTON

  button: {
    marginTop: 14,
    minHeight: 46,
    borderRadius: 13,
    backgroundColor: C.button,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
  },

  buttonText: {
    color: C.white,
    fontSize: 14,
    fontWeight: '900',
  },

  // LOADING / EMPTY STATE

  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 12,
  },

  helper: {
    color: C.muted,
    fontSize: 13,
  },

  empty: {
    color: C.muted,
    fontSize: 15,
    textAlign: 'center',
  },

  // RETRY BUTTON

  retry: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.button,
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 12,
  },

  retryText: {
    color: C.white,
    fontWeight: '800',
  },
});
