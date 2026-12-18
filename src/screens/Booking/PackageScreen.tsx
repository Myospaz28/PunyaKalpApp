// import React, { useEffect, useState } from 'react';

// import {
//   ActivityIndicator,
//   Alert,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';

// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { ChevronLeft, ChevronRight, CheckCircle } from 'lucide-react-native';

// import api from '../../services/api';
// import { Language } from '../../types/auth.types';
// import { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'PackageSelection'>;

// const C = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   dark: '#3D0C02',
//   cream: '#FFF9F5',
//   white: '#FFFFFF',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.12)',
//   gold: '#C8960C',
// };

// const translations = {
//   en: {
//     title: 'Select Package',
//     subtitle: 'Choose a package for your sacred pooja.',
//     loading: 'Loading packages...',
//     empty: 'No active packages available for this pooja.',
//     select: 'Continue',
//     selected: 'Selected',
//     back: 'Back to Pooja',
//     error: 'Unable to load packages.',
//     devotees: 'Devotees',
//     offer: 'Offer Price',
//   },
//   hi: {
//     title: 'पैकेज चुनें',
//     subtitle: 'अपनी पूजा के लिए पैकेज चुनें।',
//     loading: 'पैकेज लोड हो रहे हैं...',
//     empty: 'इस पूजा के लिए कोई सक्रिय पैकेज उपलब्ध नहीं है।',
//     select: 'आगे बढ़ें',
//     selected: 'चुना गया',
//     back: 'पूजा पर वापस जाएं',
//     error: 'पैकेज लोड नहीं हो सके।',
//     devotees: 'भक्त',
//     offer: 'ऑफर मूल्य',
//   },
//   mr: {
//     title: 'पॅकेज निवडा',
//     subtitle: 'तुमच्या पूजेसाठी पॅकेज निवडा.',
//     loading: 'पॅकेज लोड होत आहेत...',
//     empty: 'या पूजेसाठी कोणतेही सक्रिय पॅकेज उपलब्ध नाही.',
//     select: 'पुढे जा',
//     selected: 'निवडले',
//     back: 'पूजेकडे परत जा',
//     error: 'पॅकेज लोड करता आले नाही.',
//     devotees: 'भक्त',
//     offer: 'ऑफर किंमत',
//   },
// };

// export default function PackageScreen({ language, route, navigation }: Props) {
//   const t = translations[language];

//   const { selectedPooja } = route.params;

//   const [packages, setPackages] = useState<any[]>([]);
//   const [selectedPackage, setSelectedPackage] = useState<any>(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     loadPackages();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const loadPackages = async () => {
//     try {
//       setLoading(true);

//       const response = await api.get('/participate-puja');

//       const data = Array.isArray(response.data)
//         ? response.data
//         : response.data?.packages ?? [];

//       const filtered = data.filter((item: any) => {
//         const samePooja =
//           String(item.pooja_id) ===
//           String(selectedPooja.pooja_id ?? selectedPooja.id);

//         return samePooja && item.status === 'Active';
//       });

//       setPackages(filtered);
//     } catch (error: any) {
//       console.log('Package API error:', error?.response?.data || error);

//       Alert.alert('Error', t.error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getPrice = (item: any) => {
//     return Number(item.offer_price ?? item.actual_price ?? 0);
//   };

//   const getLocalized = (item: any, field: string) => {
//     if (language === 'en') return item[field] ?? '';

//     const suffix = language === 'hi' ? '_hi' : '_mr';

//     return item[`${field}${suffix}`] ?? item[field] ?? '';
//   };

//   const continueBooking = () => {
//     if (!selectedPackage) {
//       Alert.alert('Select Package', 'Please select a package to continue.');
//       return;
//     }

//     navigation.navigate('ChadhavaSelection', {
//       selectedPooja,
//       selectedPackage,
//     });
//   };

//   return (
//     <View style={styles.screen}>
//       <View style={styles.header}>
//         <Pressable
//           onPress={() => navigation.goBack()}
//           style={styles.backButton}
//         >
//           <ChevronLeft color={C.white} size={24} />
//         </Pressable>

//         <Text style={styles.headerTitle}>{t.title}</Text>

//         <Text style={styles.subtitle}>{t.subtitle}</Text>
//       </View>

//       {loading ? (
//         <View style={styles.center}>
//           <ActivityIndicator size="large" color={C.orange} />
//           <Text style={styles.loadingText}>{t.loading}</Text>
//         </View>
//       ) : (
//         <ScrollView
//           contentContainerStyle={styles.content}
//           showsVerticalScrollIndicator={false}
//         >
//           {packages.length === 0 ? (
//             <View style={styles.center}>
//               <Text style={styles.emptyText}>{t.empty}</Text>
//             </View>
//           ) : (
//             packages.map(item => {
//               const isSelected =
//                 selectedPackage?.package_id === item.package_id;

//               return (
//                 <Pressable
//                   key={String(item.package_id)}
//                   onPress={() => setSelectedPackage(item)}
//                   style={[
//                     styles.packageCard,
//                     isSelected && styles.selectedCard,
//                   ]}
//                 >
//                   <View style={styles.cardTop}>
//                     <View style={{ flex: 1 }}>
//                       <Text style={styles.packageName}>
//                         {getLocalized(item, 'package_name')}
//                       </Text>

//                       {!!getLocalized(item, 'badge') && (
//                         <Text style={styles.badge}>
//                           {getLocalized(item, 'badge')}
//                         </Text>
//                       )}
//                     </View>

//                     {isSelected && <CheckCircle color={C.orange} size={24} />}
//                   </View>

//                   {!!getLocalized(item, 'description') && (
//                     <Text style={styles.description}>
//                       {getLocalized(item, 'description')}
//                     </Text>
//                   )}

//                   <View style={styles.priceRow}>
//                     <View>
//                       <Text style={styles.priceLabel}>{t.offer}</Text>

//                       <Text style={styles.price}>
//                         ₹{getPrice(item).toLocaleString('en-IN')}
//                       </Text>
//                     </View>

//                     <Text style={styles.devotees}>
//                       {t.devotees}: {item.devotees ?? '1'}
//                     </Text>
//                   </View>

//                   {isSelected && (
//                     <Text style={styles.selectedText}>✓ {t.selected}</Text>
//                   )}
//                 </Pressable>
//               );
//             })
//           )}
//         </ScrollView>
//       )}

//       {!loading && packages.length > 0 && (
//         <View style={styles.footer}>
//           <Pressable onPress={continueBooking} style={styles.continueButton}>
//             <Text style={styles.continueText}>{t.select}</Text>
//             <ChevronRight color={C.white} size={20} />
//           </Pressable>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: {
//     flex: 1,
//     backgroundColor: C.cream,
//   },
//   header: {
//     backgroundColor: C.primary,
//     paddingHorizontal: 20,
//     paddingTop: 55,
//     paddingBottom: 25,
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     justifyContent: 'center',
//     marginBottom: 12,
//   },
//   headerTitle: {
//     color: C.white,
//     fontSize: 25,
//     fontWeight: '900',
//   },
//   subtitle: {
//     color: '#F7DDD2',
//     fontSize: 13,
//     marginTop: 7,
//   },
//   content: {
//     padding: 17,
//     paddingBottom: 30,
//   },
//   packageCard: {
//     backgroundColor: C.white,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 16,
//     padding: 17,
//     marginBottom: 15,
//   },
//   selectedCard: {
//     borderColor: C.orange,
//     borderWidth: 2,
//     backgroundColor: '#FFF5ED',
//   },
//   cardTop: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   packageName: {
//     color: C.dark,
//     fontSize: 17,
//     fontWeight: '900',
//   },
//   badge: {
//     color: C.orange,
//     fontSize: 11,
//     fontWeight: '800',
//     marginTop: 5,
//   },
//   description: {
//     color: C.muted,
//     fontSize: 12,
//     lineHeight: 19,
//     marginTop: 12,
//   },
//   priceRow: {
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     marginTop: 15,
//     paddingTop: 13,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   priceLabel: {
//     color: C.muted,
//     fontSize: 11,
//   },
//   price: {
//     color: C.primary,
//     fontSize: 21,
//     fontWeight: '900',
//     marginTop: 3,
//   },
//   devotees: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   selectedText: {
//     color: C.orange,
//     fontWeight: '800',
//     fontSize: 11,
//     marginTop: 12,
//   },
//   center: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     padding: 25,
//   },
//   loadingText: {
//     color: C.muted,
//     marginTop: 12,
//   },
//   emptyText: {
//     color: C.muted,
//     textAlign: 'center',
//     lineHeight: 21,
//   },
//   footer: {
//     padding: 16,
//     paddingBottom: 25,
//     backgroundColor: C.white,
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//   },
//   continueButton: {
//     backgroundColor: C.orange,
//     padding: 15,
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   continueText: {
//     color: C.white,
//     fontWeight: '900',
//     fontSize: 14,
//   },
// });

// import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { useFocusEffect } from '@react-navigation/native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import {
//   CalendarDays,
//   CheckCircle2,
//   ChevronRight,
//   Flower2,
//   MapPin,
//   Share2,
// } from 'lucide-react-native';

// import api from '../../services/api';
// import { Language } from '../../types/auth.types';
// import { BookingStackParamList } from '../../types/booking.types';
// import { useAuth } from '../../context/AuthContext';
// import AppHeader from '../../components/common/AppHeader';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'PackageSelection'>;

// type AnyRecord = Record<string, any>;

// const C = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   dark: '#3D0C02',
//   cream: '#FFF9F5',
//   white: '#FFFFFF',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.12)',
//   gold: '#C8960C',
//   pale: '#F5E0CC',
//   card: '#FFFBF7',
// };

// const translations = {
//   en: {
//     title: 'Select Package',
//     subtitle: 'Choose a package for your sacred pooja.',
//     loading: 'Loading packages...',
//     empty: 'No active packages available for this pooja.',
//     select: 'Select Puja Members',
//     selected: 'Selected',
//     error: 'Unable to load packages.',
//     devotees: 'Devotees',
//     offer: 'Offer Price',
//     location: 'Location not available',
//     date: 'Date will be announced',
//     login: 'Login',
//     package: 'Select Package',
//     noImage: 'Pooja image',
//     choose: 'Please select a package to continue.',
//   },
//   hi: {
//     title: 'पैकेज चुनें',
//     subtitle: 'अपनी पूजा के लिए पैकेज चुनें।',
//     loading: 'पैकेज लोड हो रहे हैं...',
//     empty: 'इस पूजा के लिए कोई सक्रिय पैकेज उपलब्ध नहीं है।',
//     select: 'पूजा सदस्य चुनें',
//     selected: 'चुना गया',
//     error: 'पैकेज लोड नहीं हो सके।',
//     devotees: 'भक्त',
//     offer: 'ऑफर मूल्य',
//     location: 'स्थान उपलब्ध नहीं',
//     date: 'तिथि की घोषणा जल्द होगी',
//     login: 'लॉगिन',
//     package: 'पैकेज चुनें',
//     noImage: 'पूजा की तस्वीर',
//     choose: 'आगे बढ़ने के लिए कृपया पैकेज चुनें।',
//   },
//   mr: {
//     title: 'पॅकेज निवडा',
//     subtitle: 'तुमच्या पूजेसाठी पॅकेज निवडा.',
//     loading: 'पॅकेज लोड होत आहेत...',
//     empty: 'या पूजेसाठी कोणतेही सक्रिय पॅकेज उपलब्ध नाही.',
//     select: 'पूजा सदस्य निवडा',
//     selected: 'निवडले',
//     error: 'पॅकेज लोड करता आले नाही.',
//     devotees: 'भक्त',
//     offer: 'ऑफर किंमत',
//     location: 'स्थान उपलब्ध नाही',
//     date: 'तारीख लवकरच जाहीर होईल',
//     login: 'लॉगिन',
//     package: 'पॅकेज निवडा',
//     noImage: 'पूजेचा फोटो',
//     choose: 'पुढे जाण्यासाठी कृपया पॅकेज निवडा.',
//   },
// };

// const getText = (value: any) => {
//   if (typeof value === 'string') return value.trim();
//   if (typeof value === 'number') return String(value);
//   return '';
// };

// const getPoojaImage = (pooja: AnyRecord): string | undefined => {
//   const candidates = [
//     pooja?.image_url,
//     pooja?.pooja_image,
//     pooja?.banner_image,
//     pooja?.thumbnail_url,
//     pooja?.image,
//     pooja?.photo,
//     pooja?.cover_image,
//     pooja?.banner,
//     pooja?.image?.url,
//     pooja?.pooja?.image_url,
//   ];

//   const found = candidates.find(
//     value => typeof value === 'string' && value.trim().length > 0,
//   );

//   if (!found) return undefined;
//   if (found.startsWith('http://') || found.startsWith('https://')) return found;
//   return found;
// };

// const getPoojaTitle = (pooja: AnyRecord) =>
//   getText(
//     pooja?.pooja_name ??
//       pooja?.title ??
//       pooja?.name ??
//       pooja?.pooja_title ??
//       'Pooja',
//   );

// const getPoojaDescription = (pooja: AnyRecord) =>
//   getText(
//     pooja?.description ?? pooja?.pooja_description ?? pooja?.short_description,
//   );

// const getPoojaLocation = (pooja: AnyRecord) =>
//   getText(
//     pooja?.location ?? pooja?.temple_name ?? pooja?.temple ?? pooja?.venue,
//   );

// const getPoojaDate = (pooja: AnyRecord) =>
//   getText(
//     pooja?.pooja_date ??
//       pooja?.event_date ??
//       pooja?.date ??
//       pooja?.booking_date,
//   );

// export default function PackageScreen({ language, route, navigation }: Props) {
//   const t = translations[language] ?? translations.en;
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth() as any;
//   const { selectedPooja } = route.params;

//   const [packages, setPackages] = useState<AnyRecord[]>([]);
//   const [selectedPackage, setSelectedPackage] = useState<AnyRecord | null>(
//     null,
//   );
//   const [loading, setLoading] = useState(true);
//   const [imageFailed, setImageFailed] = useState(false);

//   const pooja = selectedPooja as AnyRecord;
//   const imageUri = useMemo(() => getPoojaImage(pooja), [pooja]);
//   const poojaTitle = getPoojaTitle(pooja);
//   const poojaDescription = getPoojaDescription(pooja);
//   const poojaLocation = getPoojaLocation(pooja) || t.location;
//   const poojaDate = getPoojaDate(pooja) || t.date;

//   // PackageSelection is nested under the Pooja tab stack. Hide the parent
//   // bottom tab bar while this screen is focused, then restore it on exit.
//   useFocusEffect(
//     useCallback(() => {
//       const parent = navigation.getParent();
//       parent?.setOptions({ tabBarStyle: { display: 'none' } });

//       return () => {
//         parent?.setOptions({ tabBarStyle: undefined });
//       };
//     }, [navigation]),
//   );

//   useEffect(() => {
//     loadPackages();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const loadPackages = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get('/participate-puja');
//       const data = Array.isArray(response.data)
//         ? response.data
//         : response.data?.packages ?? [];

//       const poojaId = pooja?.pooja_id ?? pooja?.id;
//       const filtered = data.filter((item: AnyRecord) => {
//         const samePooja = String(item.pooja_id) === String(poojaId);
//         return samePooja && String(item.status).toLowerCase() === 'active';
//       });

//       setPackages(filtered);
//     } catch (error: any) {
//       console.log('Package API error:', error?.response?.data || error);
//       Alert.alert('Error', t.error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getPrice = (item: AnyRecord) =>
//     Number(item.offer_price ?? item.actual_price ?? 0);

//   const getLocalized = (item: AnyRecord, field: string) => {
//     if (language === 'en') return item[field] ?? '';
//     const suffix = language === 'hi' ? '_hi' : '_mr';
//     return item[`${field}${suffix}`] ?? item[field] ?? '';
//   };

//   const openLogin = () => {
//     // Login should be registered in the root stack, not inside the tab bar.
//     const rootNavigation =
//       navigation.getParent()?.getParent() ?? navigation.getParent();
//     (rootNavigation as any)?.navigate('Login');
//   };

//   const continueBooking = () => {
//     if (!selectedPackage) {
//       Alert.alert(t.title, t.choose);
//       return;
//     }

//     navigation.navigate('ChadhavaSelection', {
//       selectedPooja,
//       selectedPackage,
//     });
//   };

//   const formatDate = (value: string) => {
//     if (!value || value === t.date) return value;
//     const parsed = new Date(value);
//     if (Number.isNaN(parsed.getTime())) return value;
//     return parsed.toLocaleDateString(
//       language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN',
//       { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' },
//     );
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="dark-content" />

//       <AppHeader
//         isLoggedIn={!!user}
//         onMenuPress={() => {}}
//         onBackPress={() => navigation.goBack()}
//         showBackButton
//         onLoginPress={openLogin}
//         onProfilePress={() =>
//           (navigation.getParent()?.getParent() as any)?.navigate('Profile')
//         }
//         onBrandPress={() => navigation.popToTop()}
//       />

//       <ScrollView
//         style={styles.scroll}
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.hero}>
//           {imageUri && !imageFailed ? (
//             <Image
//               source={{ uri: imageUri }}
//               style={styles.heroImage}
//               resizeMode="cover"
//               onError={() => setImageFailed(true)}
//             />
//           ) : (
//             <View style={styles.imageFallback}>
//               <Flower2 color={C.gold} size={54} />
//               <Text style={styles.imageFallbackText}>{t.noImage}</Text>
//             </View>
//           )}
//           <View style={styles.heroShade} />
//           <View style={styles.heroCaption}>
//             <Text style={styles.heroCaptionTitle} numberOfLines={2}>
//               {poojaTitle}
//             </Text>
//             {!!poojaLocation && (
//               <View style={styles.heroLocation}>
//                 <MapPin color={C.white} size={15} />
//                 <Text style={styles.heroLocationText} numberOfLines={2}>
//                   {poojaLocation}
//                 </Text>
//               </View>
//             )}
//           </View>
//         </View>

//         <View style={styles.details}>
//           <View style={styles.eyebrow}>
//             <Text style={styles.eyebrowText}>✦ {t.package}</Text>
//           </View>

//           <View style={styles.titleRow}>
//             <Text style={styles.poojaTitle}>{poojaTitle}</Text>
//             <Pressable
//               style={styles.shareButton}
//               onPress={() => Alert.alert('PunyaKalp', poojaTitle)}
//               hitSlop={8}
//             >
//               <Share2 color={C.dark} size={23} />
//             </Pressable>
//           </View>

//           {!!poojaDescription && (
//             <Text style={styles.poojaDescription}>{poojaDescription}</Text>
//           )}

//           <View style={styles.infoPanel}>
//             <View style={styles.infoRow}>
//               <MapPin color={C.dark} size={21} />
//               <Text style={styles.infoText}>{poojaLocation}</Text>
//             </View>
//             <View style={styles.infoRow}>
//               <CalendarDays color={C.dark} size={21} />
//               <Text style={styles.infoText}>{formatDate(poojaDate)}</Text>
//             </View>
//           </View>

//           <Text style={styles.sectionTitle}>{t.title}</Text>
//           <Text style={styles.sectionSubtitle}>{t.subtitle}</Text>

//           {loading ? (
//             <View style={styles.loadingBox}>
//               <ActivityIndicator size="large" color={C.orange} />
//               <Text style={styles.loadingText}>{t.loading}</Text>
//             </View>
//           ) : packages.length === 0 ? (
//             <View style={styles.emptyBox}>
//               <Text style={styles.emptyText}>{t.empty}</Text>
//             </View>
//           ) : (
//             packages.map((item, index) => {
//               const isSelected =
//                 String(selectedPackage?.package_id) === String(item.package_id);

//               return (
//                 <Pressable
//                   key={String(item.package_id ?? index)}
//                   onPress={() => setSelectedPackage(item)}
//                   style={[
//                     styles.packageCard,
//                     isSelected && styles.selectedCard,
//                   ]}
//                 >
//                   <View style={styles.cardTop}>
//                     <View style={styles.packageNameWrap}>
//                       <Text style={styles.packageName}>
//                         {getLocalized(item, 'package_name')}
//                       </Text>
//                       {!!getLocalized(item, 'badge') && (
//                         <Text style={styles.badge}>
//                           {getLocalized(item, 'badge')}
//                         </Text>
//                       )}
//                     </View>
//                     {isSelected && <CheckCircle2 color={C.primary} size={24} />}
//                   </View>

//                   {!!getLocalized(item, 'description') && (
//                     <Text style={styles.packageDescription}>
//                       {getLocalized(item, 'description')}
//                     </Text>
//                   )}

//                   <View style={styles.priceRow}>
//                     <View>
//                       <Text style={styles.priceLabel}>{t.offer}</Text>
//                       <Text style={styles.price}>
//                         ₹{getPrice(item).toLocaleString('en-IN')}
//                       </Text>
//                     </View>
//                     <Text style={styles.devotees}>
//                       {t.devotees}: {item.devotees ?? '1'}
//                     </Text>
//                   </View>

//                   {isSelected && (
//                     <Text style={styles.selectedText}>✓ {t.selected}</Text>
//                   )}
//                 </Pressable>
//               );
//             })
//           )}
//         </View>
//       </ScrollView>

//       {!loading && packages.length > 0 && (
//         <View
//           style={[
//             styles.footer,
//             { paddingBottom: Math.max(insets.bottom, 12) },
//           ]}
//         >
//           <Pressable
//             onPress={continueBooking}
//             style={({ pressed }) => [
//               styles.continueButton,
//               pressed && styles.continueButtonPressed,
//             ]}
//           >
//             <Text style={styles.continueText}>{t.select}</Text>
//             <ChevronRight color={C.white} size={22} />
//           </Pressable>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: {
//     flex: 1,
//     backgroundColor: C.white,
//   },
//   scroll: {
//     flex: 1,
//   },
//   scrollContent: {
//     paddingBottom: 18,
//   },
//   hero: {
//     width: '100%',
//     height: 300,
//     backgroundColor: C.pale,
//     overflow: 'hidden',
//     position: 'relative',
//   },
//   heroImage: {
//     width: '100%',
//     height: '100%',
//     position: 'absolute',
//   },
//   imageFallback: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: C.pale,
//   },
//   imageFallbackText: {
//     color: C.muted,
//     marginTop: 9,
//     fontSize: 13,
//     fontWeight: '600',
//   },
//   heroShade: {
//     ...StyleSheet.absoluteFill,
//     backgroundColor: 'rgba(0,0,0,0.12)',
//   },
//   heroCaption: {
//     position: 'absolute',
//     left: 18,
//     right: 18,
//     bottom: 18,
//   },
//   heroCaptionTitle: {
//     color: C.white,
//     fontSize: 20,
//     lineHeight: 26,
//     fontWeight: '900',
//     textShadowColor: 'rgba(0,0,0,0.6)',
//     textShadowRadius: 6,
//     textShadowOffset: { width: 0, height: 1 },
//     fontFamily: 'sans-serif',
//   },
//   heroLocation: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 7,
//     gap: 5,
//   },
//   heroLocationText: {
//     flex: 1,
//     color: C.white,
//     fontSize: 12,
//     fontWeight: '700',
//     textShadowColor: 'rgba(0,0,0,0.65)',
//     textShadowRadius: 4,
//   },
//   details: {
//     paddingHorizontal: 17,
//     paddingTop: 17,
//   },
//   eyebrow: {
//     alignSelf: 'flex-start',
//     backgroundColor: C.cream,
//     borderRadius: 18,
//     paddingHorizontal: 11,
//     paddingVertical: 6,
//     marginBottom: 12,
//   },
//   eyebrowText: {
//     color: C.orange,
//     fontSize: 11,
//     fontWeight: '800',
//     fontFamily: 'sans-serif',
//   },
//   titleRow: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//   },
//   poojaTitle: {
//     flex: 1,
//     color: '#202020',
//     fontSize: 22,
//     lineHeight: 29,
//     fontWeight: '800',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.35,
//   },
//   shareButton: {
//     padding: 4,
//     marginLeft: 8,
//   },
//   poojaDescription: {
//     color: C.orange,
//     fontSize: 15,
//     lineHeight: 23,
//     fontWeight: '500',
//     marginTop: 13,
//     paddingTop: 12,
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     fontFamily: 'sans-serif',
//   },
//   infoPanel: {
//     backgroundColor: '#F7F5F4',
//     borderRadius: 15,
//     paddingHorizontal: 15,
//     paddingVertical: 13,
//     marginTop: 17,
//     gap: 13,
//   },
//   infoRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   infoText: {
//     flex: 1,
//     color: '#292929',
//     fontSize: 15,
//     lineHeight: 21,
//     fontWeight: '500',
//     fontFamily: 'sans-serif',
//   },
//   sectionTitle: {
//     color: '#202020',
//     fontSize: 22,
//     lineHeight: 29,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     marginTop: 23,
//   },
//   sectionSubtitle: {
//     color: C.muted,
//     fontSize: 13,
//     lineHeight: 19,
//     marginTop: 4,
//     marginBottom: 13,
//     fontFamily: 'sans-serif',
//   },
//   loadingBox: {
//     minHeight: 150,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   loadingText: {
//     color: C.muted,
//     marginTop: 10,
//     fontSize: 13,
//   },
//   emptyBox: {
//     padding: 20,
//     backgroundColor: C.cream,
//     borderRadius: 14,
//     marginBottom: 12,
//   },
//   emptyText: {
//     color: C.muted,
//     textAlign: 'center',
//     fontSize: 13,
//     lineHeight: 20,
//   },
//   packageCard: {
//     backgroundColor: C.card,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 15,
//     padding: 15,
//     marginBottom: 12,
//   },
//   selectedCard: {
//     borderColor: C.primary,
//     borderWidth: 1.8,
//     backgroundColor: '#FFF7F3',
//   },
//   cardTop: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   packageNameWrap: {
//     flex: 1,
//   },
//   packageName: {
//     color: C.dark,
//     fontSize: 18,
//     lineHeight: 25,
//     fontWeight: '800',
//     fontFamily: 'sans-serif',
//   },
//   badge: {
//     color: C.orange,
//     fontSize: 11,
//     fontWeight: '800',
//     marginTop: 5,
//   },
//   packageDescription: {
//     color: C.muted,
//     fontSize: 14,
//     lineHeight: 21,
//     marginTop: 10,
//     fontFamily: 'sans-serif',
//   },
//   priceRow: {
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     marginTop: 13,
//     paddingTop: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   priceLabel: {
//     color: C.muted,
//     fontSize: 11,
//   },
//   price: {
//     color: C.primary,
//     fontSize: 21,
//     fontWeight: '900',
//     marginTop: 3,
//     fontFamily: 'sans-serif',
//   },
//   devotees: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   selectedText: {
//     color: C.primary,
//     fontWeight: '800',
//     fontSize: 11,
//     marginTop: 10,
//   },
//   footer: {
//     paddingHorizontal: 15,
//     paddingTop: 10,
//     backgroundColor: C.white,
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     elevation: 10,
//     shadowColor: '#000',
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: -3 },
//   },
//   continueButton: {
//     minHeight: 54,
//     backgroundColor: C.primary,
//     paddingHorizontal: 16,
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   continueButtonPressed: {
//     opacity: 0.88,
//     transform: [{ scale: 0.99 }],
//   },
//   continueText: {
//     color: C.white,
//     fontWeight: '900',
//     fontSize: 16,
//     fontFamily: 'sans-serif',
//   },
// });

// import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { useFocusEffect } from '@react-navigation/native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import {
//   CalendarDays,
//   CheckCircle2,
//   ChevronRight,
//   Flower2,
//   MapPin,
//   Share2,
// } from 'lucide-react-native';

// import api from '../../services/api';
// import { Language } from '../../types/auth.types';
// import { BookingStackParamList } from '../../types/booking.types';
// import { useAuth } from '../../context/AuthContext';
// import AppHeader from '../../components/common/AppHeader';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'PackageSelection'>;

// type AnyRecord = Record<string, any>;

// const C = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   dark: '#3D0C02',
//   cream: '#FFF9F5',
//   white: '#FFFFFF',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.12)',
//   gold: '#C8960C',
//   pale: '#F5E0CC',
//   card: '#FFFBF7',
// };

// const translations = {
//   en: {
//     title: 'Select Package',
//     subtitle: 'Choose a package for your sacred pooja.',
//     loading: 'Loading packages...',
//     empty: 'No active packages available for this pooja.',
//     select: 'Select Puja Members',
//     selected: 'Selected',
//     error: 'Unable to load packages.',
//     devotees: 'Devotees',
//     offer: 'Offer Price',
//     location: 'Location not available',
//     date: 'Date will be announced',
//     login: 'Login',
//     package: 'Select Package',
//     noImage: 'Pooja image',
//     choose: 'Please select a package to continue.',
//   },
//   hi: {
//     title: 'पैकेज चुनें',
//     subtitle: 'अपनी पूजा के लिए पैकेज चुनें।',
//     loading: 'पैकेज लोड हो रहे हैं...',
//     empty: 'इस पूजा के लिए कोई सक्रिय पैकेज उपलब्ध नहीं है।',
//     select: 'पूजा सदस्य चुनें',
//     selected: 'चुना गया',
//     error: 'पैकेज लोड नहीं हो सके।',
//     devotees: 'भक्त',
//     offer: 'ऑफर मूल्य',
//     location: 'स्थान उपलब्ध नहीं',
//     date: 'तिथि की घोषणा जल्द होगी',
//     login: 'लॉगिन',
//     package: 'पैकेज चुनें',
//     noImage: 'पूजा की तस्वीर',
//     choose: 'आगे बढ़ने के लिए कृपया पैकेज चुनें।',
//   },
//   mr: {
//     title: 'पॅकेज निवडा',
//     subtitle: 'तुमच्या पूजेसाठी पॅकेज निवडा.',
//     loading: 'पॅकेज लोड होत आहेत...',
//     empty: 'या पूजेसाठी कोणतेही सक्रिय पॅकेज उपलब्ध नाही.',
//     select: 'पूजा सदस्य निवडा',
//     selected: 'निवडले',
//     error: 'पॅकेज लोड करता आले नाही.',
//     devotees: 'भक्त',
//     offer: 'ऑफर किंमत',
//     location: 'स्थान उपलब्ध नाही',
//     date: 'तारीख लवकरच जाहीर होईल',
//     login: 'लॉगिन',
//     package: 'पॅकेज निवडा',
//     noImage: 'पूजेचा फोटो',
//     choose: 'पुढे जाण्यासाठी कृपया पॅकेज निवडा.',
//   },
// };

// const getText = (value: any) => {
//   if (typeof value === 'string') return value.trim();
//   if (typeof value === 'number') return String(value);
//   return '';
// };

// /**
//  * PoojaScreen stores relative image paths as absolute URLs before rendering.
//  * Apply the same URL resolution here so the package detail uses the exact
//  * image served by the pooja API.
//  */
// const getServerOrigin = () => {
//   const baseURL = api.defaults.baseURL ?? '';
//   return baseURL.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
// };

// const resolveImage = (value: any): string => {
//   if (typeof value !== 'string' || !value.trim()) return '';
//   const path = value.trim();

//   if (/^https?:\/\//i.test(path)) return path;
//   if (path.startsWith('//')) return `https:${path}`;

//   const origin = getServerOrigin();
//   if (!origin) return path;

//   return `${origin}/${path.replace(/^\/+/, '')}`;
// };

// const getPoojaImage = (pooja: AnyRecord): string => {
//   const candidates = [
//     pooja?.image_url,
//     pooja?.image,
//     pooja?.pooja_image,
//     pooja?.banner_image,
//     pooja?.thumbnail_url,
//     pooja?.photo,
//     pooja?.cover_image,
//     pooja?.banner,
//     pooja?.image?.url,
//     pooja?.pooja?.image_url,
//   ];

//   const imageValue = candidates.find(
//     value => typeof value === 'string' && value.trim().length > 0,
//   );

//   return resolveImage(imageValue);
// };

// const getPoojaTitle = (pooja: AnyRecord) =>
//   getText(
//     pooja?.name ??
//       pooja?.pooja_name ??
//       pooja?.title ??
//       pooja?.pooja_title ??
//       'Pooja',
//   );

// const getPoojaDescription = (pooja: AnyRecord) =>
//   getText(
//     pooja?.description ??
//       pooja?.desc ??
//       pooja?.pooja_description ??
//       pooja?.short_description,
//   );

// const getPoojaLocation = (pooja: AnyRecord) =>
//   getText(
//     pooja?.mandir_details ??
//       pooja?.location ??
//       pooja?.temple_name ??
//       pooja?.temple ??
//       pooja?.venue ??
//       pooja?.address,
//   );

// const getPoojaDate = (pooja: AnyRecord) =>
//   getText(
//     pooja?.pooja_date ??
//       pooja?.event_date ??
//       pooja?.date ??
//       pooja?.booking_date,
//   );

// export default function PackageScreen({ language, route, navigation }: Props) {
//   const t = translations[language] ?? translations.en;
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth() as any;
//   const { selectedPooja } = route.params;

//   const [packages, setPackages] = useState<AnyRecord[]>([]);
//   const [selectedPackage, setSelectedPackage] = useState<AnyRecord | null>(
//     null,
//   );
//   const [loading, setLoading] = useState(true);
//   const [imageFailed, setImageFailed] = useState(false);

//   const pooja = selectedPooja as AnyRecord;
//   const imageUri = useMemo(() => getPoojaImage(pooja), [pooja]);
//   const poojaTitle = getPoojaTitle(pooja);
//   const poojaDescription = getPoojaDescription(pooja);
//   const poojaLocation = getPoojaLocation(pooja) || t.location;
//   const poojaDate = getPoojaDate(pooja) || t.date;

//   // PackageSelection is nested under the Pooja tab stack. Hide the parent
//   // bottom tab bar while this screen is focused, then restore it on exit.
//   useFocusEffect(
//     useCallback(() => {
//       // The screen is nested in a stack inside the Pooja bottom-tab.
//       // Walk up the navigator tree; tabBarStyle is ignored by stack navigators
//       // and applied by the tab navigator wherever it is in the tree.
//       const parents: any[] = [];
//       let parent = navigation.getParent();

//       while (parent) {
//         parents.push(parent);
//         parent = parent.getParent?.();
//       }

//       parents.forEach(parentNavigator => {
//         parentNavigator.setOptions?.({
//           tabBarStyle: { display: 'none' },
//         });
//       });

//       return () => {
//         parents.forEach(parentNavigator => {
//           parentNavigator.setOptions?.({ tabBarStyle: undefined });
//         });
//       };
//     }, [navigation]),
//   );

//   useEffect(() => {
//     loadPackages();
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, []);

//   const loadPackages = async () => {
//     try {
//       setLoading(true);
//       const response = await api.get('/participate-puja');
//       const data = Array.isArray(response.data)
//         ? response.data
//         : response.data?.packages ?? [];

//       const poojaId = pooja?.pooja_id ?? pooja?.id;
//       const filtered = data.filter((item: AnyRecord) => {
//         const samePooja = String(item.pooja_id) === String(poojaId);
//         return samePooja && String(item.status).toLowerCase() === 'active';
//       });

//       setPackages(filtered);
//     } catch (error: any) {
//       console.log('Package API error:', error?.response?.data || error);
//       Alert.alert('Error', t.error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const getPrice = (item: AnyRecord) =>
//     Number(item.offer_price ?? item.actual_price ?? 0);

//   const getLocalized = (item: AnyRecord, field: string) => {
//     if (language === 'en') return item[field] ?? '';
//     const suffix = language === 'hi' ? '_hi' : '_mr';
//     return item[`${field}${suffix}`] ?? item[field] ?? '';
//   };

//   // Match the working PoojaScreen auth route: Login is nested in Auth.
//   const openLogin = () => {
//     (navigation as any).navigate('Auth', { screen: 'Login' });
//   };

//   const continueBooking = () => {
//     if (!selectedPackage) {
//       Alert.alert(t.title, t.choose);
//       return;
//     }

//     navigation.navigate('ChadhavaSelection', {
//       selectedPooja,
//       selectedPackage,
//     });
//   };

//   const formatDate = (value: string) => {
//     if (!value || value === t.date) return value;
//     const parsed = new Date(value);
//     if (Number.isNaN(parsed.getTime())) return value;
//     return parsed.toLocaleDateString(
//       language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN',
//       { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' },
//     );
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="dark-content" />

//       <AppHeader
//         isLoggedIn={!!user}
//         onMenuPress={() => {}}
//         onBackPress={() => navigation.goBack()}
//         showBackButton
//         onLoginPress={openLogin}
//         onProfilePress={() =>
//           (navigation.getParent()?.getParent() as any)?.navigate('Profile')
//         }
//         onBrandPress={() => navigation.popToTop()}
//       />

//       <ScrollView
//         style={styles.scroll}
//         contentContainerStyle={styles.scrollContent}
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.hero}>
//           {imageUri && !imageFailed ? (
//             <Image
//               source={{ uri: imageUri }}
//               style={styles.heroImage}
//               resizeMode="cover"
//               onError={() => setImageFailed(true)}
//             />
//           ) : (
//             <View style={styles.imageFallback}>
//               <Flower2 color={C.gold} size={54} />
//               <Text style={styles.imageFallbackText}>{t.noImage}</Text>
//             </View>
//           )}
//           <View style={styles.heroShade} />
//           <View style={styles.heroCaption}>
//             <Text style={styles.heroCaptionTitle} numberOfLines={2}>
//               {poojaTitle}
//             </Text>
//             {!!poojaLocation && (
//               <View style={styles.heroLocation}>
//                 <MapPin color={C.white} size={15} />
//                 <Text style={styles.heroLocationText} numberOfLines={2}>
//                   {poojaLocation}
//                 </Text>
//               </View>
//             )}
//           </View>
//         </View>

//         <View style={styles.details}>
//           <View style={styles.eyebrow}>
//             <Text style={styles.eyebrowText}>✦ {t.package}</Text>
//           </View>

//           <View style={styles.titleRow}>
//             <Text style={styles.poojaTitle}>{poojaTitle}</Text>
//             <Pressable
//               style={styles.shareButton}
//               onPress={() => Alert.alert('PunyaKalp', poojaTitle)}
//               hitSlop={8}
//             >
//               <Share2 color={C.dark} size={23} />
//             </Pressable>
//           </View>

//           {!!poojaDescription && (
//             <Text style={styles.poojaDescription}>{poojaDescription}</Text>
//           )}

//           <View style={styles.infoPanel}>
//             <View style={styles.infoRow}>
//               <MapPin color={C.dark} size={21} />
//               <Text style={styles.infoText}>{poojaLocation}</Text>
//             </View>
//             <View style={styles.infoRow}>
//               <CalendarDays color={C.dark} size={21} />
//               <Text style={styles.infoText}>{formatDate(poojaDate)}</Text>
//             </View>
//           </View>

//           <Text style={styles.sectionTitle}>{t.title}</Text>
//           <Text style={styles.sectionSubtitle}>{t.subtitle}</Text>

//           {loading ? (
//             <View style={styles.loadingBox}>
//               <ActivityIndicator size="large" color={C.orange} />
//               <Text style={styles.loadingText}>{t.loading}</Text>
//             </View>
//           ) : packages.length === 0 ? (
//             <View style={styles.emptyBox}>
//               <Text style={styles.emptyText}>{t.empty}</Text>
//             </View>
//           ) : (
//             packages.map((item, index) => {
//               const isSelected =
//                 String(selectedPackage?.package_id) === String(item.package_id);

//               return (
//                 <Pressable
//                   key={String(item.package_id ?? index)}
//                   onPress={() => setSelectedPackage(item)}
//                   style={[
//                     styles.packageCard,
//                     isSelected && styles.selectedCard,
//                   ]}
//                 >
//                   <View style={styles.cardTop}>
//                     <View style={styles.packageNameWrap}>
//                       <Text style={styles.packageName}>
//                         {getLocalized(item, 'package_name')}
//                       </Text>
//                       {!!getLocalized(item, 'badge') && (
//                         <Text style={styles.badge}>
//                           {getLocalized(item, 'badge')}
//                         </Text>
//                       )}
//                     </View>
//                     {isSelected && <CheckCircle2 color={C.primary} size={24} />}
//                   </View>

//                   {!!getLocalized(item, 'description') && (
//                     <Text style={styles.packageDescription}>
//                       {getLocalized(item, 'description')}
//                     </Text>
//                   )}

//                   <View style={styles.priceRow}>
//                     <View>
//                       <Text style={styles.priceLabel}>{t.offer}</Text>
//                       <Text style={styles.price}>
//                         ₹{getPrice(item).toLocaleString('en-IN')}
//                       </Text>
//                     </View>
//                     <Text style={styles.devotees}>
//                       {t.devotees}: {item.devotees ?? '1'}
//                     </Text>
//                   </View>

//                   {isSelected && (
//                     <Text style={styles.selectedText}>✓ {t.selected}</Text>
//                   )}
//                 </Pressable>
//               );
//             })
//           )}
//         </View>
//       </ScrollView>

//       {!loading && packages.length > 0 && (
//         <View
//           style={[
//             styles.footer,
//             { paddingBottom: Math.max(insets.bottom, 12) },
//           ]}
//         >
//           <Pressable
//             onPress={continueBooking}
//             style={({ pressed }) => [
//               styles.continueButton,
//               pressed && styles.continueButtonPressed,
//             ]}
//           >
//             <Text style={styles.continueText}>{t.select}</Text>
//             <ChevronRight color={C.white} size={22} />
//           </Pressable>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: {
//     flex: 1,
//     backgroundColor: C.white,
//   },
//   scroll: {
//     flex: 1,
//   },
//   scrollContent: {
//     paddingBottom: 18,
//   },
//   hero: {
//     width: '100%',
//     height: 300,
//     backgroundColor: C.pale,
//     overflow: 'hidden',
//     position: 'relative',
//   },
//   heroImage: {
//     width: '100%',
//     height: '100%',
//     position: 'absolute',
//   },
//   imageFallback: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: C.pale,
//   },
//   imageFallbackText: {
//     color: C.muted,
//     marginTop: 9,
//     fontSize: 13,
//     fontWeight: '600',
//   },
//   heroShade: {
//     ...StyleSheet.absoluteFill,
//     backgroundColor: 'rgba(0,0,0,0.12)',
//   },
//   heroCaption: {
//     position: 'absolute',
//     left: 18,
//     right: 18,
//     bottom: 18,
//   },
//   heroCaptionTitle: {
//     color: C.white,
//     fontSize: 20,
//     lineHeight: 26,
//     fontWeight: '900',
//     textShadowColor: 'rgba(0,0,0,0.6)',
//     textShadowRadius: 6,
//     textShadowOffset: { width: 0, height: 1 },
//     fontFamily: 'sans-serif',
//   },
//   heroLocation: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     marginTop: 7,
//     gap: 5,
//   },
//   heroLocationText: {
//     flex: 1,
//     color: C.white,
//     fontSize: 12,
//     fontWeight: '700',
//     textShadowColor: 'rgba(0,0,0,0.65)',
//     textShadowRadius: 4,
//   },
//   details: {
//     paddingHorizontal: 17,
//     paddingTop: 17,
//   },
//   eyebrow: {
//     alignSelf: 'flex-start',
//     backgroundColor: C.cream,
//     borderRadius: 18,
//     paddingHorizontal: 11,
//     paddingVertical: 6,
//     marginBottom: 12,
//   },
//   eyebrowText: {
//     color: C.orange,
//     fontSize: 11,
//     fontWeight: '800',
//     fontFamily: 'sans-serif',
//   },
//   titleRow: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//   },
//   poojaTitle: {
//     flex: 1,
//     color: '#202020',
//     fontSize: 22,
//     lineHeight: 29,
//     fontWeight: '800',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.35,
//   },
//   shareButton: {
//     padding: 4,
//     marginLeft: 8,
//   },
//   poojaDescription: {
//     color: C.orange,
//     fontSize: 15,
//     lineHeight: 23,
//     fontWeight: '500',
//     marginTop: 13,
//     paddingTop: 12,
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     fontFamily: 'sans-serif',
//   },
//   infoPanel: {
//     backgroundColor: '#F7F5F4',
//     borderRadius: 15,
//     paddingHorizontal: 15,
//     paddingVertical: 13,
//     marginTop: 17,
//     gap: 13,
//   },
//   infoRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },
//   infoText: {
//     flex: 1,
//     color: '#292929',
//     fontSize: 15,
//     lineHeight: 21,
//     fontWeight: '500',
//     fontFamily: 'sans-serif',
//   },
//   sectionTitle: {
//     color: '#202020',
//     fontSize: 22,
//     lineHeight: 29,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     marginTop: 23,
//   },
//   sectionSubtitle: {
//     color: C.muted,
//     fontSize: 13,
//     lineHeight: 19,
//     marginTop: 4,
//     marginBottom: 13,
//     fontFamily: 'sans-serif',
//   },
//   loadingBox: {
//     minHeight: 150,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   loadingText: {
//     color: C.muted,
//     marginTop: 10,
//     fontSize: 13,
//   },
//   emptyBox: {
//     padding: 20,
//     backgroundColor: C.cream,
//     borderRadius: 14,
//     marginBottom: 12,
//   },
//   emptyText: {
//     color: C.muted,
//     textAlign: 'center',
//     fontSize: 13,
//     lineHeight: 20,
//   },
//   packageCard: {
//     backgroundColor: C.card,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 15,
//     padding: 15,
//     marginBottom: 12,
//   },
//   selectedCard: {
//     borderColor: C.primary,
//     borderWidth: 1.8,
//     backgroundColor: '#FFF7F3',
//   },
//   cardTop: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   packageNameWrap: {
//     flex: 1,
//   },
//   packageName: {
//     color: C.dark,
//     fontSize: 18,
//     lineHeight: 25,
//     fontWeight: '800',
//     fontFamily: 'sans-serif',
//   },
//   badge: {
//     color: C.orange,
//     fontSize: 11,
//     fontWeight: '800',
//     marginTop: 5,
//   },
//   packageDescription: {
//     color: C.muted,
//     fontSize: 14,
//     lineHeight: 21,
//     marginTop: 10,
//     fontFamily: 'sans-serif',
//   },
//   priceRow: {
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     marginTop: 13,
//     paddingTop: 12,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   priceLabel: {
//     color: C.muted,
//     fontSize: 11,
//   },
//   price: {
//     color: C.primary,
//     fontSize: 21,
//     fontWeight: '900',
//     marginTop: 3,
//     fontFamily: 'sans-serif',
//   },
//   devotees: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   selectedText: {
//     color: C.primary,
//     fontWeight: '800',
//     fontSize: 11,
//     marginTop: 10,
//   },
//   footer: {
//     paddingHorizontal: 15,
//     paddingTop: 10,
//     backgroundColor: C.white,
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     elevation: 10,
//     shadowColor: '#000',
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: -3 },
//   },
//   continueButton: {
//     minHeight: 54,
//     backgroundColor: C.primary,
//     paddingHorizontal: 16,
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   continueButtonPressed: {
//     opacity: 0.88,
//     transform: [{ scale: 0.99 }],
//   },
//   continueText: {
//     color: C.white,
//     fontWeight: '900',
//     fontSize: 16,
//     fontFamily: 'sans-serif',
//   },
// });

import React, { useEffect, useMemo, useState } from 'react';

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

import { NativeStackScreenProps } from '@react-navigation/native-stack';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Flower2,
  MapPin,
  Share2,
} from 'lucide-react-native';

import api from '../../services/api';

import { Language } from '../../types/auth.types';

import { BookingStackParamList } from '../../types/booking.types';

import { useAuth } from '../../context/AuthContext';

import AppHeader from '../../components/common/AppHeader';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'PackageSelection'>;

type AnyRecord = Record<string, any>;

const C = {
  primary: '#8B1A1A',

  orange: '#E8620A',

  dark: '#3D0C02',

  cream: '#FFF9F5',

  white: '#FFFFFF',

  muted: '#80675B',

  border: 'rgba(61,12,2,0.12)',

  gold: '#C8960C',

  pale: '#F5E0CC',

  card: '#FFFBF7',
};

const translations = {
  en: {
    title: 'Select Package',

    subtitle: 'Choose a package for your sacred pooja.',

    loading: 'Loading packages...',

    empty: 'No active packages available for this pooja.',

    select: 'Select Puja Members',

    selected: 'Selected',

    error: 'Unable to load packages.',

    devotees: 'Devotees',

    offer: 'Offer Price',

    location: 'Location not available',

    date: 'Date will be announced',

    login: 'Login',

    package: 'Select Package',

    noImage: 'Pooja image',

    choose: 'Please select a package to continue.',
  },

  hi: {
    title: 'पैकेज चुनें',

    subtitle: 'अपनी पूजा के लिए पैकेज चुनें।',

    loading: 'पैकेज लोड हो रहे हैं...',

    empty: 'इस पूजा के लिए कोई सक्रिय पैकेज उपलब्ध नहीं है।',

    select: 'पूजा सदस्य चुनें',

    selected: 'चुना गया',

    error: 'पैकेज लोड नहीं हो सके।',

    devotees: 'भक्त',

    offer: 'ऑफर मूल्य',

    location: 'स्थान उपलब्ध नहीं',

    date: 'तिथि की घोषणा जल्द होगी',

    login: 'लॉगिन',

    package: 'पैकेज चुनें',

    noImage: 'पूजा की तस्वीर',

    choose: 'आगे बढ़ने के लिए कृपया पैकेज चुनें।',
  },

  mr: {
    title: 'पॅकेज निवडा',

    subtitle: 'तुमच्या पूजेसाठी पॅकेज निवडा.',

    loading: 'पॅकेज लोड होत आहेत...',

    empty: 'या पूजेसाठी कोणतेही सक्रिय पॅकेज उपलब्ध नाही.',

    select: 'पूजा सदस्य निवडा',

    selected: 'निवडले',

    error: 'पॅकेज लोड करता आले नाही.',

    devotees: 'भक्त',

    offer: 'ऑफर किंमत',

    location: 'स्थान उपलब्ध नाही',

    date: 'तारीख लवकरच जाहीर होईल',

    login: 'लॉगिन',

    package: 'पॅकेज निवडा',

    noImage: 'पूजेचा फोटो',

    choose: 'पुढे जाण्यासाठी कृपया पॅकेज निवडा.',
  },
};

const getText = (value: any) => {
  if (typeof value === 'string') return value.trim();

  if (typeof value === 'number') return String(value);

  return '';
};

// Resolve relative pooja image paths using the API server origin.
const getServerOrigin = () => {
  const baseURL = api.defaults.baseURL ?? '';
  return baseURL.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
};

const resolveImage = (value: any): string => {
  if (typeof value !== 'string' || !value.trim()) return '';

  const path = value.trim();
  if (/^https?:\/\//i.test(path)) return path;

  if (path.startsWith('//')) return `https:${path}`;

  const origin = getServerOrigin();

  if (!origin) return path;

  return `${origin}/${path.replace(/^\/+/, '')}`;
};

const getPoojaImage = (pooja: AnyRecord): string => {
  const candidates = [
    pooja?.image_url,

    pooja?.image,

    pooja?.pooja_image,

    pooja?.banner_image,

    pooja?.thumbnail_url,

    pooja?.photo,

    pooja?.cover_image,

    pooja?.banner,

    pooja?.image?.url,

    pooja?.pooja?.image_url,
  ];

  const imageValue = candidates.find(
    value => typeof value === 'string' && value.trim().length > 0,
  );

  return resolveImage(imageValue);
};

const getPoojaTitle = (pooja: AnyRecord) =>
  getText(
    pooja?.name ??
      pooja?.pooja_name ??
      pooja?.title ??
      pooja?.pooja_title ??
      'Pooja',
  );

const getPoojaDescription = (pooja: AnyRecord) =>
  getText(
    pooja?.description ??
      pooja?.desc ??
      pooja?.pooja_description ??
      pooja?.short_description,
  );

const getPoojaLocation = (pooja: AnyRecord) =>
  getText(
    pooja?.mandir_details ??
      pooja?.location ??
      pooja?.temple_name ??
      pooja?.temple ??
      pooja?.venue ??
      pooja?.address,
  );

const getPoojaDate = (pooja: AnyRecord) =>
  getText(
    pooja?.pooja_date ??
      pooja?.event_date ??
      pooja?.date ??
      pooja?.booking_date,
  );

export default function PackageScreen({ language, route, navigation }: Props) {
  const t = translations[language] ?? translations.en;

  const insets = useSafeAreaInsets();

  const { user } = useAuth() as any;

  const { selectedPooja } = route.params;

  const [packages, setPackages] = useState<AnyRecord[]>([]);

  const [selectedPackage, setSelectedPackage] = useState<AnyRecord | null>(
    null,
  );

  const [loading, setLoading] = useState(true);

  const [imageFailed, setImageFailed] = useState(false);

  const pooja = selectedPooja as AnyRecord;

  const imageUri = useMemo(() => getPoojaImage(pooja), [pooja]);

  const poojaTitle = getPoojaTitle(pooja);

  const poojaDescription = getPoojaDescription(pooja);

  const poojaLocation = getPoojaLocation(pooja) || t.location;

  const poojaDate = getPoojaDate(pooja) || t.date;

  useEffect(() => {
    loadPackages();

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const loadPackages = async () => {
    try {
      setLoading(true);

      const response = await api.get('/participate-puja');

      const data = Array.isArray(response.data)
        ? response.data
        : response.data?.packages ?? [];

      const poojaId = pooja?.pooja_id ?? pooja?.id;

      const filtered = data.filter((item: AnyRecord) => {
        const samePooja = String(item.pooja_id) === String(poojaId);

        return samePooja && String(item.status).toLowerCase() === 'active';
      });

      setPackages(filtered);

      // Automatically select the first available package
      setSelectedPackage(filtered.length > 0 ? filtered[0] : null);
    } catch (error: any) {
      console.log('Package API error:', error?.response?.data || error);

      Alert.alert('Error', t.error);
    } finally {
      setLoading(false);
    }
  };

  const getPrice = (item: AnyRecord) =>
    Number(item.offer_price ?? item.actual_price ?? 0);

  const getLocalized = (item: AnyRecord, field: string) => {
    if (language === 'en') return item[field] ?? '';

    const suffix = language === 'hi' ? '_hi' : '_mr';

    return item[`${field}${suffix}`] ?? item[field] ?? '';
  };

  // Match the working PoojaScreen auth route: Login is nested in Auth.

  const openLogin = () => {
    (navigation as any).navigate('Auth', { screen: 'Login' });
  };

  const continueBooking = () => {
    if (!selectedPackage) {
      Alert.alert(t.title, t.choose);

      return;
    }

    navigation.navigate('ChadhavaSelection', {
      selectedPooja,

      selectedPackage,
    });
  };

  const formatDate = (value: string) => {
    if (!value || value === t.date) return value;

    const parsed = new Date(value);

    if (Number.isNaN(parsed.getTime())) return value;

    return parsed.toLocaleDateString(
      language === 'hi' ? 'hi-IN' : language === 'mr' ? 'mr-IN' : 'en-IN',

      { day: 'numeric', month: 'long', year: 'numeric', weekday: 'long' },
    );
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />

      <AppHeader
        isLoggedIn={!!user}
        onMenuPress={() => navigation.navigate('Menu' as never)}
        onBackPress={() => navigation.goBack()}
        showBackButton
        onLoginPress={openLogin}
        onProfilePress={() => navigation.navigate('Profile' as never)}
        onBrandPress={() => navigation.popToTop()}
        language={language}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          {imageUri && !imageFailed ? (
            <Image
              source={{ uri: imageUri }}
              style={styles.heroImage}
              resizeMode="cover"
              onError={() => setImageFailed(true)}
            />
          ) : (
            <View style={styles.imageFallback}>
              <Flower2 color={C.gold} size={54} />

              <Text style={styles.imageFallbackText}>{t.noImage}</Text>
            </View>
          )}

          <View style={styles.heroShade} />

          <View style={styles.heroCaption}>
            <Text style={styles.heroCaptionTitle} numberOfLines={2}>
              {poojaTitle}
            </Text>

            {!!poojaLocation && (
              <View style={styles.heroLocation}>
                <MapPin color={C.white} size={15} />

                <Text style={styles.heroLocationText} numberOfLines={2}>
                  {poojaLocation}
                </Text>
              </View>
            )}
          </View>
        </View>

        <View style={styles.details}>
          <View style={styles.eyebrow}>
            <Text style={styles.eyebrowText}>✦ {t.package}</Text>
          </View>

          <View style={styles.titleRow}>
            <Text style={styles.poojaTitle}>{poojaTitle}</Text>

            <Pressable
              style={styles.shareButton}
              onPress={() => Alert.alert('PunyaKalp', poojaTitle)}
              hitSlop={8}
            >
              <Share2 color={C.dark} size={23} />
            </Pressable>
          </View>

          {!!poojaDescription && (
            <Text style={styles.poojaDescription}>{poojaDescription}</Text>
          )}

          <View style={styles.infoPanel}>
            <View style={styles.infoRow}>
              <MapPin color={C.dark} size={21} />

              <Text style={styles.infoText}>{poojaLocation}</Text>
            </View>

            <View style={styles.infoRow}>
              <CalendarDays color={C.dark} size={21} />

              <Text style={styles.infoText}>{formatDate(poojaDate)}</Text>
            </View>
          </View>

          <Text style={styles.sectionTitle}>{t.title}</Text>

          <Text style={styles.sectionSubtitle}>{t.subtitle}</Text>

          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator size="large" color={C.orange} />

              <Text style={styles.loadingText}>{t.loading}</Text>
            </View>
          ) : packages.length === 0 ? (
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>{t.empty}</Text>
            </View>
          ) : (
            packages.map((item, index) => {
              const isSelected =
                String(selectedPackage?.package_id) === String(item.package_id);

              return (
                <Pressable
                  key={String(item.package_id ?? index)}
                  onPress={() => setSelectedPackage(item)}
                  style={[
                    styles.packageCard,

                    isSelected && styles.selectedCard,
                  ]}
                >
                  <View style={styles.cardTop}>
                    <View style={styles.packageNameWrap}>
                      <Text style={styles.packageName}>
                        {getLocalized(item, 'package_name')}
                      </Text>

                      {!!getLocalized(item, 'badge') && (
                        <Text style={styles.badge}>
                          {getLocalized(item, 'badge')}
                        </Text>
                      )}
                    </View>

                    {isSelected && <CheckCircle2 color={C.primary} size={24} />}
                  </View>

                  {!!getLocalized(item, 'description') && (
                    <Text style={styles.packageDescription}>
                      {getLocalized(item, 'description')}
                    </Text>
                  )}

                  <View style={styles.priceRow}>
                    <View>
                      <Text style={styles.priceLabel}>{t.offer}</Text>

                      <Text style={styles.price}>
                        ₹{getPrice(item).toLocaleString('en-IN')}
                      </Text>
                    </View>

                    <Text style={styles.devotees}>
                      {t.devotees}: {item.devotees ?? '1'}
                    </Text>
                  </View>

                  {isSelected && (
                    <Text style={styles.selectedText}>✓ {t.selected}</Text>
                  )}
                </Pressable>
              );
            })
          )}
        </View>
      </ScrollView>

      {!loading && packages.length > 0 && (
        <View
          style={[
            styles.footer,

            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <Pressable
            onPress={continueBooking}
            style={({ pressed }) => [
              styles.continueButton,

              pressed && styles.continueButtonPressed,
            ]}
          >
            <Text style={styles.continueText}>{t.select}</Text>

            <ChevronRight color={C.white} size={22} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,

    backgroundColor: C.white,
  },

  scroll: {
    flex: 1,
  },

  scrollContent: {
    paddingBottom: 18,
  },

  hero: {
    width: '100%',

    height: 300,

    backgroundColor: C.pale,

    overflow: 'hidden',

    position: 'relative',
  },

  heroImage: {
    width: '100%',

    height: '100%',

    position: 'absolute',
  },

  imageFallback: {
    flex: 1,

    alignItems: 'center',

    justifyContent: 'center',

    backgroundColor: C.pale,
  },

  imageFallbackText: {
    color: C.muted,

    marginTop: 9,

    fontSize: 13,

    fontWeight: '600',
  },

  heroShade: {
    ...StyleSheet.absoluteFill,

    backgroundColor: 'rgba(0,0,0,0.12)',
  },

  heroCaption: {
    position: 'absolute',

    left: 18,

    right: 18,

    bottom: 18,
  },

  heroCaptionTitle: {
    color: C.white,

    fontSize: 20,

    lineHeight: 26,

    fontWeight: '900',

    textShadowColor: 'rgba(0,0,0,0.6)',

    textShadowRadius: 6,

    textShadowOffset: { width: 0, height: 1 },

    fontFamily: 'sans-serif',
  },

  heroLocation: {
    flexDirection: 'row',

    alignItems: 'center',

    marginTop: 7,

    gap: 5,
  },

  heroLocationText: {
    flex: 1,

    color: C.white,

    fontSize: 12,

    fontWeight: '700',

    textShadowColor: 'rgba(0,0,0,0.65)',

    textShadowRadius: 4,
  },

  details: {
    paddingHorizontal: 17,

    paddingTop: 17,
  },

  eyebrow: {
    alignSelf: 'flex-start',

    backgroundColor: C.cream,

    borderRadius: 18,

    paddingHorizontal: 11,

    paddingVertical: 6,

    marginBottom: 12,
  },

  eyebrowText: {
    color: C.orange,

    fontSize: 11,

    fontWeight: '800',

    fontFamily: 'sans-serif',
  },

  titleRow: {
    flexDirection: 'row',

    alignItems: 'flex-start',
  },

  poojaTitle: {
    flex: 1,

    color: '#202020',

    fontSize: 22,

    lineHeight: 29,

    fontWeight: '800',

    fontFamily: 'sans-serif',

    letterSpacing: -0.35,
  },

  shareButton: {
    padding: 4,

    marginLeft: 8,
  },

  poojaDescription: {
    color: C.orange,

    fontSize: 15,

    lineHeight: 23,

    fontWeight: '500',

    marginTop: 13,

    paddingTop: 12,

    borderTopWidth: 1,

    borderTopColor: C.border,

    fontFamily: 'sans-serif',
  },

  infoPanel: {
    backgroundColor: '#F7F5F4',

    borderRadius: 15,

    paddingHorizontal: 15,

    paddingVertical: 13,

    marginTop: 17,

    gap: 13,
  },

  infoRow: {
    flexDirection: 'row',

    alignItems: 'center',

    gap: 12,
  },

  infoText: {
    flex: 1,

    color: '#292929',

    fontSize: 15,

    lineHeight: 21,

    fontWeight: '500',

    fontFamily: 'sans-serif',
  },

  sectionTitle: {
    color: '#202020',

    fontSize: 22,

    lineHeight: 29,

    fontWeight: '900',

    fontFamily: 'sans-serif',

    marginTop: 23,
  },

  sectionSubtitle: {
    color: C.muted,

    fontSize: 13,

    lineHeight: 19,

    marginTop: 4,

    marginBottom: 13,

    fontFamily: 'sans-serif',
  },

  loadingBox: {
    minHeight: 150,

    alignItems: 'center',

    justifyContent: 'center',
  },

  loadingText: {
    color: C.muted,

    marginTop: 10,

    fontSize: 13,
  },

  emptyBox: {
    padding: 20,

    backgroundColor: C.cream,

    borderRadius: 14,

    marginBottom: 12,
  },

  emptyText: {
    color: C.muted,

    textAlign: 'center',

    fontSize: 13,

    lineHeight: 20,
  },

  packageCard: {
    backgroundColor: C.card,

    borderWidth: 1,

    borderColor: C.border,

    borderRadius: 15,

    padding: 15,

    marginBottom: 12,
  },

  selectedCard: {
    borderColor: C.primary,

    borderWidth: 1.8,

    backgroundColor: '#FFF7F3',
  },

  cardTop: {
    flexDirection: 'row',

    alignItems: 'center',
  },

  packageNameWrap: {
    flex: 1,
  },

  packageName: {
    color: C.dark,

    fontSize: 18,

    lineHeight: 25,

    fontWeight: '800',

    fontFamily: 'sans-serif',
  },

  badge: {
    color: C.orange,

    fontSize: 11,

    fontWeight: '800',

    marginTop: 5,
  },

  packageDescription: {
    color: C.muted,

    fontSize: 14,

    lineHeight: 21,

    marginTop: 10,

    fontFamily: 'sans-serif',
  },

  priceRow: {
    borderTopWidth: 1,

    borderTopColor: C.border,

    marginTop: 13,

    paddingTop: 12,

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',
  },

  priceLabel: {
    color: C.muted,

    fontSize: 11,
  },

  price: {
    color: C.primary,

    fontSize: 21,

    fontWeight: '900',

    marginTop: 3,

    fontFamily: 'sans-serif',
  },

  devotees: {
    color: C.muted,

    fontSize: 12,

    fontWeight: '700',
  },

  selectedText: {
    color: C.primary,

    fontWeight: '800',

    fontSize: 11,

    marginTop: 10,
  },

  footer: {
    paddingHorizontal: 15,

    paddingTop: 10,

    backgroundColor: C.white,

    borderTopWidth: 1,

    borderTopColor: C.border,

    elevation: 10,

    shadowColor: '#000',

    shadowOpacity: 0.08,

    shadowRadius: 8,

    shadowOffset: { width: 0, height: -3 },
  },

  continueButton: {
    minHeight: 54,

    backgroundColor: C.primary,

    paddingHorizontal: 16,

    borderRadius: 12,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    gap: 8,
  },

  continueButtonPressed: {
    opacity: 0.88,

    transform: [{ scale: 0.99 }],
  },

  continueText: {
    color: C.white,

    fontWeight: '900',

    fontSize: 16,

    fontFamily: 'sans-serif',
  },
});
