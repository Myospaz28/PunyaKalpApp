// import React, { useCallback, useEffect, useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   Modal,
//   Pressable,
//   RefreshControl,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import {
//   CalendarDays,
//   Check,
//   ChevronRight,
//   Clock3,
//   Flower2,
//   MapPin,
//   Search,
//   X,
// } from 'lucide-react-native';

// import api from '../../services/api';
// import { useAuth } from '../../context/AuthContext';
// import { Language } from '../../types/auth.types';

// import { NativeStackNavigationProp } from
//   '@react-navigation/native-stack';

// import { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
//   navigation: NativeStackNavigationProp<
//     BookingStackParamList,
//     'PoojaList'
//   >;
// };

// type Pooja = {
//   id: string;
//   name: string;
//   description: string;
//   image: string;
//   price: string;
//   duration: string;
//   date: string;
//   time: string;
//   mandir: string;
//   benefits: string[];
//   seats?: number;
//   raw: any;
// };

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   card: '#FFFBF7',
//   pale: '#F5E0CC',
//   text: '#3D0C02',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.12)',
//   white: '#FFFFFF',
// };

// const copy = {
//   en: {
//     eyebrow: 'SACRED EXPERIENCES',
//     title: 'Book a Pooja',
//     subtitle: 'Choose a sacred ritual and receive divine blessings.',
//     search: 'Search pooja or temple...',
//     all: 'All Poojas',
//     upcoming: 'Upcoming',
//     past: 'Past',
//     results: 'Available Poojas',
//     noResults: 'No poojas found',
//     noResultsHint: 'Try another search or change the filter.',
//     loading: 'Loading sacred poojas...',
//     retry: 'Try Again',
//     date: 'Date',
//     temple: 'Temple',
//     benefits: 'Benefits',
//     book: 'Book Now',
//     details: 'Pooja Details',
//     close: 'Close',
//     loginRequired: 'Login required',
//     loginMessage: 'Please login to continue with your pooja booking.',
//     bookingNext: 'Booking flow',
//     bookingMessage: 'Pooja details are ready. The package and booking steps will be connected next.',
//     noDate: 'Date to be announced',
//     noDescription: 'Details will be updated soon.',
//   },
//   mr: {
//     eyebrow: 'पवित्र अनुभव',
//     title: 'पूजा बुक करा',
//     subtitle: 'पवित्र पूजा निवडा आणि देवीचा आशीर्वाद मिळवा.',
//     search: 'पूजा किंवा मंदिर शोधा...',
//     all: 'सर्व पूजा',
//     upcoming: 'आगामी',
//     past: 'झालेल्या',
//     results: 'उपलब्ध पूजा',
//     noResults: 'पूजा सापडली नाही',
//     noResultsHint: 'दुसरा शब्द शोधा किंवा फिल्टर बदला.',
//     loading: 'पूजा लोड होत आहेत...',
//     retry: 'पुन्हा प्रयत्न करा',
//     date: 'तारीख',
//     temple: 'मंदिर',
//     benefits: 'फायदे',
//     book: 'आता बुक करा',
//     details: 'पूजेचा तपशील',
//     close: 'बंद करा',
//     loginRequired: 'लॉगिन आवश्यक',
//     loginMessage: 'पूजा बुक करण्यासाठी कृपया लॉगिन करा.',
//     bookingNext: 'बुकिंग प्रक्रिया',
//     bookingMessage: 'पूजेचा तपशील तयार आहे. पॅकेज आणि बुकिंग प्रक्रिया पुढे जोडू.',
//     noDate: 'तारीख लवकरच जाहीर होईल',
//     noDescription: 'तपशील लवकरच अपडेट केले जातील.',
//   },
//   hi: {
//     eyebrow: 'पवित्र अनुभव',
//     title: 'पूजा बुक करें',
//     subtitle: 'पवित्र पूजा चुनें और देवी का आशीर्वाद प्राप्त करें।',
//     search: 'पूजा या मंदिर खोजें...',
//     all: 'सभी पूजाएं',
//     upcoming: 'आगामी',
//     past: 'हो चुकी',
//     results: 'उपलब्ध पूजाएं',
//     noResults: 'कोई पूजा नहीं मिली',
//     noResultsHint: 'दूसरा शब्द खोजें या फ़िल्टर बदलें।',
//     loading: 'पूजाएं लोड हो रही हैं...',
//     retry: 'फिर कोशिश करें',
//     date: 'तारीख',
//     temple: 'मंदिर',
//     benefits: 'लाभ',
//     book: 'अभी बुक करें',
//     details: 'पूजा का विवरण',
//     close: 'बंद करें',
//     loginRequired: 'लॉगिन आवश्यक',
//     loginMessage: 'पूजा बुक करने के लिए कृपया लॉगिन करें।',
//     bookingNext: 'बुकिंग प्रक्रिया',
//     bookingMessage: 'पूजा का विवरण तैयार है। पैकेज और बुकिंग प्रक्रिया आगे जोड़ी जाएगी।',
//     noDate: 'तारीख जल्द घोषित होगी',
//     noDescription: 'विवरण जल्द अपडेट किया जाएगा।',
//   },
// };

// function safeJsonArray(value: any): string[] {
//   if (Array.isArray(value)) return value.map(String).filter(Boolean);
//   if (typeof value === 'string' && value.trim()) {
//     try {
//       const parsed = JSON.parse(value);
//       return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
//     } catch {
//       return value.split(',').map((item) => item.trim()).filter(Boolean);
//     }
//   }
//   return [];
// }

// function localizedValue(item: any, field: string, language: Language, fallback: any) {
//   if (language === 'en') return fallback ?? '';
//   const candidates = [
//     `${field}_${language}`,
//     `${language}_${field}`,
//     `${field}${language.toUpperCase()}`,
//     `${field}_${language === 'mr' ? 'marathi' : 'hindi'}`,
//     `${language === 'mr' ? 'marathi' : 'hindi'}_${field}`,
//   ];
//   for (const key of candidates) {
//     if (item?.[key]) return item[key];
//   }
//   return fallback ?? '';
// }

// function getServerOrigin() {
//   const base = api.defaults.baseURL || '';
//   return base.replace(/\/api\/?$/, '').replace(/\/+$/, '');
// }

// function resolveImage(path?: string) {
//   if (!path) return '';
//   if (/^https?:\/\//i.test(path)) return path;
//   const origin = getServerOrigin();
//   return `${origin}/${String(path).replace(/^\/+/, '')}`;
// }

// function formatDate(value: any, language: Language) {
//   if (!value) return '';
//   const date = new Date(value);
//   if (Number.isNaN(date.getTime())) return '';
//   const locale = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
//   return date.toLocaleDateString(locale, {
//     day: 'numeric',
//     month: 'short',
//     year: 'numeric',
//   });
// }

// function normalizePooja(item: any, index: number): Pooja {
//   return {
//     id: String(item.pooja_id ?? item.id ?? index + 1),
//     name: String(item.name ?? 'Pooja'),
//     description: String(item.description ?? item.desc ?? ''),
//     image: resolveImage(item.image_url ?? item.image ?? ''),
//     price: String(item.price ?? ''),
//     duration: String(item.duration ?? ''),
//     date: String(item.pooja_date ?? ''),
//     time: String(item.pooja_time ?? ''),
//     mandir: String(item.mandir_details ?? ''),
//     benefits: safeJsonArray(item.benefits),
//     seats: item.seats == null ? undefined : Number(item.seats),
//     raw: item,
//   };
// }

// export default function PoojaScreen({ language, navigation }: Props) {
//   const insets = useSafeAreaInsets();
//   const { isAuthenticated } = useAuth();
//   const t = copy[language];

//   const [poojas, setPoojas] = useState<Pooja[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');
//   const [search, setSearch] = useState('');
//   const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');
//   const [selected, setSelected] = useState<Pooja | null>(null);

//   const loadPoojas = useCallback(async (isRefresh = false) => {
//     if (isRefresh) setRefreshing(true);
//     else setLoading(true);
//     setError('');

//     try {
//       const response = await api.get('/poojas');
//       const items = response.data?.poojas;
//       if (!Array.isArray(items)) {
//         throw new Error('Unexpected pooja API response. Expected response.data.poojas.');
//       }

//       const normalized = items.map(normalizePooja);
//       normalized.sort((a, b) => {
//         if (!a.date) return 1;
//         if (!b.date) return -1;
//         return new Date(a.date).getTime() - new Date(b.date).getTime();
//       });
//       setPoojas(normalized);
//     } catch (err: any) {
//       console.log('Pooja list API error:', err?.response?.data || err);
//       setError(
//         err?.response?.data?.message ||
//           err?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const filteredPoojas = useMemo(() => {
//     const today = new Date();
//     today.setHours(0, 0, 0, 0);
//     const query = search.trim().toLowerCase();

//     return poojas.filter((pooja) => {
//       const date = pooja.date ? new Date(pooja.date) : null;
//       if (date) date.setHours(0, 0, 0, 0);

//       const matchesFilter =
//         filter === 'all' ||
//         (filter === 'upcoming' && (!date || date >= today)) ||
//         (filter === 'past' && !!date && date < today);

//       const localizedName = String(
//         localizedValue(pooja.raw, 'name', language, pooja.name),
//       );
//       const localizedTemple = String(
//         localizedValue(pooja.raw, 'mandir_details', language, pooja.mandir),
//       );
//       const matchesSearch =
//         !query ||
//         localizedName.toLowerCase().includes(query) ||
//         pooja.description.toLowerCase().includes(query) ||
//         localizedTemple.toLowerCase().includes(query);

//       return matchesFilter && matchesSearch;
//     });
//   }, [poojas, search, filter, language]);

//   const openBooking = (pooja: Pooja) => {
//   if (!isAuthenticated) {
//     Alert.alert(t.loginRequired, t.loginMessage);
//     return;
//   }

//   navigation.navigate('PackageSelection', {
//     selectedPooja: pooja.raw,
//   });
// };

//   const renderPoojaCard = (pooja: Pooja) => {
//     const name = localizedValue(pooja.raw, 'name', language, pooja.name);
//     const description = localizedValue(
//       pooja.raw,
//       'description',
//       language,
//       pooja.description,
//     );
//     const temple = localizedValue(
//       pooja.raw,
//       'mandir_details',
//       language,
//       pooja.mandir,
//     );
//     const benefits = pooja.benefits;

//     return (
//       <View key={pooja.id} style={styles.card}>
//         <Pressable onPress={() => setSelected(pooja)} accessibilityRole="button">
//           <View style={styles.imageWrap}>
//             {pooja.image ? (
//               <Image source={{ uri: pooja.image }} style={styles.cardImage} resizeMode="cover" />
//             ) : (
//               <View style={styles.imageFallback}>
//                 <Flower2 size={42} color={C.gold} />
//                 <Text style={styles.fallbackText}>PUNYAKAL</Text>
//               </View>
//             )}
//             <View style={styles.imageShade} />
//             <View style={styles.imageTag}>
//               <Flower2 size={12} color={C.white} />
//               <Text style={styles.imageTagText}>SACRED POOJA</Text>
//             </View>
//           </View>
//         </Pressable>

//         <View style={styles.cardBody}>
//           <Text style={styles.cardTitle} numberOfLines={2}>{name}</Text>

//           {!!pooja.date && (
//             <View style={styles.metaRow}>
//               <CalendarDays size={14} color={C.orange} />
//               <Text style={styles.metaText}>{formatDate(pooja.date, language)}</Text>
//               {!!pooja.time && (
//                 <>
//                   <Clock3 size={14} color={C.orange} />
//                   <Text style={styles.metaText}>{pooja.time.slice(0, 5)}</Text>
//                 </>
//               )}
//             </View>
//           )}

//           {!!temple && (
//             <View style={styles.metaRow}>
//               <MapPin size={14} color={C.orange} />
//               <Text style={styles.metaText} numberOfLines={1}>{temple}</Text>
//             </View>
//           )}

//           {!!description && (
//             <Text style={styles.description} numberOfLines={3}>{description}</Text>
//           )}

//           {!!benefits.length && (
//             <View style={styles.benefitsWrap}>
//               {benefits.slice(0, 4).map((benefit, index) => (
//                 <View key={`${pooja.id}-benefit-${index}`} style={styles.benefit}>
//                   <Check size={12} color={C.gold} />
//                   <Text style={styles.benefitText} numberOfLines={1}>
//                     {localizedValue(pooja.raw, 'benefits', language, benefit) || benefit}
//                   </Text>
//                 </View>
//               ))}
//             </View>
//           )}

//           <View style={styles.cardFooter}>
//             {!!pooja.price && (
//               <Text style={styles.price}>₹{Number(pooja.price).toLocaleString('en-IN')}</Text>
//             )}
//             <Pressable style={styles.bookButton} onPress={() => openBooking(pooja)}>
//               <Text style={styles.bookButtonText}>{t.book}</Text>
//               <ChevronRight size={16} color={C.white} />
//             </Pressable>
//           </View>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="light-content" />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={() => loadPoojas(true)}
//             colors={[C.orange]}
//             tintColor={C.orange}
//           />
//         }
//       >
//         <View style={styles.hero}>
//           <View style={styles.heroOm}>
//             <Text style={styles.omText}>ॐ</Text>
//           </View>
//           <Text style={styles.eyebrow}>{t.eyebrow}</Text>
//           <Text style={styles.heroTitle}>{t.title}</Text>
//           <Text style={styles.heroSubtitle}>{t.subtitle}</Text>
//           <View style={styles.heroAccent} />
//         </View>

//         <View style={styles.content}>
//           <View style={styles.searchBox}>
//             <Search size={19} color={C.muted} />
//             <TextInput
//               value={search}
//               onChangeText={setSearch}
//               placeholder={t.search}
//               placeholderTextColor="#A18A7E"
//               style={styles.searchInput}
//               returnKeyType="search"
//               autoCorrect={false}
//             />
//             {!!search && (
//               <Pressable onPress={() => setSearch('')} hitSlop={8}>
//                 <X size={18} color={C.muted} />
//               </Pressable>
//             )}
//           </View>

//           <View style={styles.filters}>
//             {([
//               ['all', t.all],
//               ['upcoming', t.upcoming],
//               ['past', t.past],
//             ] as const).map(([key, label]) => {
//               const active = filter === key;
//               return (
//                 <Pressable
//                   key={key}
//                   onPress={() => setFilter(key)}
//                   style={[styles.filterChip, active && styles.filterChipActive]}
//                 >
//                   <Text style={[styles.filterText, active && styles.filterTextActive]}>
//                     {label}
//                   </Text>
//                 </Pressable>
//               );
//             })}
//           </View>

//           <View style={styles.listHeading}>
//             <View>
//               <Text style={styles.sectionEyebrow}>PUNYAKAL SERVICES</Text>
//               <Text style={styles.sectionTitle}>{t.results}</Text>
//             </View>
//             <Text style={styles.countText}>{filteredPoojas.length}</Text>
//           </View>

//           {loading ? (
//             <View style={styles.stateBox}>
//               <ActivityIndicator size="large" color={C.orange} />
//               <Text style={styles.stateText}>{t.loading}</Text>
//             </View>
//           ) : error ? (
//             <View style={styles.stateBox}>
//               <Flower2 size={34} color={C.gold} />
//               <Text style={styles.errorText}>{error}</Text>
//               <Pressable style={styles.retryButton} onPress={() => loadPoojas()}>
//                 <Text style={styles.retryText}>{t.retry}</Text>
//               </Pressable>
//             </View>
//           ) : filteredPoojas.length === 0 ? (
//             <View style={styles.stateBox}>
//               <Search size={34} color={C.gold} />
//               <Text style={styles.emptyTitle}>{t.noResults}</Text>
//               <Text style={styles.stateText}>{t.noResultsHint}</Text>
//             </View>
//           ) : (
//             <View style={styles.cards}>
//               {filteredPoojas.map(renderPoojaCard)}
//             </View>
//           )}
//         </View>

//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>
//           <Text style={styles.footerText}>PUNYAKAL</Text>
//           <Text style={styles.footerSub}>A journey towards divine blessings</Text>
//         </View>
//       </ScrollView>

//       <Modal
//         visible={!!selected}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setSelected(null)}
//       >
//         {selected && (
//           <View style={[styles.modalBackdrop, { paddingBottom: insets.bottom }]}>
//             <View style={[styles.modalCard, { paddingBottom: Math.max(insets.bottom, 24) + 22 }]}>
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalHeading}>{t.details}</Text>
//                 <Pressable onPress={() => setSelected(null)} hitSlop={10}>
//                   <X size={23} color={C.dark} />
//                 </Pressable>
//               </View>
//               {selected.image ? (
//                 <Image source={{ uri: selected.image }} style={styles.modalImage} resizeMode="cover" />
//               ) : null}
//               <ScrollView showsVerticalScrollIndicator={false}>
//                 <Text style={styles.modalTitle}>
//                   {localizedValue(selected.raw, 'name', language, selected.name)}
//                 </Text>
//                 <Text style={styles.modalDescription}>
//                   {localizedValue(selected.raw, 'description', language, selected.description) || t.noDescription}
//                 </Text>
//                 {!!selected.date && (
//                   <View style={styles.modalMeta}>
//                     <CalendarDays size={16} color={C.orange} />
//                     <Text style={styles.modalMetaText}>{formatDate(selected.date, language)}</Text>
//                   </View>
//                 )}
//                 {!!selected.mandir && (
//                   <View style={styles.modalMeta}>
//                     <MapPin size={16} color={C.orange} />
//                     <Text style={styles.modalMetaText}>{selected.mandir}</Text>
//                   </View>
//                 )}
//                 {!!selected.benefits.length && (
//                   <>
//                     <Text style={styles.modalSectionTitle}>{t.benefits}</Text>
//                     {selected.benefits.map((benefit, index) => (
//                       <View key={index} style={styles.modalBenefit}>
//                         <Check size={14} color={C.gold} />
//                         <Text style={styles.modalMetaText}>{benefit}</Text>
//                       </View>
//                     ))}
//                   </>
//                 )}
//               </ScrollView>
//               <Pressable
//                 style={styles.modalBookButton}
//                 onPress={() => {
//                   const pooja = selected;
//                   setSelected(null);
//                   openBooking(pooja);
//                 }}
//               >
//                 <Text style={styles.modalBookText}>{t.book}</Text>
//                 <ChevronRight size={18} color={C.white} />
//               </Pressable>
//             </View>
//           </View>
//         )}
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: C.cream },
//   hero: {
//     backgroundColor: C.primary,
//     paddingHorizontal: 22,
//     paddingTop: 26,
//     paddingBottom: 28,
//     overflow: 'hidden',
//   },
//   heroOm: {
//     position: 'absolute',
//     right: -8,
//     top: -22,
//     opacity: 0.12,
//   },
//   omText: { color: C.white, fontSize: 150, fontWeight: '700' },
//   eyebrow: {
//     color: '#F6C76A',
//     fontSize: 10,
//     fontWeight: '800',
//     letterSpacing: 2.2,
//   },
//   heroTitle: {
//     color: C.white,
//     fontSize: 29,
//     fontWeight: '900',
//     marginTop: 9,
//   },
//   heroSubtitle: {
//     color: '#F7DDD2',
//     fontSize: 13,
//     lineHeight: 20,
//     marginTop: 8,
//     maxWidth: 300,
//   },
//   heroAccent: {
//     width: 54,
//     height: 4,
//     borderRadius: 5,
//     backgroundColor: C.gold,
//     marginTop: 18,
//   },
//   content: { paddingHorizontal: 17, paddingTop: 18 },
//   searchBox: {
//     height: 50,
//     borderRadius: 13,
//     backgroundColor: C.white,
//     borderWidth: 1,
//     borderColor: C.border,
//     paddingHorizontal: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//   },
//   searchInput: { flex: 1, color: C.text, fontSize: 13, paddingVertical: 0 },
//   filters: { flexDirection: 'row', gap: 9, marginTop: 15, marginBottom: 24 },
//   filterChip: {
//     paddingHorizontal: 15,
//     paddingVertical: 9,
//     borderRadius: 22,
//     borderWidth: 1,
//     borderColor: C.border,
//     backgroundColor: C.card,
//   },
//   filterChipActive: { backgroundColor: C.primary, borderColor: C.primary },
//   filterText: { color: C.muted, fontSize: 12, fontWeight: '700' },
//   filterTextActive: { color: C.white },
//   listHeading: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-end',
//     marginBottom: 14,
//   },
//   sectionEyebrow: {
//     color: C.orange,
//     fontSize: 9,
//     letterSpacing: 1.8,
//     fontWeight: '800',
//     marginBottom: 5,
//   },
//   sectionTitle: { color: C.dark, fontSize: 20, fontWeight: '900' },
//   countText: {
//     color: C.primary,
//     fontWeight: '800',
//     fontSize: 12,
//     backgroundColor: C.pale,
//     overflow: 'hidden',
//     paddingHorizontal: 11,
//     paddingVertical: 6,
//     borderRadius: 15,
//   },
//   cards: { gap: 17, paddingBottom: 12 },
//   card: {
//     backgroundColor: C.card,
//     borderRadius: 17,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: C.border,
//   },
//   imageWrap: { height: 205, backgroundColor: C.pale, position: 'relative' },
//   cardImage: { width: '100%', height: '100%' },
//   imageFallback: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   fallbackText: { color: C.primary, fontSize: 10, fontWeight: '900', letterSpacing: 3 },
//   imageShade: {
//     ...StyleSheet.absoluteFill,
//     backgroundColor: 'rgba(61,12,2,0.10)',
//   },
//   imageTag: {
//     position: 'absolute',
//     left: 13,
//     top: 13,
//     backgroundColor: 'rgba(61,12,2,0.78)',
//     paddingHorizontal: 10,
//     paddingVertical: 7,
//     borderRadius: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//   },
//   imageTagText: { color: C.white, fontSize: 9, fontWeight: '800', letterSpacing: 1 },
//   cardBody: { padding: 15 },
//   cardTitle: { color: C.dark, fontSize: 17, lineHeight: 23, fontWeight: '900' },
//   metaRow: { flexDirection: 'row', alignItems: 'center', gap: 7, marginTop: 10 },
//   metaText: { color: C.muted, fontSize: 11, flexShrink: 1 },
//   description: { color: '#6E554A', fontSize: 12, lineHeight: 19, marginTop: 12 },
//   benefitsWrap: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     columnGap: 12,
//     rowGap: 8,
//     marginTop: 13,
//   },
//   benefit: { flexDirection: 'row', alignItems: 'center', gap: 5, maxWidth: '48%' },
//   benefitText: { color: C.muted, fontSize: 10, flexShrink: 1 },
//   cardFooter: {
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     marginTop: 15,
//     paddingTop: 13,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     gap: 10,
//   },
//   price: { color: C.primary, fontSize: 17, fontWeight: '900' },
//   bookButton: {
//     marginLeft: 'auto',
//     backgroundColor: C.orange,
//     borderRadius: 9,
//     paddingHorizontal: 15,
//     paddingVertical: 11,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },
//   bookButtonText: { color: C.white, fontSize: 12, fontWeight: '800' },
//   stateBox: {
//     minHeight: 190,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 22,
//     gap: 12,
//   },
//   stateText: { color: C.muted, fontSize: 12, textAlign: 'center', lineHeight: 19 },
//   errorText: { color: '#B42318', fontSize: 12, textAlign: 'center' },
//   retryButton: { backgroundColor: C.primary, paddingHorizontal: 18, paddingVertical: 10, borderRadius: 9 },
//   retryText: { color: C.white, fontWeight: '800', fontSize: 12 },
//   emptyTitle: { color: C.dark, fontSize: 16, fontWeight: '800' },
//   footer: { alignItems: 'center', paddingVertical: 28 },
//   footerOm: { color: C.gold, fontSize: 31 },
//   footerText: { color: C.primary, fontSize: 11, fontWeight: '900', letterSpacing: 4, marginTop: 5 },
//   footerSub: { color: C.muted, fontSize: 10, marginTop: 5 },
// modalBackdrop: {
//   flex: 1,
//   backgroundColor: 'rgba(25,10,5,0.58)',
//   justifyContent: 'flex-end',
// },
//   modalCard: {
//   backgroundColor: C.cream,
//   borderTopLeftRadius: 23,
//   borderTopRightRadius: 23,
//   maxHeight: '90%',
//   paddingHorizontal: 18,
//   paddingTop: 18,
//   paddingBottom: 46,
// },
//   modalHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 14,
//   },
//   modalHeading: { color: C.dark, fontSize: 17, fontWeight: '900' },
//   modalImage: { width: '100%', height: 185, borderRadius: 14, marginBottom: 15 },
//   modalTitle: { color: C.dark, fontSize: 20, fontWeight: '900', lineHeight: 27 },
//   modalDescription: { color: C.muted, fontSize: 13, lineHeight: 21, marginTop: 10 },
//   modalMeta: { flexDirection: 'row', alignItems: 'center', gap: 9, marginTop: 12 },
//   modalMetaText: { color: C.muted, fontSize: 12, flexShrink: 1 },
//   modalSectionTitle: { color: C.dark, fontSize: 15, fontWeight: '800', marginTop: 18, marginBottom: 9 },
//   modalBenefit: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 8 },
//   modalBookButton: {
//     backgroundColor: C.orange,
//     borderRadius: 11,
//     paddingVertical: 14,
//     marginTop: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 6,
//   },
//   modalBookText: { color: C.white, fontSize: 14, fontWeight: '900' },
// });

// import React, { useCallback, useEffect, useMemo, useState } from 'react';

// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   Modal,
//   Pressable,
//   RefreshControl,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';

// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import {
//   CalendarDays,
//   Check,
//   ChevronRight,
//   Clock3,
//   Flower2,
//   MapPin,
//   Search,
//   X,
// } from 'lucide-react-native';

// import api from '../../services/api';

// import { useAuth } from '../../context/AuthContext';

// import type { Language } from '../../types/auth.types';

// import { useNavigation } from '@react-navigation/native';

// import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

// import type { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// };

// type Pooja = {
//   id: string;

//   name: string;

//   description: string;

//   image: string;

//   price: string;

//   duration: string;

//   date: string;

//   time: string;

//   mandir: string;

//   benefits: string[];

//   seats?: number;

//   raw: any;
// };

// const C = {
//   primary: '#8B1A1A',

//   dark: '#3D0C02',

//   orange: '#E8620A',

//   gold: '#C8960C',

//   cream: '#FFF9F5',

//   card: '#FFFBF7',

//   pale: '#F5E0CC',

//   text: '#3D0C02',

//   muted: '#80675B',

//   border: 'rgba(61,12,2,0.12)',

//   white: '#FFFFFF',
// };

// const copy = {
//   en: {
//     eyebrow: 'SACRED EXPERIENCES',

//     title: 'Book a Pooja',

//     subtitle: 'Choose a sacred ritual and receive divine blessings.',

//     search: 'Search pooja or temple...',

//     all: 'All Poojas',

//     upcoming: 'Upcoming',

//     past: 'Past',

//     results: 'Available Poojas',

//     noResults: 'No poojas found',

//     noResultsHint: 'Try another search or change the filter.',

//     loading: 'Loading sacred poojas...',

//     retry: 'Try Again',

//     date: 'Date',

//     temple: 'Temple',

//     benefits: 'Benefits',

//     book: 'Book Now',

//     details: 'Pooja Details',

//     close: 'Close',

//     loginRequired: 'Login required',

//     loginMessage: 'Please login to continue with your pooja booking.',

//     bookingNext: 'Booking flow',

//     bookingMessage:
//       'Pooja details are ready. The package and booking steps will be connected next.',

//     noDate: 'Date to be announced',

//     noDescription: 'Details will be updated soon.',
//   },

//   mr: {
//     eyebrow: 'पवित्र अनुभव',

//     title: 'पूजा बुक करा',

//     subtitle: 'पवित्र पूजा निवडा आणि देवीचा आशीर्वाद मिळवा.',

//     search: 'पूजा किंवा मंदिर शोधा...',

//     all: 'सर्व पूजा',

//     upcoming: 'आगामी',

//     past: 'झालेल्या',

//     results: 'उपलब्ध पूजा',

//     noResults: 'पूजा सापडली नाही',

//     noResultsHint: 'दुसरा शब्द शोधा किंवा फिल्टर बदला.',

//     loading: 'पूजा लोड होत आहेत...',

//     retry: 'पुन्हा प्रयत्न करा',

//     date: 'तारीख',

//     temple: 'मंदिर',

//     benefits: 'फायदे',

//     book: 'आता बुक करा',

//     details: 'पूजेचा तपशील',

//     close: 'बंद करा',

//     loginRequired: 'लॉगिन आवश्यक',

//     loginMessage: 'पूजा बुक करण्यासाठी कृपया लॉगिन करा.',

//     bookingNext: 'बुकिंग प्रक्रिया',

//     bookingMessage:
//       'पूजेचा तपशील तयार आहे. पॅकेज आणि बुकिंग प्रक्रिया पुढे जोडू.',

//     noDate: 'तारीख लवकरच जाहीर होईल',

//     noDescription: 'तपशील लवकरच अपडेट केले जातील.',
//   },

//   hi: {
//     eyebrow: 'पवित्र अनुभव',

//     title: 'पूजा बुक करें',

//     subtitle: 'पवित्र पूजा चुनें और देवी का आशीर्वाद प्राप्त करें।',

//     search: 'पूजा या मंदिर खोजें...',

//     all: 'सभी पूजाएं',

//     upcoming: 'आगामी',

//     past: 'हो चुकी',

//     results: 'उपलब्ध पूजाएं',

//     noResults: 'कोई पूजा नहीं मिली',

//     noResultsHint: 'दूसरा शब्द खोजें या फ़िल्टर बदलें।',

//     loading: 'पूजाएं लोड हो रही हैं...',

//     retry: 'फिर कोशिश करें',

//     date: 'तारीख',

//     temple: 'मंदिर',

//     benefits: 'लाभ',

//     book: 'अभी बुक करें',

//     details: 'पूजा का विवरण',

//     close: 'बंद करें',

//     loginRequired: 'लॉगिन आवश्यक',

//     loginMessage: 'पूजा बुक करने के लिए कृपया लॉगिन करें।',

//     bookingNext: 'बुकिंग प्रक्रिया',

//     bookingMessage:
//       'पूजा का विवरण तैयार है। पैकेज और बुकिंग प्रक्रिया आगे जोड़ी जाएगी।',

//     noDate: 'तारीख जल्द घोषित होगी',

//     noDescription: 'विवरण जल्द अपडेट किया जाएगा।',
//   },
// };

// function safeJsonArray(value: any): string[] {
//   if (Array.isArray(value)) return value.map(String).filter(Boolean);

//   if (typeof value === 'string' && value.trim()) {
//     try {
//       const parsed = JSON.parse(value);

//       return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
//     } catch {
//       return value
//         .split(',')
//         .map(item => item.trim())
//         .filter(Boolean);
//     }
//   }

//   return [];
// }

// function localizedValue(
//   item: any,
//   field: string,
//   language: Language,
//   fallback: any,
// ) {
//   if (language === 'en') return fallback ?? '';

//   const candidates = [
//     `${field}_${language}`,

//     `${language}_${field}`,

//     `${field}${language.toUpperCase()}`,

//     `${field}_${language === 'mr' ? 'marathi' : 'hindi'}`,

//     `${language === 'mr' ? 'marathi' : 'hindi'}_${field}`,
//   ];

//   for (const key of candidates) {
//     if (item?.[key]) return item[key];
//   }

//   return fallback ?? '';
// }

// function getServerOrigin() {
//   const base = api.defaults.baseURL || '';
//   return base.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
// }

// function resolveImage(path?: string) {
//   if (!path) return '';
//   if (/^https?:\/\//i.test(path)) return path;
//   const origin = getServerOrigin();
//   return `${origin}/${String(path).replace(/^\/+/, '')}`;
// }

// function formatDate(value: any, language: Language) {
//   if (!value) return '';

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return '';

//   const locale =
//     language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

//   return date.toLocaleDateString(locale, {
//     day: 'numeric',

//     month: 'short',

//     year: 'numeric',
//   });
// }

// function normalizePooja(item: any, index: number): Pooja {
//   return {
//     id: String(item.pooja_id ?? item.id ?? index + 1),

//     name: String(item.name ?? 'Pooja'),

//     description: String(item.description ?? item.desc ?? ''),

//     image: resolveImage(item.image_url ?? item.image ?? ''),

//     price: String(item.price ?? ''),

//     duration: String(item.duration ?? ''),

//     date: String(item.pooja_date ?? ''),

//     time: String(item.pooja_time ?? ''),

//     mandir: String(item.mandir_details ?? ''),

//     benefits: safeJsonArray(item.benefits),

//     seats: item.seats == null ? undefined : Number(item.seats),

//     raw: item,
//   };
// }

// export default function PoojaScreen({ language }: Props) {
//   const navigation =
//     useNavigation<
//       NativeStackNavigationProp<BookingStackParamList, 'PoojaList'>
//     >();

//   const insets = useSafeAreaInsets();

//   const { isAuthenticated } = useAuth();

//   const t = copy[language];

//   const [poojas, setPoojas] = useState<Pooja[]>([]);

//   const [loading, setLoading] = useState(true);

//   const [refreshing, setRefreshing] = useState(false);

//   const [error, setError] = useState('');

//   const [search, setSearch] = useState('');

//   const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

//   const [selected, setSelected] = useState<Pooja | null>(null);

//   const loadPoojas = useCallback(async (isRefresh = false) => {
//     if (isRefresh) setRefreshing(true);
//     else setLoading(true);

//     setError('');

//     try {
//       const response = await api.get('/poojas');

//       const items = response.data?.poojas;

//       if (!Array.isArray(items)) {
//         throw new Error(
//           'Unexpected pooja API response. Expected response.data.poojas.',
//         );
//       }

//       const normalized = items.map(normalizePooja);

//       normalized.sort((a, b) => {
//         if (!a.date) return 1;

//         if (!b.date) return -1;

//         return new Date(a.date).getTime() - new Date(b.date).getTime();
//       });

//       setPoojas(normalized);
//     } catch (err: any) {
//       console.log('Pooja list API error:', err?.response?.data || err);

//       setError(
//         err?.response?.data?.message ||
//           err?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);

//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const filteredPoojas = useMemo(() => {
//     const today = new Date();

//     today.setHours(0, 0, 0, 0);

//     const query = search.trim().toLowerCase();

//     return poojas.filter(pooja => {
//       const date = pooja.date ? new Date(pooja.date) : null;

//       if (date) date.setHours(0, 0, 0, 0);

//       const matchesFilter =
//         filter === 'all' ||
//         (filter === 'upcoming' && (!date || date >= today)) ||
//         (filter === 'past' && !!date && date < today);

//       const localizedName = String(
//         localizedValue(pooja.raw, 'name', language, pooja.name),
//       );

//       const localizedTemple = String(
//         localizedValue(pooja.raw, 'mandir_details', language, pooja.mandir),
//       );

//       const matchesSearch =
//         !query ||
//         localizedName.toLowerCase().includes(query) ||
//         pooja.description.toLowerCase().includes(query) ||
//         localizedTemple.toLowerCase().includes(query);

//       return matchesFilter && matchesSearch;
//     });
//   }, [poojas, search, filter, language]);

//   const openBooking = (pooja: Pooja) => {
//     if (!isAuthenticated) {
//       Alert.alert(t.loginRequired, t.loginMessage);

//       return;
//     }

//     navigation.navigate('PackageSelection', {
//       selectedPooja: pooja.raw,
//     });
//   };

//   const renderPoojaCard = (pooja: Pooja) => {
//     const name = localizedValue(pooja.raw, 'name', language, pooja.name);

//     const description = localizedValue(
//       pooja.raw,

//       'description',

//       language,

//       pooja.description,
//     );

//     const temple = localizedValue(
//       pooja.raw,

//       'mandir_details',

//       language,

//       pooja.mandir,
//     );

//     const benefits = pooja.benefits;

//     return (
//       <View key={pooja.id} style={styles.card}>
//         <Pressable
//           onPress={() => setSelected(pooja)}
//           accessibilityRole="button"
//         >
//           <View style={styles.imageWrap}>
//             {pooja.image ? (
//               <Image
//                 source={{ uri: pooja.image }}
//                 style={styles.cardImage}
//                 resizeMode="cover"
//               />
//             ) : (
//               <View style={styles.imageFallback}>
//                 <Flower2 size={42} color={C.gold} />

//                 <Text style={styles.fallbackText}>PUNYAKALP</Text>
//               </View>
//             )}

//             <View style={styles.imageShade} />

//             <View style={styles.imageTag}>
//               <Flower2 size={12} color={C.white} />

//               <Text style={styles.imageTagText}>SACRED POOJA</Text>
//             </View>
//           </View>
//         </Pressable>

//         <View style={styles.cardBody}>
//           <Text style={styles.cardTitle} numberOfLines={2}>
//             {name}
//           </Text>

//           {!!pooja.date && (
//             <View style={styles.metaRow}>
//               <CalendarDays size={14} color={C.orange} />

//               <Text style={styles.metaText}>
//                 {formatDate(pooja.date, language)}
//               </Text>

//               {!!pooja.time && (
//                 <>
//                   <Clock3 size={14} color={C.orange} />

//                   <Text style={styles.metaText}>{pooja.time.slice(0, 5)}</Text>
//                 </>
//               )}
//             </View>
//           )}

//           {!!temple && (
//             <View style={styles.metaRow}>
//               <MapPin size={14} color={C.orange} />

//               <Text style={styles.metaText} numberOfLines={1}>
//                 {temple}
//               </Text>
//             </View>
//           )}

//           {!!description && (
//             <Text style={styles.description} numberOfLines={3}>
//               {description}
//             </Text>
//           )}

//           {!!benefits.length && (
//             <View style={styles.benefitsWrap}>
//               {benefits.slice(0, 4).map((benefit, index) => (
//                 <View
//                   key={`${pooja.id}-benefit-${index}`}
//                   style={styles.benefit}
//                 >
//                   <Check size={12} color={C.gold} />

//                   <Text style={styles.benefitText} numberOfLines={1}>
//                     {localizedValue(pooja.raw, 'benefits', language, benefit) ||
//                       benefit}
//                   </Text>
//                 </View>
//               ))}
//             </View>
//           )}

//           <View style={styles.cardFooter}>
//             <Pressable
//               style={styles.bookButton}
//               onPress={() => openBooking(pooja)}
//             >
//               <Text style={styles.bookButtonText}>{t.book}</Text>

//               <ChevronRight size={16} color={C.white} />
//             </Pressable>
//           </View>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="light-content" />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={() => loadPoojas(true)}
//             colors={[C.orange]}
//             tintColor={C.orange}
//           />
//         }
//       >
//         <View style={styles.hero}>
//           <View style={styles.heroOm}>
//             <Text style={styles.omText}>ॐ</Text>
//           </View>

//           <Text style={styles.eyebrow}>{t.eyebrow}</Text>

//           <Text style={styles.heroTitle}>{t.title}</Text>

//           <Text style={styles.heroSubtitle}>{t.subtitle}</Text>

//           <View style={styles.heroAccent} />
//         </View>

//         <View style={styles.content}>
//           <View style={styles.searchBox}>
//             <Search size={19} color={C.muted} />

//             <TextInput
//               value={search}
//               onChangeText={setSearch}
//               placeholder={t.search}
//               placeholderTextColor="#A18A7E"
//               style={styles.searchInput}
//               returnKeyType="search"
//               autoCorrect={false}
//             />

//             {!!search && (
//               <Pressable onPress={() => setSearch('')} hitSlop={8}>
//                 <X size={18} color={C.muted} />
//               </Pressable>
//             )}
//           </View>

//           <View style={styles.filters}>
//             {(
//               [
//                 ['all', t.all],

//                 ['upcoming', t.upcoming],

//                 ['past', t.past],
//               ] as const
//             ).map(([key, label]) => {
//               const active = filter === key;

//               return (
//                 <Pressable
//                   key={key}
//                   onPress={() => setFilter(key)}
//                   style={[styles.filterChip, active && styles.filterChipActive]}
//                 >
//                   <Text
//                     style={[
//                       styles.filterText,
//                       active && styles.filterTextActive,
//                     ]}
//                   >
//                     {label}
//                   </Text>
//                 </Pressable>
//               );
//             })}
//           </View>

//           <View style={styles.listHeading}>
//             <View>
//               <Text style={styles.sectionEyebrow}>PUNYAKALP SERVICES</Text>

//               <Text style={styles.sectionTitle}>{t.results}</Text>
//             </View>

//             <Text style={styles.countText}>{filteredPoojas.length}</Text>
//           </View>

//           {loading ? (
//             <View style={styles.stateBox}>
//               <ActivityIndicator size="large" color={C.orange} />

//               <Text style={styles.stateText}>{t.loading}</Text>
//             </View>
//           ) : error ? (
//             <View style={styles.stateBox}>
//               <Flower2 size={34} color={C.gold} />

//               <Text style={styles.errorText}>{error}</Text>

//               <Pressable
//                 style={styles.retryButton}
//                 onPress={() => loadPoojas()}
//               >
//                 <Text style={styles.retryText}>{t.retry}</Text>
//               </Pressable>
//             </View>
//           ) : filteredPoojas.length === 0 ? (
//             <View style={styles.stateBox}>
//               <Search size={34} color={C.gold} />

//               <Text style={styles.emptyTitle}>{t.noResults}</Text>

//               <Text style={styles.stateText}>{t.noResultsHint}</Text>
//             </View>
//           ) : (
//             <View style={styles.cards}>
//               {filteredPoojas.map(renderPoojaCard)}
//             </View>
//           )}
//         </View>

//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>

//           <Text style={styles.footerText}>PUNYAKALP</Text>

//           <Text style={styles.footerSub}>
//             A journey towards divine blessings
//           </Text>
//         </View>
//       </ScrollView>

//       <Modal
//         visible={!!selected}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setSelected(null)}
//       >
//         {selected && (
//           <View
//             style={[styles.modalBackdrop, { paddingBottom: insets.bottom }]}
//           >
//             <View
//               style={[
//                 styles.modalCard,
//                 { paddingBottom: Math.max(insets.bottom, 24) + 22 },
//               ]}
//             >
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalHeading}>{t.details}</Text>

//                 <Pressable onPress={() => setSelected(null)} hitSlop={10}>
//                   <X size={23} color={C.dark} />
//                 </Pressable>
//               </View>

//               {selected.image ? (
//                 <Image
//                   source={{ uri: selected.image }}
//                   style={styles.modalImage}
//                   resizeMode="cover"
//                 />
//               ) : null}

//               <ScrollView showsVerticalScrollIndicator={false}>
//                 <Text style={styles.modalTitle}>
//                   {localizedValue(
//                     selected.raw,
//                     'name',
//                     language,
//                     selected.name,
//                   )}
//                 </Text>

//                 <Text style={styles.modalDescription}>
//                   {localizedValue(
//                     selected.raw,
//                     'description',
//                     language,
//                     selected.description,
//                   ) || t.noDescription}
//                 </Text>

//                 {!!selected.date && (
//                   <View style={styles.modalMeta}>
//                     <CalendarDays size={16} color={C.orange} />

//                     <Text style={styles.modalMetaText}>
//                       {formatDate(selected.date, language)}
//                     </Text>
//                   </View>
//                 )}

//                 {!!selected.mandir && (
//                   <View style={styles.modalMeta}>
//                     <MapPin size={16} color={C.orange} />

//                     <Text style={styles.modalMetaText}>{selected.mandir}</Text>
//                   </View>
//                 )}

//                 {!!selected.benefits.length && (
//                   <>
//                     <Text style={styles.modalSectionTitle}>{t.benefits}</Text>

//                     {selected.benefits.map((benefit, index) => (
//                       <View key={index} style={styles.modalBenefit}>
//                         <Check size={14} color={C.gold} />

//                         <Text style={styles.modalMetaText}>{benefit}</Text>
//                       </View>
//                     ))}
//                   </>
//                 )}
//               </ScrollView>

//               <Pressable
//                 style={styles.modalBookButton}
//                 onPress={() => {
//                   const pooja = selected;

//                   setSelected(null);

//                   openBooking(pooja);
//                 }}
//               >
//                 <Text style={styles.modalBookText}>{t.book}</Text>

//                 <ChevronRight size={18} color={C.white} />
//               </Pressable>
//             </View>
//           </View>
//         )}
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: C.cream },

//   hero: {
//     backgroundColor: C.primary,

//     paddingHorizontal: 22,

//     paddingTop: 26,

//     paddingBottom: 28,

//     overflow: 'hidden',
//   },

//   heroOm: {
//     position: 'absolute',

//     right: -8,

//     top: -22,

//     opacity: 0.12,
//   },

//   omText: { color: C.white, fontSize: 150, fontWeight: '700' },

//   eyebrow: {
//     color: '#F6C76A',

//     fontSize: 10,

//     fontWeight: '800',

//     letterSpacing: 2.2,
//   },

//   heroTitle: {
//     color: C.white,

//     fontSize: 29,

//     fontWeight: '900',

//     marginTop: 9,
//   },

//   heroSubtitle: {
//     color: '#F7DDD2',

//     fontSize: 13,

//     lineHeight: 20,

//     marginTop: 8,

//     maxWidth: 300,
//   },

//   heroAccent: {
//     width: 54,

//     height: 4,

//     borderRadius: 5,

//     backgroundColor: C.gold,

//     marginTop: 18,
//   },

//   content: { paddingHorizontal: 17, paddingTop: 18 },

//   searchBox: {
//     height: 50,

//     borderRadius: 13,

//     backgroundColor: C.white,

//     borderWidth: 1,

//     borderColor: C.border,

//     paddingHorizontal: 14,

//     flexDirection: 'row',

//     alignItems: 'center',

//     gap: 10,
//   },

//   searchInput: { flex: 1, color: C.text, fontSize: 13, paddingVertical: 0 },

//   filters: { flexDirection: 'row', gap: 9, marginTop: 15, marginBottom: 24 },

//   filterChip: {
//     paddingHorizontal: 15,

//     paddingVertical: 9,

//     borderRadius: 22,

//     borderWidth: 1,

//     borderColor: C.border,

//     backgroundColor: C.card,
//   },

//   filterChipActive: { backgroundColor: C.primary, borderColor: C.primary },

//   filterText: { color: C.muted, fontSize: 12, fontWeight: '700' },

//   filterTextActive: { color: C.white },

//   listHeading: {
//     flexDirection: 'row',

//     justifyContent: 'space-between',

//     alignItems: 'flex-end',

//     marginBottom: 14,
//   },

//   sectionEyebrow: {
//     color: C.orange,

//     fontSize: 9,

//     letterSpacing: 1.8,

//     fontWeight: '800',

//     marginBottom: 5,
//   },

//   sectionTitle: { color: C.dark, fontSize: 20, fontWeight: '900' },

//   countText: {
//     color: C.primary,

//     fontWeight: '800',

//     fontSize: 12,

//     backgroundColor: C.pale,

//     overflow: 'hidden',

//     paddingHorizontal: 11,

//     paddingVertical: 6,

//     borderRadius: 15,
//   },

//   cards: { gap: 17, paddingBottom: 12 },

//   card: {
//     backgroundColor: C.card,

//     borderRadius: 17,

//     overflow: 'hidden',

//     borderWidth: 1,

//     borderColor: C.border,
//   },

//   imageWrap: { height: 205, backgroundColor: C.pale, position: 'relative' },

//   cardImage: { width: '100%', height: '100%' },

//   imageFallback: {
//     flex: 1,

//     alignItems: 'center',

//     justifyContent: 'center',

//     gap: 8,
//   },

//   fallbackText: {
//     color: C.primary,
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 3,
//   },

//   imageShade: {
//     ...StyleSheet.absoluteFill,

//     backgroundColor: 'rgba(61,12,2,0.10)',
//   },

//   imageTag: {
//     position: 'absolute',

//     left: 13,

//     top: 13,

//     backgroundColor: 'rgba(61,12,2,0.78)',

//     paddingHorizontal: 10,

//     paddingVertical: 7,

//     borderRadius: 20,

//     flexDirection: 'row',

//     alignItems: 'center',

//     gap: 5,
//   },

//   imageTagText: {
//     color: C.white,
//     fontSize: 9,
//     fontWeight: '800',
//     letterSpacing: 1,
//   },

//   cardBody: { padding: 15 },

//   cardTitle: { color: C.dark, fontSize: 17, lineHeight: 23, fontWeight: '900' },

//   metaRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     marginTop: 10,
//   },

//   metaText: { color: C.muted, fontSize: 11, flexShrink: 1 },

//   description: {
//     color: '#6E554A',
//     fontSize: 12,
//     lineHeight: 19,
//     marginTop: 12,
//   },

//   benefitsWrap: {
//     flexDirection: 'row',

//     flexWrap: 'wrap',

//     columnGap: 12,

//     rowGap: 8,

//     marginTop: 13,
//   },

//   benefit: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//     maxWidth: '48%',
//   },

//   benefitText: { color: C.muted, fontSize: 10, flexShrink: 1 },

//   cardFooter: {
//     borderTopWidth: 1,

//     borderTopColor: C.border,

//     marginTop: 15,

//     paddingTop: 13,

//     flexDirection: 'row',

//     alignItems: 'center',

//     justifyContent: 'space-between',

//     gap: 10,
//   },

//   price: { color: C.primary, fontSize: 17, fontWeight: '900' },

//   bookButton: {
//     marginLeft: 'auto',

//     backgroundColor: C.orange,

//     borderRadius: 9,

//     paddingHorizontal: 15,

//     paddingVertical: 11,

//     flexDirection: 'row',

//     alignItems: 'center',

//     gap: 4,
//   },

//   bookButtonText: { color: C.white, fontSize: 12, fontWeight: '800' },

//   stateBox: {
//     minHeight: 190,

//     alignItems: 'center',

//     justifyContent: 'center',

//     paddingHorizontal: 22,

//     gap: 12,
//   },

//   stateText: {
//     color: C.muted,
//     fontSize: 12,
//     textAlign: 'center',
//     lineHeight: 19,
//   },

//   errorText: { color: '#B42318', fontSize: 12, textAlign: 'center' },

//   retryButton: {
//     backgroundColor: C.primary,
//     paddingHorizontal: 18,
//     paddingVertical: 10,
//     borderRadius: 9,
//   },

//   retryText: { color: C.white, fontWeight: '800', fontSize: 12 },

//   emptyTitle: { color: C.dark, fontSize: 16, fontWeight: '800' },

//   footer: { alignItems: 'center', paddingVertical: 28 },

//   footerOm: { color: C.gold, fontSize: 31 },

//   footerText: {
//     color: C.primary,
//     fontSize: 11,
//     fontWeight: '900',
//     letterSpacing: 4,
//     marginTop: 5,
//   },

//   footerSub: { color: C.muted, fontSize: 10, marginTop: 5 },

//   modalBackdrop: {
//     flex: 1,

//     backgroundColor: 'rgba(25,10,5,0.58)',

//     justifyContent: 'flex-end',
//   },

//   modalCard: {
//     backgroundColor: C.cream,

//     borderTopLeftRadius: 23,

//     borderTopRightRadius: 23,

//     maxHeight: '90%',

//     paddingHorizontal: 18,

//     paddingTop: 18,

//     paddingBottom: 46,
//   },

//   modalHeader: {
//     flexDirection: 'row',

//     justifyContent: 'space-between',

//     alignItems: 'center',

//     marginBottom: 14,
//   },

//   modalHeading: { color: C.dark, fontSize: 17, fontWeight: '900' },

//   modalImage: {
//     width: '100%',
//     height: 185,
//     borderRadius: 14,
//     marginBottom: 15,
//   },

//   modalTitle: {
//     color: C.dark,
//     fontSize: 20,
//     fontWeight: '900',
//     lineHeight: 27,
//   },

//   modalDescription: {
//     color: C.muted,
//     fontSize: 13,
//     lineHeight: 21,
//     marginTop: 10,
//   },

//   modalMeta: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//     marginTop: 12,
//   },

//   modalMetaText: { color: C.muted, fontSize: 12, flexShrink: 1 },

//   modalSectionTitle: {
//     color: C.dark,
//     fontSize: 15,
//     fontWeight: '800',
//     marginTop: 18,
//     marginBottom: 9,
//   },

//   modalBenefit: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//     marginBottom: 8,
//   },

//   modalBookButton: {
//     backgroundColor: C.orange,

//     borderRadius: 11,

//     paddingVertical: 14,

//     marginTop: 16,

//     flexDirection: 'row',

//     alignItems: 'center',

//     justifyContent: 'center',

//     gap: 6,
//   },

//   modalBookText: { color: C.white, fontSize: 14, fontWeight: '900' },
// });

// import React, { useCallback, useEffect, useMemo, useState } from 'react';

// import {
//   ActivityIndicator,
//   Image,
//   Modal,
//   Pressable,
//   RefreshControl,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';

// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import {
//   CalendarDays,
//   Check,
//   ChevronRight,
//   Clock3,
//   Flower2,
//   MapPin,
//   Search,
//   X,
// } from 'lucide-react-native';

// import api from '../../services/api';

// import type { Language } from '../../types/auth.types';

// import { useNavigation } from '@react-navigation/native';

// import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

// import type { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// };

// type Pooja = {
//   id: string;

//   name: string;

//   description: string;

//   image: string;

//   price: string;

//   duration: string;

//   date: string;

//   time: string;

//   mandir: string;

//   benefits: string[];

//   seats?: number;

//   raw: any;
// };

// const C = {
//   primary: '#8B1A1A',

//   dark: '#3D0C02',

//   orange: '#E8620A',

//   gold: '#C8960C',

//   cream: '#FFF9F5',

//   card: '#FFFBF7',

//   pale: '#F5E0CC',

//   text: '#3D0C02',

//   muted: '#80675B',

//   border: 'rgba(61,12,2,0.12)',

//   white: '#FFFFFF',
// };

// const copy = {
//   en: {
//     eyebrow: 'SACRED EXPERIENCES',

//     title: 'Book a Pooja',

//     subtitle: 'Choose a sacred ritual and receive divine blessings.',
//     guestNote: 'Explore freely · Sign in only when you are ready to pay',

//     search: 'Search pooja or temple...',

//     all: 'All Poojas',

//     upcoming: 'Upcoming',

//     past: 'Past',

//     results: 'Available Poojas',

//     noResults: 'No poojas found',

//     noResultsHint: 'Try another search or change the filter.',

//     loading: 'Loading sacred poojas...',

//     retry: 'Try Again',

//     date: 'Date',

//     temple: 'Temple',

//     benefits: 'Benefits',

//     book: 'Book Now',

//     details: 'Pooja Details',

//     close: 'Close',

//     loginRequired: 'Login required',

//     loginMessage: 'Please login to continue with your pooja booking.',

//     bookingNext: 'Booking flow',

//     bookingMessage:
//       'Pooja details are ready. The package and booking steps will be connected next.',

//     noDate: 'Date to be announced',

//     noDescription: 'Details will be updated soon.',
//   },

//   mr: {
//     eyebrow: 'पवित्र अनुभव',

//     title: 'पूजा बुक करा',

//     subtitle: 'पवित्र पूजा निवडा आणि देवीचा आशीर्वाद मिळवा.',
//     guestNote: 'मोकळेपणाने पाहा · पेमेंटच्या वेळीच लॉगिन करा',

//     search: 'पूजा किंवा मंदिर शोधा...',

//     all: 'सर्व पूजा',

//     upcoming: 'आगामी',

//     past: 'झालेल्या',

//     results: 'उपलब्ध पूजा',

//     noResults: 'पूजा सापडली नाही',

//     noResultsHint: 'दुसरा शब्द शोधा किंवा फिल्टर बदला.',

//     loading: 'पूजा लोड होत आहेत...',

//     retry: 'पुन्हा प्रयत्न करा',

//     date: 'तारीख',

//     temple: 'मंदिर',

//     benefits: 'फायदे',

//     book: 'आता बुक करा',

//     details: 'पूजेचा तपशील',

//     close: 'बंद करा',

//     loginRequired: 'लॉगिन आवश्यक',

//     loginMessage: 'पूजा बुक करण्यासाठी कृपया लॉगिन करा.',

//     bookingNext: 'बुकिंग प्रक्रिया',

//     bookingMessage:
//       'पूजेचा तपशील तयार आहे. पॅकेज आणि बुकिंग प्रक्रिया पुढे जोडू.',

//     noDate: 'तारीख लवकरच जाहीर होईल',

//     noDescription: 'तपशील लवकरच अपडेट केले जातील.',
//   },

//   hi: {
//     eyebrow: 'पवित्र अनुभव',

//     title: 'पूजा बुक करें',

//     subtitle: 'पवित्र पूजा चुनें और देवी का आशीर्वाद प्राप्त करें।',
//     guestNote: 'बिना लॉगिन देखें · पेमेंट के समय ही लॉगिन करें',

//     search: 'पूजा या मंदिर खोजें...',

//     all: 'सभी पूजाएं',

//     upcoming: 'आगामी',

//     past: 'हो चुकी',

//     results: 'उपलब्ध पूजाएं',

//     noResults: 'कोई पूजा नहीं मिली',

//     noResultsHint: 'दूसरा शब्द खोजें या फ़िल्टर बदलें।',

//     loading: 'पूजाएं लोड हो रही हैं...',

//     retry: 'फिर कोशिश करें',

//     date: 'तारीख',

//     temple: 'मंदिर',

//     benefits: 'लाभ',

//     book: 'अभी बुक करें',

//     details: 'पूजा का विवरण',

//     close: 'बंद करें',

//     loginRequired: 'लॉगिन आवश्यक',

//     loginMessage: 'पूजा बुक करने के लिए कृपया लॉगिन करें।',

//     bookingNext: 'बुकिंग प्रक्रिया',

//     bookingMessage:
//       'पूजा का विवरण तैयार है। पैकेज और बुकिंग प्रक्रिया आगे जोड़ी जाएगी।',

//     noDate: 'तारीख जल्द घोषित होगी',

//     noDescription: 'विवरण जल्द अपडेट किया जाएगा।',
//   },
// };

// function safeJsonArray(value: any): string[] {
//   if (Array.isArray(value)) return value.map(String).filter(Boolean);

//   if (typeof value === 'string' && value.trim()) {
//     try {
//       const parsed = JSON.parse(value);

//       return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
//     } catch {
//       return value
//         .split(',')
//         .map(item => item.trim())
//         .filter(Boolean);
//     }
//   }

//   return [];
// }

// function localizedValue(
//   item: any,
//   field: string,
//   language: Language,
//   fallback: any,
// ) {
//   if (language === 'en') return fallback ?? '';

//   const candidates = [
//     `${field}_${language}`,

//     `${language}_${field}`,

//     `${field}${language.toUpperCase()}`,

//     `${field}_${language === 'mr' ? 'marathi' : 'hindi'}`,

//     `${language === 'mr' ? 'marathi' : 'hindi'}_${field}`,
//   ];

//   for (const key of candidates) {
//     if (item?.[key]) return item[key];
//   }

//   return fallback ?? '';
// }

// function getServerOrigin() {
//   const base = api.defaults.baseURL || '';
//   return base.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
// }

// function resolveImage(path?: string) {
//   if (!path) return '';
//   if (/^https?:\/\//i.test(path)) return path;
//   const origin = getServerOrigin();
//   return `${origin}/${String(path).replace(/^\/+/, '')}`;
// }

// function formatDate(value: any, language: Language) {
//   if (!value) return '';

//   const date = new Date(value);

//   if (Number.isNaN(date.getTime())) return '';

//   const locale =
//     language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

//   return date.toLocaleDateString(locale, {
//     day: 'numeric',

//     month: 'short',

//     year: 'numeric',
//   });
// }

// function normalizePooja(item: any, index: number): Pooja {
//   return {
//     id: String(item.pooja_id ?? item.id ?? index + 1),

//     name: String(item.name ?? 'Pooja'),

//     description: String(item.description ?? item.desc ?? ''),

//     image: resolveImage(item.image_url ?? item.image ?? ''),

//     price: String(item.price ?? ''),

//     duration: String(item.duration ?? ''),

//     date: String(item.pooja_date ?? ''),

//     time: String(item.pooja_time ?? ''),

//     mandir: String(item.mandir_details ?? ''),

//     benefits: safeJsonArray(item.benefits),

//     seats: item.seats == null ? undefined : Number(item.seats),

//     raw: item,
//   };
// }

// export default function PoojaScreen({ language }: Props) {
//   const navigation =
//     useNavigation<
//       NativeStackNavigationProp<BookingStackParamList, 'PoojaList'>
//     >();

//   const insets = useSafeAreaInsets();

//   const t = copy[language];

//   const [poojas, setPoojas] = useState<Pooja[]>([]);

//   const [loading, setLoading] = useState(true);

//   const [refreshing, setRefreshing] = useState(false);

//   const [error, setError] = useState('');

//   const [search, setSearch] = useState('');

//   const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

//   const [selected, setSelected] = useState<Pooja | null>(null);

//   const loadPoojas = useCallback(async (isRefresh = false) => {
//     if (isRefresh) setRefreshing(true);
//     else setLoading(true);

//     setError('');

//     try {
//       const response = await api.get('/poojas');

//       const items = response.data?.poojas;

//       if (!Array.isArray(items)) {
//         throw new Error(
//           'Unexpected pooja API response. Expected response.data.poojas.',
//         );
//       }

//       const normalized = items.map(normalizePooja);

//       normalized.sort((a, b) => {
//         if (!a.date) return 1;

//         if (!b.date) return -1;

//         return new Date(a.date).getTime() - new Date(b.date).getTime();
//       });

//       setPoojas(normalized);
//     } catch (err: any) {
//       console.log('Pooja list API error:', err?.response?.data || err);

//       setError(
//         err?.response?.data?.message ||
//           err?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);

//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const filteredPoojas = useMemo(() => {
//     const today = new Date();

//     today.setHours(0, 0, 0, 0);

//     const query = search.trim().toLowerCase();

//     return poojas.filter(pooja => {
//       const date = pooja.date ? new Date(pooja.date) : null;

//       if (date) date.setHours(0, 0, 0, 0);

//       const matchesFilter =
//         filter === 'all' ||
//         (filter === 'upcoming' && (!date || date >= today)) ||
//         (filter === 'past' && !!date && date < today);

//       const localizedName = String(
//         localizedValue(pooja.raw, 'name', language, pooja.name),
//       );

//       const localizedTemple = String(
//         localizedValue(pooja.raw, 'mandir_details', language, pooja.mandir),
//       );

//       const matchesSearch =
//         !query ||
//         localizedName.toLowerCase().includes(query) ||
//         pooja.description.toLowerCase().includes(query) ||
//         localizedTemple.toLowerCase().includes(query);

//       return matchesFilter && matchesSearch;
//     });
//   }, [poojas, search, filter, language]);

//   // Guest users can browse and complete all booking steps.
//   // Authentication is requested only when they reach payment.
//   const openBooking = (pooja: Pooja) => {
//     navigation.navigate('PackageSelection', {
//       selectedPooja: pooja.raw,
//     });
//   };

//   const renderPoojaCard = (pooja: Pooja) => {
//     const name = localizedValue(pooja.raw, 'name', language, pooja.name);

//     const description = localizedValue(
//       pooja.raw,

//       'description',

//       language,

//       pooja.description,
//     );

//     const temple = localizedValue(
//       pooja.raw,

//       'mandir_details',

//       language,

//       pooja.mandir,
//     );

//     const benefits = pooja.benefits;

//     return (
//       <View key={pooja.id} style={styles.card}>
//         <Pressable
//           onPress={() => setSelected(pooja)}
//           accessibilityRole="button"
//         >
//           <View style={styles.imageWrap}>
//             {pooja.image ? (
//               <Image
//                 source={{ uri: pooja.image }}
//                 style={styles.cardImage}
//                 resizeMode="cover"
//               />
//             ) : (
//               <View style={styles.imageFallback}>
//                 <Flower2 size={42} color={C.gold} />

//                 <Text style={styles.fallbackText}>PUNYAKALP</Text>
//               </View>
//             )}

//             <View style={styles.imageShade} />

//             <View style={styles.imageTag}>
//               <Flower2 size={12} color={C.white} />

//               <Text style={styles.imageTagText}>SACRED POOJA</Text>
//             </View>
//           </View>
//         </Pressable>

//         <View style={styles.cardBody}>
//           <Text style={styles.cardTitle} numberOfLines={2}>
//             {name}
//           </Text>

//           {!!pooja.date && (
//             <View style={styles.metaRow}>
//               <CalendarDays size={14} color={C.orange} />

//               <Text style={styles.metaText}>
//                 {formatDate(pooja.date, language)}
//               </Text>

//               {!!pooja.time && (
//                 <>
//                   <Clock3 size={14} color={C.orange} />

//                   <Text style={styles.metaText}>{pooja.time.slice(0, 5)}</Text>
//                 </>
//               )}
//             </View>
//           )}

//           {!!temple && (
//             <View style={styles.metaRow}>
//               <MapPin size={14} color={C.orange} />

//               <Text style={styles.metaText} numberOfLines={1}>
//                 {temple}
//               </Text>
//             </View>
//           )}

//           {!!description && (
//             <Text style={styles.description} numberOfLines={3}>
//               {description}
//             </Text>
//           )}

//           {!!benefits.length && (
//             <View style={styles.benefitsWrap}>
//               {benefits.slice(0, 4).map((benefit, index) => (
//                 <View
//                   key={`${pooja.id}-benefit-${index}`}
//                   style={styles.benefit}
//                 >
//                   <Check size={12} color={C.gold} />

//                   <Text style={styles.benefitText} numberOfLines={1}>
//                     {localizedValue(pooja.raw, 'benefits', language, benefit) ||
//                       benefit}
//                   </Text>
//                 </View>
//               ))}
//             </View>
//           )}

//           <View style={styles.cardFooter}>
//             <Pressable
//               style={styles.bookButton}
//               onPress={() => openBooking(pooja)}
//             >
//               <Text style={styles.bookButtonText}>{t.book}</Text>

//               <ChevronRight size={16} color={C.white} />
//             </Pressable>
//           </View>
//         </View>
//       </View>
//     );
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="light-content" />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={() => loadPoojas(true)}
//             colors={[C.orange]}
//             tintColor={C.orange}
//           />
//         }
//       >
//         <View style={styles.hero}>
//           <View style={styles.heroOm}>
//             <Text style={styles.omText}>ॐ</Text>
//           </View>

//           <Text style={styles.eyebrow}>{t.eyebrow}</Text>

//           <Text style={styles.heroTitle}>{t.title}</Text>

//           <Text style={styles.heroSubtitle}>{t.subtitle}</Text>
//           <View style={styles.guestNotePill}>
//             <Check size={12} color={C.gold} />
//             <Text style={styles.guestNoteText}>{t.guestNote}</Text>
//           </View>

//           <View style={styles.heroAccent} />
//         </View>

//         <View style={styles.content}>
//           <View style={styles.searchBox}>
//             <Search size={19} color={C.muted} />

//             <TextInput
//               value={search}
//               onChangeText={setSearch}
//               placeholder={t.search}
//               placeholderTextColor="#A18A7E"
//               style={styles.searchInput}
//               returnKeyType="search"
//               autoCorrect={false}
//             />

//             {!!search && (
//               <Pressable onPress={() => setSearch('')} hitSlop={8}>
//                 <X size={18} color={C.muted} />
//               </Pressable>
//             )}
//           </View>

//           <View style={styles.filters}>
//             {(
//               [
//                 ['all', t.all],

//                 ['upcoming', t.upcoming],

//                 ['past', t.past],
//               ] as const
//             ).map(([key, label]) => {
//               const active = filter === key;

//               return (
//                 <Pressable
//                   key={key}
//                   onPress={() => setFilter(key)}
//                   style={[styles.filterChip, active && styles.filterChipActive]}
//                 >
//                   <Text
//                     style={[
//                       styles.filterText,
//                       active && styles.filterTextActive,
//                     ]}
//                   >
//                     {label}
//                   </Text>
//                 </Pressable>
//               );
//             })}
//           </View>

//           <View style={styles.listHeading}>
//             <View>
//               <Text style={styles.sectionEyebrow}>PUNYAKALP SERVICES</Text>

//               <Text style={styles.sectionTitle}>{t.results}</Text>
//             </View>

//             <Text style={styles.countText}>{filteredPoojas.length}</Text>
//           </View>

//           {loading ? (
//             <View style={styles.stateBox}>
//               <ActivityIndicator size="large" color={C.orange} />

//               <Text style={styles.stateText}>{t.loading}</Text>
//             </View>
//           ) : error ? (
//             <View style={styles.stateBox}>
//               <Flower2 size={34} color={C.gold} />

//               <Text style={styles.errorText}>{error}</Text>

//               <Pressable
//                 style={styles.retryButton}
//                 onPress={() => loadPoojas()}
//               >
//                 <Text style={styles.retryText}>{t.retry}</Text>
//               </Pressable>
//             </View>
//           ) : filteredPoojas.length === 0 ? (
//             <View style={styles.stateBox}>
//               <Search size={34} color={C.gold} />

//               <Text style={styles.emptyTitle}>{t.noResults}</Text>

//               <Text style={styles.stateText}>{t.noResultsHint}</Text>
//             </View>
//           ) : (
//             <View style={styles.cards}>
//               {filteredPoojas.map(renderPoojaCard)}
//             </View>
//           )}
//         </View>

//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>

//           <Text style={styles.footerText}>PUNYAKALP</Text>

//           <Text style={styles.footerSub}>
//             A journey towards divine blessings
//           </Text>
//         </View>
//       </ScrollView>

//       <Modal
//         visible={!!selected}
//         transparent
//         animationType="slide"
//         onRequestClose={() => setSelected(null)}
//       >
//         {selected && (
//           <View
//             style={[styles.modalBackdrop, { paddingBottom: insets.bottom }]}
//           >
//             <View
//               style={[
//                 styles.modalCard,
//                 { paddingBottom: Math.max(insets.bottom, 24) + 22 },
//               ]}
//             >
//               <View style={styles.modalHeader}>
//                 <Text style={styles.modalHeading}>{t.details}</Text>

//                 <Pressable onPress={() => setSelected(null)} hitSlop={10}>
//                   <X size={23} color={C.dark} />
//                 </Pressable>
//               </View>

//               {selected.image ? (
//                 <Image
//                   source={{ uri: selected.image }}
//                   style={styles.modalImage}
//                   resizeMode="cover"
//                 />
//               ) : null}

//               <ScrollView showsVerticalScrollIndicator={false}>
//                 <Text style={styles.modalTitle}>
//                   {localizedValue(
//                     selected.raw,
//                     'name',
//                     language,
//                     selected.name,
//                   )}
//                 </Text>

//                 <Text style={styles.modalDescription}>
//                   {localizedValue(
//                     selected.raw,
//                     'description',
//                     language,
//                     selected.description,
//                   ) || t.noDescription}
//                 </Text>

//                 {!!selected.date && (
//                   <View style={styles.modalMeta}>
//                     <CalendarDays size={16} color={C.orange} />

//                     <Text style={styles.modalMetaText}>
//                       {formatDate(selected.date, language)}
//                     </Text>
//                   </View>
//                 )}

//                 {!!selected.mandir && (
//                   <View style={styles.modalMeta}>
//                     <MapPin size={16} color={C.orange} />

//                     <Text style={styles.modalMetaText}>{selected.mandir}</Text>
//                   </View>
//                 )}

//                 {!!selected.benefits.length && (
//                   <>
//                     <Text style={styles.modalSectionTitle}>{t.benefits}</Text>

//                     {selected.benefits.map((benefit, index) => (
//                       <View key={index} style={styles.modalBenefit}>
//                         <Check size={14} color={C.gold} />

//                         <Text style={styles.modalMetaText}>{benefit}</Text>
//                       </View>
//                     ))}
//                   </>
//                 )}
//               </ScrollView>

//               <Pressable
//                 style={styles.modalBookButton}
//                 onPress={() => {
//                   const pooja = selected;

//                   setSelected(null);

//                   openBooking(pooja);
//                 }}
//               >
//                 <Text style={styles.modalBookText}>{t.book}</Text>

//                 <ChevronRight size={18} color={C.white} />
//               </Pressable>
//             </View>
//           </View>
//         )}
//       </Modal>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: C.cream },

//   hero: {
//     backgroundColor: C.primary,

//     paddingHorizontal: 22,

//     paddingTop: 26,

//     paddingBottom: 28,

//     overflow: 'hidden',
//   },

//   heroOm: {
//     position: 'absolute',

//     right: -8,

//     top: -22,

//     opacity: 0.12,
//   },

//   omText: { color: C.white, fontSize: 150, fontWeight: '700' },

//   eyebrow: {
//     color: '#F6C76A',

//     fontSize: 10,

//     fontWeight: '800',

//     letterSpacing: 2.2,
//   },

//   heroTitle: {
//     color: C.white,

//     fontSize: 29,

//     fontWeight: '900',

//     marginTop: 9,
//   },

//   heroSubtitle: {
//     color: '#F7DDD2',

//     fontSize: 13,

//     lineHeight: 20,

//     marginTop: 8,

//     maxWidth: 300,
//   },

//   guestNotePill: {
//     alignSelf: 'flex-start',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     marginTop: 15,
//     paddingHorizontal: 11,
//     paddingVertical: 8,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: 'rgba(246,199,106,0.42)',
//     backgroundColor: 'rgba(61,12,2,0.22)',
//   },
//   guestNoteText: {
//     color: '#FBE7C2',
//     fontSize: 10,
//     fontWeight: '700',
//   },
//   heroAccent: {
//     width: 54,

//     height: 4,

//     borderRadius: 5,

//     backgroundColor: C.gold,

//     marginTop: 18,
//   },

//   content: { paddingHorizontal: 17, paddingTop: 18 },

//   searchBox: {
//     height: 50,

//     borderRadius: 13,

//     backgroundColor: C.white,

//     borderWidth: 1,

//     borderColor: C.border,

//     paddingHorizontal: 14,

//     flexDirection: 'row',

//     alignItems: 'center',

//     gap: 10,
//   },

//   searchInput: { flex: 1, color: C.text, fontSize: 13, paddingVertical: 0 },

//   filters: { flexDirection: 'row', gap: 9, marginTop: 15, marginBottom: 24 },

//   filterChip: {
//     paddingHorizontal: 15,

//     paddingVertical: 9,

//     borderRadius: 22,

//     borderWidth: 1,

//     borderColor: C.border,

//     backgroundColor: C.card,
//   },

//   filterChipActive: { backgroundColor: C.primary, borderColor: C.primary },

//   filterText: { color: C.muted, fontSize: 12, fontWeight: '700' },

//   filterTextActive: { color: C.white },

//   listHeading: {
//     flexDirection: 'row',

//     justifyContent: 'space-between',

//     alignItems: 'flex-end',

//     marginBottom: 14,
//   },

//   sectionEyebrow: {
//     color: C.orange,

//     fontSize: 9,

//     letterSpacing: 1.8,

//     fontWeight: '800',

//     marginBottom: 5,
//   },

//   sectionTitle: { color: C.dark, fontSize: 20, fontWeight: '900' },

//   countText: {
//     color: C.primary,

//     fontWeight: '800',

//     fontSize: 12,

//     backgroundColor: C.pale,

//     overflow: 'hidden',

//     paddingHorizontal: 11,

//     paddingVertical: 6,

//     borderRadius: 15,
//   },

//   cards: { gap: 17, paddingBottom: 12 },

//   card: {
//     backgroundColor: C.card,

//     borderRadius: 17,

//     overflow: 'hidden',

//     borderWidth: 1,

//     borderColor: C.border,
//   },

//   imageWrap: { height: 205, backgroundColor: C.pale, position: 'relative' },

//   cardImage: { width: '100%', height: '100%' },

//   imageFallback: {
//     flex: 1,

//     alignItems: 'center',

//     justifyContent: 'center',

//     gap: 8,
//   },

//   fallbackText: {
//     color: C.primary,
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 3,
//   },

//   imageShade: {
//     ...StyleSheet.absoluteFill,

//     backgroundColor: 'rgba(61,12,2,0.10)',
//   },

//   imageTag: {
//     position: 'absolute',

//     left: 13,

//     top: 13,

//     backgroundColor: 'rgba(61,12,2,0.78)',

//     paddingHorizontal: 10,

//     paddingVertical: 7,

//     borderRadius: 20,

//     flexDirection: 'row',

//     alignItems: 'center',

//     gap: 5,
//   },

//   imageTagText: {
//     color: C.white,
//     fontSize: 9,
//     fontWeight: '800',
//     letterSpacing: 1,
//   },

//   cardBody: { padding: 15 },

//   cardTitle: { color: C.dark, fontSize: 17, lineHeight: 23, fontWeight: '900' },

//   metaRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     marginTop: 10,
//   },

//   metaText: { color: C.muted, fontSize: 11, flexShrink: 1 },

//   description: {
//     color: '#6E554A',
//     fontSize: 12,
//     lineHeight: 19,
//     marginTop: 12,
//   },

//   benefitsWrap: {
//     flexDirection: 'row',

//     flexWrap: 'wrap',

//     columnGap: 12,

//     rowGap: 8,

//     marginTop: 13,
//   },

//   benefit: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//     maxWidth: '48%',
//   },

//   benefitText: { color: C.muted, fontSize: 10, flexShrink: 1 },

//   cardFooter: {
//     borderTopWidth: 1,

//     borderTopColor: C.border,

//     marginTop: 15,

//     paddingTop: 13,

//     flexDirection: 'row',

//     alignItems: 'center',

//     justifyContent: 'space-between',

//     gap: 10,
//   },

//   price: { color: C.primary, fontSize: 17, fontWeight: '900' },

//   bookButton: {
//     marginLeft: 'auto',

//     backgroundColor: C.orange,

//     borderRadius: 9,

//     paddingHorizontal: 15,

//     paddingVertical: 11,

//     flexDirection: 'row',

//     alignItems: 'center',

//     gap: 4,
//   },

//   bookButtonText: { color: C.white, fontSize: 12, fontWeight: '800' },

//   stateBox: {
//     minHeight: 190,

//     alignItems: 'center',

//     justifyContent: 'center',

//     paddingHorizontal: 22,

//     gap: 12,
//   },

//   stateText: {
//     color: C.muted,
//     fontSize: 12,
//     textAlign: 'center',
//     lineHeight: 19,
//   },

//   errorText: { color: '#B42318', fontSize: 12, textAlign: 'center' },

//   retryButton: {
//     backgroundColor: C.primary,
//     paddingHorizontal: 18,
//     paddingVertical: 10,
//     borderRadius: 9,
//   },

//   retryText: { color: C.white, fontWeight: '800', fontSize: 12 },

//   emptyTitle: { color: C.dark, fontSize: 16, fontWeight: '800' },

//   footer: { alignItems: 'center', paddingVertical: 28 },

//   footerOm: { color: C.gold, fontSize: 31 },

//   footerText: {
//     color: C.primary,
//     fontSize: 11,
//     fontWeight: '900',
//     letterSpacing: 4,
//     marginTop: 5,
//   },

//   footerSub: { color: C.muted, fontSize: 10, marginTop: 5 },

//   modalBackdrop: {
//     flex: 1,

//     backgroundColor: 'rgba(25,10,5,0.58)',

//     justifyContent: 'flex-end',
//   },

//   modalCard: {
//     backgroundColor: C.cream,

//     borderTopLeftRadius: 23,

//     borderTopRightRadius: 23,

//     maxHeight: '90%',

//     paddingHorizontal: 18,

//     paddingTop: 18,

//     paddingBottom: 46,
//   },

//   modalHeader: {
//     flexDirection: 'row',

//     justifyContent: 'space-between',

//     alignItems: 'center',

//     marginBottom: 14,
//   },

//   modalHeading: { color: C.dark, fontSize: 17, fontWeight: '900' },

//   modalImage: {
//     width: '100%',
//     height: 185,
//     borderRadius: 14,
//     marginBottom: 15,
//   },

//   modalTitle: {
//     color: C.dark,
//     fontSize: 20,
//     fontWeight: '900',
//     lineHeight: 27,
//   },

//   modalDescription: {
//     color: C.muted,
//     fontSize: 13,
//     lineHeight: 21,
//     marginTop: 10,
//   },

//   modalMeta: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//     marginTop: 12,
//   },

//   modalMetaText: { color: C.muted, fontSize: 12, flexShrink: 1 },

//   modalSectionTitle: {
//     color: C.dark,
//     fontSize: 15,
//     fontWeight: '800',
//     marginTop: 18,
//     marginBottom: 9,
//   },

//   modalBenefit: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//     marginBottom: 8,
//   },

//   modalBookButton: {
//     backgroundColor: C.orange,

//     borderRadius: 11,

//     paddingVertical: 14,

//     marginTop: 16,

//     flexDirection: 'row',

//     alignItems: 'center',

//     justifyContent: 'center',

//     gap: 6,
//   },

//   modalBookText: { color: C.white, fontSize: 14, fontWeight: '900' },
// });

import React, { useCallback, useEffect, useMemo, useState } from 'react';

import {
  ActivityIndicator,
  Image,
  Modal,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Flower2,
  MapPin,
  Search,
  X,
} from 'lucide-react-native';

import api from '../../services/api';

import type { Language } from '../../types/auth.types';
import { useAuth } from '../../context/AuthContext';
import AppHeader from '../../components/common/AppHeader';

import { useNavigation } from '@react-navigation/native';

import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import type { BookingStackParamList } from '../../types/booking.types';

type Props = {
  language: Language;
};

type Pooja = {
  id: string;

  name: string;

  description: string;

  image: string;

  price: string;

  duration: string;

  date: string;

  time: string;

  mandir: string;

  benefits: string[];

  seats?: number;

  raw: any;
};

const C = {
  primary: '#8B1A1A',

  dark: '#3D0C02',

  orange: '#E8620A',

  gold: '#C8960C',

  cream: '#FFF9F5',

  card: '#FFFBF7',

  pale: '#F5E0CC',

  text: '#3D0C02',

  muted: '#80675B',

  border: 'rgba(61,12,2,0.12)',

  white: '#FFFFFF',

  button: '#8B1E10',
};

const copy = {
  en: {
    eyebrow: 'SACRED EXPERIENCES',

    title: 'Book a Pooja',

    pageHeading: 'Explore Upcoming Pujas',

    subtitle: 'Choose a sacred ritual and receive divine blessings.',

    guestNote: 'Explore freely · Sign in only when you are ready to pay',

    search: 'Search pooja or temple...',

    all: 'All Poojas',

    upcoming: 'Upcoming',

    past: 'Past',

    results: 'Available Poojas',

    noResults: 'No poojas found',

    noResultsHint: 'Try another search or change the filter.',

    loading: 'Loading sacred poojas...',

    retry: 'Try Again',

    date: 'Date',

    temple: 'Temple',

    benefits: 'Benefits',

    book: 'Book Now',

    details: 'Pooja Details',

    close: 'Close',

    loginRequired: 'Login required',

    loginMessage: 'Please login to continue with your pooja booking.',

    bookingNext: 'Booking flow',

    bookingMessage:
      'Pooja details are ready. The package and booking steps will be connected next.',

    noDate: 'Date to be announced',

    noDescription: 'Details will be updated soon.',
  },

  mr: {
    eyebrow: 'पवित्र अनुभव',

    title: 'पूजा बुक करा',

    pageHeading: 'आगामी पूजा पहा',

    subtitle: 'पवित्र पूजा निवडा आणि देवीचा आशीर्वाद मिळवा.',

    guestNote: 'मोकळेपणाने पाहा · पेमेंटच्या वेळीच लॉगिन करा',

    search: 'पूजा किंवा मंदिर शोधा...',

    all: 'सर्व पूजा',

    upcoming: 'आगामी',

    past: 'झालेल्या',

    results: 'उपलब्ध पूजा',

    noResults: 'पूजा सापडली नाही',

    noResultsHint: 'दुसरा शब्द शोधा किंवा फिल्टर बदला.',

    loading: 'पूजा लोड होत आहेत...',

    retry: 'पुन्हा प्रयत्न करा',

    date: 'तारीख',

    temple: 'मंदिर',

    benefits: 'फायदे',

    book: 'आता बुक करा',

    details: 'पूजेचा तपशील',

    close: 'बंद करा',

    loginRequired: 'लॉगिन आवश्यक',

    loginMessage: 'पूजा बुक करण्यासाठी कृपया लॉगिन करा.',

    bookingNext: 'बुकिंग प्रक्रिया',

    bookingMessage:
      'पूजेचा तपशील तयार आहे. पॅकेज आणि बुकिंग प्रक्रिया पुढे जोडू.',

    noDate: 'तारीख लवकरच जाहीर होईल',

    noDescription: 'तपशील लवकरच अपडेट केले जातील.',
  },

  hi: {
    eyebrow: 'पवित्र अनुभव',

    title: 'पूजा बुक करें',

    pageHeading: 'आगामी पूजाएं देखें',

    subtitle: 'पवित्र पूजा चुनें और देवी का आशीर्वाद प्राप्त करें।',

    guestNote: 'बिना लॉगिन देखें · पेमेंट के समय ही लॉगिन करें',

    search: 'पूजा या मंदिर खोजें...',

    all: 'सभी पूजाएं',

    upcoming: 'आगामी',

    past: 'हो चुकी',

    results: 'उपलब्ध पूजाएं',

    noResults: 'कोई पूजा नहीं मिली',

    noResultsHint: 'दूसरा शब्द खोजें या फ़िल्टर बदलें।',

    loading: 'पूजाएं लोड हो रही हैं...',

    retry: 'फिर कोशिश करें',

    date: 'तारीख',

    temple: 'मंदिर',

    benefits: 'लाभ',

    book: 'अभी बुक करें',

    details: 'पूजा का विवरण',

    close: 'बंद करें',

    loginRequired: 'लॉगिन आवश्यक',

    loginMessage: 'पूजा बुक करने के लिए कृपया लॉगिन करें।',

    bookingNext: 'बुकिंग प्रक्रिया',

    bookingMessage:
      'पूजा का विवरण तैयार है। पैकेज और बुकिंग प्रक्रिया आगे जोड़ी जाएगी।',

    noDate: 'तारीख जल्द घोषित होगी',

    noDescription: 'विवरण जल्द अपडेट किया जाएगा।',
  },
};

function safeJsonArray(value: any): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);

  if (typeof value === 'string' && value.trim()) {
    try {
      const parsed = JSON.parse(value);

      return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
    } catch {
      return value

        .split(',')

        .map(item => item.trim())

        .filter(Boolean);
    }
  }

  return [];
}

function localizedValue(
  item: any,

  field: string,

  language: Language,

  fallback: any,
) {
  if (language === 'en') return fallback ?? '';

  const candidates = [
    `${field}_${language}`,

    `${language}_${field}`,

    `${field}${language.toUpperCase()}`,

    `${field}_${language === 'mr' ? 'marathi' : 'hindi'}`,

    `${language === 'mr' ? 'marathi' : 'hindi'}_${field}`,
  ];

  for (const key of candidates) {
    if (item?.[key]) return item[key];
  }

  return fallback ?? '';
}

function getServerOrigin() {
  const base = api.defaults.baseURL || '';
  return base.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
}

function resolveImage(path?: string) {
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  const origin = getServerOrigin();
  return `${origin}/${String(path).replace(/^\/+/, '')}`;
}

function formatDate(value: any, language: Language) {
  if (!value) return '';

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return '';

  const locale =
    language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

  return date.toLocaleDateString(locale, {
    day: 'numeric',

    month: 'short',

    year: 'numeric',
  });
}

function normalizePooja(item: any, index: number): Pooja {
  return {
    id: String(item.pooja_id ?? item.id ?? index + 1),

    name: String(item.name ?? 'Pooja'),

    description: String(item.description ?? item.desc ?? ''),

    image: resolveImage(item.image_url ?? item.image ?? ''),

    price: String(item.price ?? ''),

    duration: String(item.duration ?? ''),

    date: String(item.pooja_date ?? ''),

    time: String(item.pooja_time ?? ''),

    mandir: String(item.mandir_details ?? ''),

    benefits: safeJsonArray(item.benefits),

    seats: item.seats == null ? undefined : Number(item.seats),

    raw: item,
  };
}

export default function PoojaScreen({ language }: Props) {
  const navigation =
    useNavigation<
      NativeStackNavigationProp<BookingStackParamList, 'PoojaList'>
    >();

  const insets = useSafeAreaInsets();
  const { user } = useAuth();

  const t = copy[language];

  const [poojas, setPoojas] = useState<Pooja[]>([]);

  const [loading, setLoading] = useState(true);

  const [refreshing, setRefreshing] = useState(false);

  const [error, setError] = useState('');

  const [search, setSearch] = useState('');

  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  const [selected, setSelected] = useState<Pooja | null>(null);

  const openMenu = () => navigation.navigate('Menu' as never);
  const openLogin = () =>
    (navigation as any).navigate('Auth', { screen: 'Login' });
  const openProfile = () => navigation.navigate('Profile' as never);

  const loadPoojas = useCallback(async (isRefresh = false) => {
    if (isRefresh) setRefreshing(true);
    else setLoading(true);

    setError('');

    try {
      const response = await api.get('/poojas');

      const items = response.data?.poojas;

      if (!Array.isArray(items)) {
        throw new Error(
          'Unexpected pooja API response. Expected response.data.poojas.',
        );
      }

      const normalized = items.map(normalizePooja);

      normalized.sort((a, b) => {
        if (!a.date) return 1;

        if (!b.date) return -1;

        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });

      setPoojas(normalized);
    } catch (err: any) {
      console.log('Pooja list API error:', err?.response?.data || err);

      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Unable to load poojas. Please check your connection.',
      );
    } finally {
      setLoading(false);

      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadPoojas();
  }, [loadPoojas]);

  const filteredPoojas = useMemo(() => {
    const today = new Date();

    today.setHours(0, 0, 0, 0);

    const query = search.trim().toLowerCase();

    return poojas.filter(pooja => {
      const date = pooja.date ? new Date(pooja.date) : null;

      if (date) date.setHours(0, 0, 0, 0);

      const matchesFilter =
        filter === 'all' ||
        (filter === 'upcoming' && (!date || date >= today)) ||
        (filter === 'past' && !!date && date < today);

      const localizedName = String(
        localizedValue(pooja.raw, 'name', language, pooja.name),
      );

      const localizedTemple = String(
        localizedValue(pooja.raw, 'mandir_details', language, pooja.mandir),
      );

      const matchesSearch =
        !query ||
        localizedName.toLowerCase().includes(query) ||
        pooja.description.toLowerCase().includes(query) ||
        localizedTemple.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [poojas, search, filter, language]);

  // Guest users can browse and complete all booking steps.

  // Authentication is requested only when they reach payment.

  const openBooking = (pooja: Pooja) => {
    navigation.navigate('PackageSelection', {
      selectedPooja: pooja.raw,
    });
  };

  const renderPoojaCard = (pooja: Pooja) => {
    const name = localizedValue(pooja.raw, 'name', language, pooja.name);
    const description = localizedValue(
      pooja.raw,
      'description',
      language,
      pooja.description,
    );
    const temple = localizedValue(
      pooja.raw,
      'mandir_details',
      language,
      pooja.mandir,
    );

    return (
      <View key={pooja.id} style={styles.card}>
        <Pressable
          onPress={() => setSelected(pooja)}
          accessibilityRole="button"
        >
          <View style={styles.imageWrap}>
            {pooja.image ? (
              <Image
                source={{ uri: pooja.image }}
                style={styles.cardImage}
                resizeMode="cover"
              />
            ) : (
              <View style={styles.imageFallback}>
                <Flower2 size={54} color={C.gold} />
                <Text style={styles.fallbackText}>PUNYAKALP</Text>
              </View>
            )}
          </View>
        </Pressable>

        <View style={styles.cardBody}>
          <View style={styles.categoryBadge}>
            <Flower2 size={15} color={C.orange} />
            <Text style={styles.categoryBadgeText}>SACRED POOJA</Text>
          </View>

          {!!description && (
            <Text style={styles.description} numberOfLines={2}>
              {description}
            </Text>
          )}

          <Text style={styles.cardTitle} numberOfLines={2}>
            {name}
          </Text>

          {!!temple && (
            <View style={styles.metaRow}>
              <MapPin size={19} color={C.primary} strokeWidth={2.3} />
              <Text style={styles.metaText} numberOfLines={2}>
                {temple}
              </Text>
            </View>
          )}

          {!!pooja.date && (
            <View style={styles.metaRow}>
              <CalendarDays size={19} color={C.primary} strokeWidth={2.3} />
              <Text style={styles.metaText}>
                {formatDate(pooja.date, language)}
              </Text>
              {!!pooja.time && (
                <>
                  <Clock3 size={17} color={C.primary} strokeWidth={2.3} />
                  <Text style={styles.metaText}>{pooja.time.slice(0, 5)}</Text>
                </>
              )}
            </View>
          )}

          {!!pooja.benefits.length && (
            <View style={styles.benefitsWrap}>
              {pooja.benefits.slice(0, 3).map((benefit, index) => (
                <View
                  key={`${pooja.id}-benefit-${index}`}
                  style={styles.benefit}
                >
                  <Check size={13} color={C.gold} />
                  <Text style={styles.benefitText} numberOfLines={1}>
                    {localizedValue(pooja.raw, 'benefits', language, benefit) ||
                      benefit}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <Pressable
            style={styles.bookButton}
            onPress={() => openBooking(pooja)}
            accessibilityRole="button"
          >
            <Text style={styles.bookButtonText}>{t.book}</Text>
            <ChevronRight size={23} color={C.white} />
          </Pressable>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />

      <AppHeader
        isLoggedIn={!!user}
        onMenuPress={openMenu}
        onLoginPress={openLogin}
        onProfilePress={openProfile}
        onBrandPress={() => navigation.navigate('Home' as never)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadPoojas(true)}
            colors={[C.orange]}
            tintColor={C.orange}
          />
        }
      >
        <View style={styles.hero}>
          <Text style={styles.heroTitle}>{t.pageHeading}</Text>
          <Text style={styles.heroSubtitle}>{t.subtitle}</Text>
        </View>

        <View style={styles.content}>
          <View style={styles.searchBox}>
            <Search size={20} color={C.muted} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder={t.search}
              placeholderTextColor="#A18A7E"
              style={styles.searchInput}
              returnKeyType="search"
              autoCorrect={false}
            />
            {!!search && (
              <Pressable onPress={() => setSearch('')} hitSlop={8}>
                <X size={19} color={C.muted} />
              </Pressable>
            )}
          </View>

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.filters}
          >
            {(
              [
                ['all', t.all],
                ['upcoming', t.upcoming],
                ['past', t.past],
              ] as const
            ).map(([key, label]) => {
              const active = filter === key;
              return (
                <Pressable
                  key={key}
                  onPress={() => setFilter(key)}
                  style={[styles.filterChip, active && styles.filterChipActive]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <View style={styles.listHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>PUNYAKALP SERVICES</Text>
              <Text style={styles.sectionTitle}>{t.results}</Text>
            </View>
            <Text style={styles.countText}>{filteredPoojas.length}</Text>
          </View>

          {loading ? (
            <View style={styles.stateBox}>
              <ActivityIndicator size="large" color={C.orange} />
              <Text style={styles.stateText}>{t.loading}</Text>
            </View>
          ) : error ? (
            <View style={styles.stateBox}>
              <Flower2 size={38} color={C.gold} />
              <Text style={styles.errorText}>{error}</Text>
              <Pressable
                style={styles.retryButton}
                onPress={() => loadPoojas()}
              >
                <Text style={styles.retryText}>{t.retry}</Text>
              </Pressable>
            </View>
          ) : filteredPoojas.length === 0 ? (
            <View style={styles.stateBox}>
              <Search size={38} color={C.gold} />
              <Text style={styles.emptyTitle}>{t.noResults}</Text>
              <Text style={styles.stateText}>{t.noResultsHint}</Text>
            </View>
          ) : (
            <View style={styles.cards}>
              {filteredPoojas.map(renderPoojaCard)}
            </View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerOm}>ॐ</Text>
          <Text style={styles.footerText}>PUNYAKALP</Text>
          <Text style={styles.footerSub}>
            A journey towards divine blessings
          </Text>
        </View>
      </ScrollView>

      <Modal
        visible={!!selected}
        transparent
        animationType="slide"
        onRequestClose={() => setSelected(null)}
      >
        {selected && (
          <View
            style={[styles.modalBackdrop, { paddingBottom: insets.bottom }]}
          >
            <View
              style={[
                styles.modalCard,

                { paddingBottom: Math.max(insets.bottom, 24) + 22 },
              ]}
            >
              <View style={styles.modalHeader}>
                <Text style={styles.modalHeading}>{t.details}</Text>

                <Pressable onPress={() => setSelected(null)} hitSlop={10}>
                  <X size={23} color={C.dark} />
                </Pressable>
              </View>

              {selected.image ? (
                <Image
                  source={{ uri: selected.image }}
                  style={styles.modalImage}
                  resizeMode="cover"
                />
              ) : null}

              <ScrollView showsVerticalScrollIndicator={false}>
                <Text style={styles.modalTitle}>
                  {localizedValue(
                    selected.raw,

                    'name',

                    language,

                    selected.name,
                  )}
                </Text>

                <Text style={styles.modalDescription}>
                  {localizedValue(
                    selected.raw,

                    'description',

                    language,

                    selected.description,
                  ) || t.noDescription}
                </Text>

                {!!selected.date && (
                  <View style={styles.modalMeta}>
                    <CalendarDays size={16} color={C.orange} />

                    <Text style={styles.modalMetaText}>
                      {formatDate(selected.date, language)}
                    </Text>
                  </View>
                )}

                {!!selected.mandir && (
                  <View style={styles.modalMeta}>
                    <MapPin size={16} color={C.orange} />

                    <Text style={styles.modalMetaText}>{selected.mandir}</Text>
                  </View>
                )}

                {!!selected.benefits.length && (
                  <>
                    <Text style={styles.modalSectionTitle}>{t.benefits}</Text>

                    {selected.benefits.map((benefit, index) => (
                      <View key={index} style={styles.modalBenefit}>
                        <Check size={14} color={C.gold} />

                        <Text style={styles.modalMetaText}>{benefit}</Text>
                      </View>
                    ))}
                  </>
                )}
              </ScrollView>

              <Pressable
                style={styles.modalBookButton}
                onPress={() => {
                  const pooja = selected;

                  setSelected(null);

                  openBooking(pooja);
                }}
              >
                <Text style={styles.modalBookText}>{t.book}</Text>

                <ChevronRight size={18} color={C.white} />
              </Pressable>
            </View>
          </View>
        )}
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },

  hero: {
    backgroundColor: C.white,
    paddingHorizontal: 24,
    paddingTop: 24,
    paddingBottom: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  heroTitle: {
    color: C.dark,
    fontSize: 28,
    lineHeight: 35,
    fontWeight: '900',
    fontFamily: 'sans-serif',
    letterSpacing: -0.65,
    textAlign: 'center',
  },
  heroSubtitle: {
    color: C.muted,
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 540,
  },

  content: { paddingHorizontal: 16, paddingTop: 17 },
  searchBox: {
    minHeight: 52,
    borderRadius: 15,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 15,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
  },
  searchInput: {
    flex: 1,
    color: C.text,
    fontSize: 15,
    paddingVertical: 10,
    fontWeight: '500',
  },
  filters: {
    flexDirection: 'row',
    gap: 10,
    paddingVertical: 16,
    paddingRight: 5,
  },
  filterChip: {
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 26,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
  },
  filterChipActive: {
    backgroundColor: C.button,
    borderColor: C.button,
  },
  filterText: {
    color: C.muted,
    fontSize: 15,
    fontWeight: '600',
    letterSpacing: 0.1,
  },
  filterTextActive: { color: C.white, fontWeight: '800' },

  listHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 3,
    marginBottom: 14,
  },
  sectionEyebrow: {
    color: C.orange,
    fontSize: 10,
    letterSpacing: 1.6,
    fontWeight: '900',
    marginBottom: 5,
  },
  sectionTitle: {
    color: C.dark,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '900',
    fontFamily: 'sans-serif',
  },
  countText: {
    color: C.primary,
    fontWeight: '900',
    fontSize: 13,
    backgroundColor: C.pale,
    overflow: 'hidden',
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 16,
  },
  cards: { gap: 18, paddingBottom: 14 },
  card: {
    backgroundColor: C.card,
    borderRadius: 19,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: C.border,
    elevation: 2,
    shadowColor: C.dark,
    shadowOpacity: 0.07,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
  },
  imageWrap: {
    width: '100%',
    aspectRatio: 1.42,
    backgroundColor: C.pale,
  },
  cardImage: { width: '100%', height: '100%' },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  fallbackText: {
    color: C.primary,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 3,
  },
  cardBody: { paddingHorizontal: 16, paddingTop: 15, paddingBottom: 16 },
  categoryBadge: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    backgroundColor: C.pale,
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 7,
  },
  categoryBadgeText: {
    color: C.orange,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: -0.2,
  },
  description: {
    color: '#B77A36',
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '500',
    marginTop: 9,
  },
  cardTitle: {
    color: C.dark,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '800',
    fontFamily: 'sans-serif',
    letterSpacing: -0.35,
    marginTop: 7,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 12,
  },
  metaText: {
    color: '#8B1A1A',
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '600',
    flexShrink: 1,
  },
  benefitsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 13,
    rowGap: 8,
    marginTop: 13,
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    maxWidth: '48%',
  },
  benefitText: { color: C.muted, fontSize: 12, flexShrink: 1 },
  bookButton: {
    marginTop: 17,
    backgroundColor: C.button,
    borderRadius: 12,
    minHeight: 57,
    paddingHorizontal: 18,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  bookButtonText: {
    color: C.white,
    fontSize: 19,
    fontWeight: '900',
    letterSpacing: 0.1,
  },

  stateBox: {
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    gap: 12,
  },
  stateText: {
    color: C.muted,
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
  },
  errorText: { color: '#B42318', fontSize: 13, textAlign: 'center' },
  retryButton: {
    backgroundColor: C.button,
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 10,
  },
  retryText: { color: C.white, fontWeight: '800', fontSize: 13 },
  emptyTitle: { color: C.dark, fontSize: 18, fontWeight: '800' },
  footer: { alignItems: 'center', paddingVertical: 28 },
  footerOm: { color: C.gold, fontSize: 34 },
  footerText: {
    color: C.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 5,
  },
  footerSub: { color: C.muted, fontSize: 11, marginTop: 6 },

  modalBackdrop: {
    flex: 1,
    backgroundColor: 'rgba(25,10,5,0.58)',
    justifyContent: 'flex-end',
  },
  modalCard: {
    backgroundColor: C.cream,
    borderTopLeftRadius: 25,
    borderTopRightRadius: 25,
    maxHeight: '90%',
    paddingHorizontal: 18,
    paddingTop: 19,
    paddingBottom: 46,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  modalHeading: { color: C.dark, fontSize: 20, fontWeight: '900' },
  modalImage: {
    width: '100%',
    height: 205,
    borderRadius: 15,
    marginBottom: 16,
  },
  modalTitle: {
    color: C.dark,
    fontSize: 23,
    fontWeight: '900',
    lineHeight: 30,
  },
  modalDescription: {
    color: C.muted,
    fontSize: 15,
    lineHeight: 23,
    marginTop: 10,
  },
  modalMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 13,
  },
  modalMetaText: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 20,
    flexShrink: 1,
  },
  modalSectionTitle: {
    color: C.dark,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 19,
    marginBottom: 10,
  },
  modalBenefit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 9,
  },
  modalBookButton: {
    backgroundColor: C.button,
    borderRadius: 12,
    paddingVertical: 15,
    marginTop: 17,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  modalBookText: { color: C.white, fontSize: 16, fontWeight: '900' },
});
