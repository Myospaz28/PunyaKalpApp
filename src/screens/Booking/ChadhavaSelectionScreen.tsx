// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { ChevronLeft, ChevronRight, Plus, Minus } from 'lucide-react-native';

// import api from '../../services/api';
// import { Language } from '../../types/auth.types';
// import { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<
//   BookingStackParamList,
//   'ChadhavaSelection'
// >;

// type ChadhavaItem = {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   image: string;
//   badge?: string;
// };

// type AddedItem = ChadhavaItem & {
//   quantity: number;
// };

// const C = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   dark: '#3D0C02',
//   cream: '#FFF9F5',
//   white: '#FFFFFF',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.12)',
// };

// const translations = {
//   en: {
//     title: 'Select Chadhava',
//     subtitle: 'Choose offerings for your sacred pooja.',
//     loading: 'Loading chadhava...',
//     empty: 'No chadhava available for this pooja.',
//     add: 'Add',
//     selected: 'Selected Items',
//     total: 'Total Amount',
//     continue: 'Continue',
//     error: 'Unable to load chadhava items.',
//     select: 'Please select at least one chadhava item.',
//     items: 'Items',
//   },
//   hi: {
//     title: 'चढ़ावा चुनें',
//     subtitle: 'अपनी पूजा के लिए चढ़ावा चुनें।',
//     loading: 'चढ़ावा लोड हो रहा है...',
//     empty: 'इस पूजा के लिए कोई चढ़ावा उपलब्ध नहीं है।',
//     add: 'जोड़ें',
//     selected: 'चुनी गई वस्तुएं',
//     total: 'कुल राशि',
//     continue: 'आगे बढ़ें',
//     error: 'चढ़ावा लोड नहीं हो सका।',
//     select: 'कृपया कम से कम एक चढ़ावा चुनें।',
//     items: 'वस्तुएं',
//   },
//   mr: {
//     title: 'चढावा निवडा',
//     subtitle: 'तुमच्या पूजेसाठी चढावा निवडा.',
//     loading: 'चढावा लोड होत आहे...',
//     empty: 'या पूजेसाठी चढावा उपलब्ध नाही.',
//     add: 'जोडा',
//     selected: 'निवडलेल्या वस्तू',
//     total: 'एकूण रक्कम',
//     continue: 'पुढे जा',
//     error: 'चढावा लोड करता आला नाही.',
//     select: 'कृपया किमान एक चढावा निवडा.',
//     items: 'वस्तू',
//   },
// };

// export default function ChadhavaSelectionScreen({
//   language,
//   route,
//   navigation,
// }: Props) {
//   const t = translations[language];

//   const { selectedPooja, selectedPackage } = route.params;

//   const [items, setItems] = useState<ChadhavaItem[]>([]);
//   const [addedItems, setAddedItems] = useState<AddedItem[]>([]);
//   const [loading, setLoading] = useState(true);

//   const poojaId = String(
//     selectedPooja?.pooja_id ?? selectedPooja?.id ?? '',
//   );

//   const getLocalized = (item: any, field: string) => {
//     if (language === 'en') return item?.[field] ?? '';

//     const suffix = language === 'hi' ? '_hi' : '_mr';

//     return item?.[`${field}${suffix}`] ?? item?.[field] ?? '';
//   };

//   const getImageUrl = (path: any) => {
//     if (!path) return '';

//     const imagePath = String(path);

//     if (/^https?:\/\//i.test(imagePath)) {
//       return imagePath;
//     }

//     const baseUrl = String(api.defaults.baseURL || '')
//       .replace(/\/api\/?$/i, '')
//       .replace(/\/+$/, '');

//     return `${baseUrl}/${imagePath.replace(/^\/+/, '')}`;
//   };

//   useEffect(() => {
//     loadChadhava();
//   // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [poojaId]);

//   const loadChadhava = async () => {
//     try {
//       setLoading(true);

//       const response = await api.get('/developables');

//       const data = Array.isArray(response.data)
//         ? response.data
//         : response.data?.developables ??
//           response.data?.data ??
//           [];

//       const filtered = data
//         .filter((item: any) => {
//           const itemPoojaId =
//             item.pooja_id ??
//             item.poojaId ??
//             item.pooja?.pooja_id ??
//             item.pooja?.id;

//           return String(itemPoojaId) === poojaId;
//         })
//         .map((item: any) => ({
//           id: String(item.id ?? item.developable_id),
//           name: getLocalized(item, 'name'),
//           description: getLocalized(item, 'description'),
//           badge: getLocalized(item, 'badge'),
//           price: Number(item.price ?? 0),
//           image: getImageUrl(item.image_url ?? item.image),
//         }))
//         .filter((item: ChadhavaItem) => item.id !== 'undefined');

//       setItems(filtered);
//     } catch (error: any) {
//       console.log(
//         'Chadhava API error:',
//         error?.response?.data || error,
//       );
//       Alert.alert('Error', t.error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   const updateQuantity = (item: ChadhavaItem, change: number) => {
//     setAddedItems(previous => {
//       const existing = previous.find(value => value.id === item.id);

//       if (!existing && change > 0) {
//         return [...previous, { ...item, quantity: 1 }];
//       }

//       return previous
//         .map(value =>
//           value.id === item.id
//             ? { ...value, quantity: value.quantity + change }
//             : value,
//         )
//         .filter(value => value.quantity > 0);
//     });
//   };

//   const totalItems = useMemo(
//     () => addedItems.reduce((sum, item) => sum + item.quantity, 0),
//     [addedItems],
//   );

//   const totalAmount = useMemo(
//     () =>
//       addedItems.reduce(
//         (sum, item) => sum + item.price * item.quantity,
//         0,
//       ),
//     [addedItems],
//   );

//   const continueBooking = () => {
//     if (addedItems.length === 0) {
//       Alert.alert('Chadhava', t.select);
//       return;
//     }

//     const selectedDate = selectedPooja?.pooja_date
//       ? String(selectedPooja.pooja_date).slice(0, 10)
//       : '';

//     navigation.navigate('DevoteeDetails', {
//       selectedPooja,
//       selectedPackage,
//       selectedDate,
//       addedItems,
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
//           {items.length === 0 ? (
//             <View style={styles.center}>
//               <Text style={styles.emptyText}>{t.empty}</Text>
//             </View>
//           ) : (
//             items.map(item => {
//               const selected = addedItems.find(
//                 value => value.id === item.id,
//               );
//               const quantity = selected?.quantity ?? 0;

//               return (
//                 <View key={item.id} style={styles.card}>
//                   <View style={styles.cardContent}>
//                     <View style={styles.details}>
//                       {!!item.badge && (
//                         <Text style={styles.badge}>{item.badge}</Text>
//                       )}

//                       <Text style={styles.itemName}>{item.name}</Text>

//                       {!!item.description && (
//                         <Text style={styles.description}>
//                           {item.description}
//                         </Text>
//                       )}

//                       <Text style={styles.price}>
//                         ₹{item.price.toLocaleString('en-IN')}
//                       </Text>
//                     </View>

//                     <View style={styles.right}>
//                       {item.image ? (
//                         <Image
//                           source={{ uri: item.image }}
//                           style={styles.image}
//                           resizeMode="cover"
//                         />
//                       ) : (
//                         <View style={styles.imagePlaceholder}>
//                           <Text>🙏</Text>
//                         </View>
//                       )}

//                       {quantity === 0 ? (
//                         <Pressable
//                           onPress={() => updateQuantity(item, 1)}
//                           style={styles.addButton}
//                         >
//                           <Plus color={C.orange} size={15} />
//                           <Text style={styles.addText}>{t.add}</Text>
//                         </Pressable>
//                       ) : (
//                         <View style={styles.quantityBox}>
//                           <Pressable
//                             onPress={() => updateQuantity(item, -1)}
//                             style={styles.quantityButton}
//                           >
//                             <Minus color={C.dark} size={15} />
//                           </Pressable>

//                           <Text style={styles.quantity}>
//                             {quantity}
//                           </Text>

//                           <Pressable
//                             onPress={() => updateQuantity(item, 1)}
//                             style={styles.quantityButton}
//                           >
//                             <Plus color={C.dark} size={15} />
//                           </Pressable>
//                         </View>
//                       )}
//                     </View>
//                   </View>

//                   {quantity > 0 && (
//                     <Text style={styles.itemSubtotal}>
//                       ₹{(item.price * quantity).toLocaleString('en-IN')}
//                     </Text>
//                   )}
//                 </View>
//               );
//             })
//           )}
//         </ScrollView>
//       )}

//       {!loading && items.length > 0 && (
//         <View style={styles.footer}>
//           <View style={styles.summary}>
//             <View>
//               <Text style={styles.summaryLabel}>{t.selected}</Text>
//               <Text style={styles.summaryValue}>
//                 {totalItems} {t.items}
//               </Text>
//             </View>

//             <View style={{ alignItems: 'flex-end' }}>
//               <Text style={styles.summaryLabel}>{t.total}</Text>
//               <Text style={styles.totalAmount}>
//                 ₹{totalAmount.toLocaleString('en-IN')}
//               </Text>
//             </View>
//           </View>

//           <Pressable
//             onPress={continueBooking}
//             style={styles.continueButton}
//           >
//             <Text style={styles.continueText}>{t.continue}</Text>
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
//     padding: 16,
//     paddingBottom: 25,
//   },
//   card: {
//     backgroundColor: C.white,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 18,
//     padding: 14,
//     marginBottom: 14,
//   },
//   cardContent: {
//     flexDirection: 'row',
//     gap: 12,
//   },
//   details: {
//     flex: 1,
//   },
//   badge: {
//     color: C.orange,
//     fontSize: 10,
//     fontWeight: '800',
//     marginBottom: 6,
//   },
//   itemName: {
//     color: C.dark,
//     fontSize: 16,
//     fontWeight: '900',
//   },
//   description: {
//     color: C.muted,
//     fontSize: 12,
//     lineHeight: 18,
//     marginTop: 7,
//   },
//   price: {
//     color: C.orange,
//     fontSize: 17,
//     fontWeight: '900',
//     marginTop: 10,
//   },
//   right: {
//     alignItems: 'center',
//     gap: 10,
//   },
//   image: {
//     width: 88,
//     height: 88,
//     borderRadius: 15,
//     backgroundColor: '#FFF2E0',
//   },
//   imagePlaceholder: {
//     width: 88,
//     height: 88,
//     borderRadius: 15,
//     backgroundColor: '#FFF2E0',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   addButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//     borderWidth: 1,
//     borderColor: '#F8B29D',
//     borderRadius: 20,
//     paddingHorizontal: 13,
//     paddingVertical: 7,
//   },
//   addText: {
//     color: C.orange,
//     fontSize: 12,
//     fontWeight: '800',
//   },
//   quantityBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     backgroundColor: '#FFF4E6',
//     borderRadius: 20,
//     padding: 5,
//   },
//   quantityButton: {
//     width: 27,
//     height: 27,
//     borderRadius: 14,
//     backgroundColor: C.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   quantity: {
//     color: C.dark,
//     fontWeight: '900',
//   },
//   itemSubtotal: {
//     textAlign: 'right',
//     color: C.primary,
//     fontWeight: '800',
//     marginTop: 10,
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
//   },
//   footer: {
//     padding: 16,
//     paddingBottom: 25,
//     backgroundColor: C.white,
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//   },
//   summary: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     marginBottom: 14,
//   },
//   summaryLabel: {
//     color: C.muted,
//     fontSize: 11,
//   },
//   summaryValue: {
//     color: C.dark,
//     fontSize: 15,
//     fontWeight: '800',
//     marginTop: 3,
//   },
//   totalAmount: {
//     color: C.primary,
//     fontSize: 21,
//     fontWeight: '900',
//     marginTop: 3,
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
//   Check,
//   ChevronRight,
//   Minus,
//   Plus,
//   ShoppingBag,
//   Sparkles,
// } from 'lucide-react-native';

// import api from '../../services/api';
// import { useAuth } from '../../context/AuthContext';
// import AppHeader from '../../components/common/AppHeader';
// import { Language } from '../../types/auth.types';
// import { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'ChadhavaSelection'>;

// type AnyRecord = Record<string, any>;
// type ChadhavaItem = {
//   id: string;
//   name: string;
//   description: string;
//   price: number;
//   image: string;
//   badge?: string;
//   raw?: AnyRecord;
// };
// type AddedItem = ChadhavaItem & { quantity: number };

// const C = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   dark: '#3D0C02',
//   cream: '#FFF9F5',
//   white: '#FFFFFF',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.12)',
//   pale: '#F5E0CC',
//   card: '#FFFBF7',
//   gold: '#C8960C',
// };

// const translations = {
//   en: {
//     title: 'Select Chadhava',
//     subtitle: 'Choose sacred offerings for your pooja.',
//     loading: 'Loading offerings...',
//     empty: 'No chadhava available for this pooja.',
//     add: 'Add',
//     selected: 'Selected Items',
//     total: 'Total Amount',
//     continue: 'Continue',
//     error: 'Unable to load chadhava items.',
//     select: 'Please select at least one chadhava item.',
//     items: 'items',
//     perItem: 'per item',
//     noImage: 'Offering',
//     step: 'STEP 3 OF 5',
//     login: 'Login',
//   },
//   hi: {
//     title: 'चढ़ावा चुनें',
//     subtitle: 'अपनी पूजा के लिए पवित्र चढ़ावा चुनें।',
//     loading: 'चढ़ावा लोड हो रहा है...',
//     empty: 'इस पूजा के लिए कोई चढ़ावा उपलब्ध नहीं है।',
//     add: 'जोड़ें',
//     selected: 'चुनी गई वस्तुएं',
//     total: 'कुल राशि',
//     continue: 'आगे बढ़ें',
//     error: 'चढ़ावा लोड नहीं हो सका।',
//     select: 'कृपया कम से कम एक चढ़ावा चुनें।',
//     items: 'वस्तुएं',
//     perItem: 'प्रति वस्तु',
//     noImage: 'चढ़ावा',
//     step: 'चरण 3 / 5',
//     login: 'लॉगिन',
//   },
//   mr: {
//     title: 'चढावा निवडा',
//     subtitle: 'तुमच्या पूजेसाठी पवित्र चढावा निवडा.',
//     loading: 'चढावा लोड होत आहे...',
//     empty: 'या पूजेसाठी चढावा उपलब्ध नाही.',
//     add: 'जोडा',
//     selected: 'निवडलेल्या वस्तू',
//     total: 'एकूण रक्कम',
//     continue: 'पुढे जा',
//     error: 'चढावा लोड करता आला नाही.',
//     select: 'कृपया किमान एक चढावा निवडा.',
//     items: 'वस्तू',
//     perItem: 'प्रति वस्तू',
//     noImage: 'चढावा',
//     step: 'टप्पा 3 / 5',
//     login: 'लॉगिन',
//   },
// };

// const getText = (value: any): string => {
//   if (typeof value === 'string') return value.trim();
//   if (typeof value === 'number') return String(value);
//   return '';
// };

// const getServerOrigin = () => {
//   const baseURL = String(api.defaults.baseURL ?? '');
//   return baseURL.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
// };

// const resolveImage = (value: any): string => {
//   const path = getText(value);
//   if (!path) return '';
//   if (/^https?:\/\//i.test(path)) return path;
//   if (path.startsWith('//')) return `https:${path}`;
//   const origin = getServerOrigin();
//   return origin ? `${origin}/${path.replace(/^\/+/, '')}` : path;
// };

// export default function ChadhavaSelectionScreen({
//   language,
//   route,
//   navigation,
// }: Props) {
//   const t = translations[language] ?? translations.en;
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth() as any;
//   const { selectedPooja, selectedPackage } = route.params;

//   const [items, setItems] = useState<ChadhavaItem[]>([]);
//   const [addedItems, setAddedItems] = useState<AddedItem[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [imageFailures, setImageFailures] = useState<Record<string, boolean>>(
//     {},
//   );

//   const poojaId = String(selectedPooja?.pooja_id ?? selectedPooja?.id ?? '');

//   const getLocalized = useCallback(
//     (item: AnyRecord, field: string) => {
//       if (language === 'en') return getText(item?.[field]);
//       const langName = language === 'hi' ? 'hindi' : 'marathi';
//       const candidates = [
//         `${field}_${language}`,
//         `${language}_${field}`,
//         `${field}${language.toUpperCase()}`,
//         `${field}_${langName}`,
//         `${langName}_${field}`,
//       ];
//       for (const key of candidates) {
//         const value = getText(item?.[key]);
//         if (value) return value;
//       }
//       return getText(item?.[field]);
//     },
//     [language],
//   );

//   // Match PackageScreen behavior: hide the actual ancestor Tab Navigator
//   // for the entire booking flow, then restore it when leaving this screen.
//   useFocusEffect(
//     useCallback(() => {
//       const ancestorNavigators: any[] = [];
//       let parent: any = navigation.getParent();

//       while (parent) {
//         ancestorNavigators.push(parent);
//         parent = parent.getParent?.();
//       }

//       // Apply to every ancestor because the tab navigator can be nested
//       // more than one level above this booking stack.
//       ancestorNavigators.forEach(nav => {
//         const state = nav.getState?.();
//         if (state?.type === 'tab' || typeof nav.setOptions === 'function') {
//           nav.setOptions?.({
//             tabBarStyle: {
//               display: 'none',
//               height: 0,
//               opacity: 0,
//               borderTopWidth: 0,
//             },
//           });
//         }
//       });

//       return () => {
//         ancestorNavigators.forEach(nav => {
//           nav.setOptions?.({ tabBarStyle: undefined });
//         });
//       };
//     }, [navigation]),
//   );

//   const loadChadhava = useCallback(async () => {
//     try {
//       setLoading(true);
//       const response = await api.get('/developables');
//       const data: AnyRecord[] = Array.isArray(response.data)
//         ? response.data
//         : response.data?.developables ?? response.data?.data ?? [];

//       const normalized: ChadhavaItem[] = data
//         .filter((item: AnyRecord) => {
//           const itemPoojaId =
//             item.pooja_id ??
//             item.poojaId ??
//             item.pooja?.pooja_id ??
//             item.pooja?.id;
//           return String(itemPoojaId ?? '') === poojaId;
//         })
//         .map((item: AnyRecord, index: number) => ({
//           id: String(
//             item.id ?? item.developable_id ?? item.developableId ?? index + 1,
//           ),
//           name: getLocalized(item, 'name') || 'Chadhava',
//           description: getLocalized(item, 'description'),
//           badge: getLocalized(item, 'badge'),
//           price: Number(item.price ?? item.actual_price ?? item.amount ?? 0),
//           image: resolveImage(
//             item.image_url ?? item.image ?? item.photo ?? item.thumbnail_url,
//           ),
//           raw: item,
//         }))
//         .filter(item => item.id && Number.isFinite(item.price));

//       setItems(normalized);
//     } catch (error: any) {
//       console.log('Chadhava API error:', error?.response?.data || error);
//       Alert.alert('Error', t.error);
//       setItems([]);
//     } finally {
//       setLoading(false);
//     }
//   }, [getLocalized, poojaId, t.error]);

//   useEffect(() => {
//     loadChadhava();
//   }, [loadChadhava]);

//   const updateQuantity = (item: ChadhavaItem, change: number) => {
//     setAddedItems(previous => {
//       const existing = previous.find(value => value.id === item.id);
//       if (!existing && change > 0)
//         return [...previous, { ...item, quantity: 1 }];
//       return previous
//         .map(value =>
//           value.id === item.id
//             ? { ...value, quantity: Math.max(0, value.quantity + change) }
//             : value,
//         )
//         .filter(value => value.quantity > 0);
//     });
//   };

//   const totalItems = useMemo(
//     () => addedItems.reduce((sum, item) => sum + item.quantity, 0),
//     [addedItems],
//   );
//   const totalAmount = useMemo(
//     () => addedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
//     [addedItems],
//   );

//   const continueBooking = () => {
//     if (!addedItems.length) {
//       Alert.alert('Chadhava', t.select);
//       return;
//     }
//     const selectedDate = selectedPooja?.pooja_date
//       ? String(selectedPooja.pooja_date).slice(0, 10)
//       : '';
//     navigation.navigate('DevoteeDetails', {
//       selectedPooja,
//       selectedPackage,
//       selectedDate,
//       addedItems,
//     } as any);
//   };

//   const openLogin = () => {
//     const rootNavigation: any =
//       navigation.getParent()?.getParent() ?? navigation.getParent();
//     if (rootNavigation?.navigate)
//       rootNavigation.navigate('Auth', { screen: 'Login' });
//     else (navigation as any).navigate('Auth', { screen: 'Login' });
//   };

//   const openProfile = () => {
//     const rootNavigation: any =
//       navigation.getParent()?.getParent() ?? navigation.getParent();
//     rootNavigation?.navigate?.('Profile');
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="dark-content" />
//       <AppHeader
//         isLoggedIn={!!user}
//         onMenuPress={() => navigation.goBack()}
//         showBackButton
//         onBackPress={() => navigation.goBack()}
//         onLoginPress={openLogin}
//         onProfilePress={openProfile}
//         onBrandPress={() => navigation.popToTop()}
//       />

//       <View style={styles.pageIntro}>
//         <View style={styles.stepPill}>
//           <Sparkles size={12} color={C.orange} />
//           <Text style={styles.stepText}>{t.step}</Text>
//         </View>
//         <Text style={styles.pageTitle}>{t.title}</Text>
//         <Text style={styles.pageSubtitle}>{t.subtitle}</Text>
//       </View>

//       {loading ? (
//         <View style={styles.center}>
//           <ActivityIndicator size="large" color={C.orange} />
//           <Text style={styles.loadingText}>{t.loading}</Text>
//         </View>
//       ) : items.length === 0 ? (
//         <View style={styles.center}>
//           <View style={styles.emptyIcon}>
//             <ShoppingBag size={30} color={C.orange} />
//           </View>
//           <Text style={styles.emptyText}>{t.empty}</Text>
//           <Pressable onPress={loadChadhava} style={styles.retryButton}>
//             <Text style={styles.retryText}>Retry</Text>
//           </Pressable>
//         </View>
//       ) : (
//         <ScrollView
//           contentContainerStyle={styles.content}
//           showsVerticalScrollIndicator={false}
//         >
//           <View style={styles.sectionHeading}>
//             <View>
//               <Text style={styles.eyebrow}>PUNYAKALP OFFERINGS</Text>
//               <Text style={styles.sectionTitle}>Choose your offerings</Text>
//             </View>
//             <View style={styles.countPill}>
//               <Text style={styles.countText}>{items.length}</Text>
//             </View>
//           </View>

//           {items.map(item => {
//             const selected = addedItems.find(value => value.id === item.id);
//             const quantity = selected?.quantity ?? 0;
//             const imageFailed = !!imageFailures[item.id];
//             return (
//               <View
//                 key={item.id}
//                 style={[styles.card, quantity > 0 && styles.cardSelected]}
//               >
//                 <View style={styles.cardTop}>
//                   <View style={styles.details}>
//                     {!!item.badge && (
//                       <View style={styles.badge}>
//                         <Check size={11} color={C.orange} />
//                         <Text style={styles.badgeText}>{item.badge}</Text>
//                       </View>
//                     )}
//                     <Text style={styles.itemName}>{item.name}</Text>
//                     {!!item.description && (
//                       <Text style={styles.description} numberOfLines={3}>
//                         {item.description}
//                       </Text>
//                     )}
//                     <Text style={styles.price}>
//                       ₹{item.price.toLocaleString('en-IN')}
//                     </Text>
//                     <Text style={styles.perItem}>{t.perItem}</Text>
//                   </View>
//                   <View style={styles.right}>
//                     {item.image && !imageFailed ? (
//                       <Image
//                         source={{ uri: item.image }}
//                         style={styles.image}
//                         resizeMode="cover"
//                         onError={() =>
//                           setImageFailures(prev => ({
//                             ...prev,
//                             [item.id]: true,
//                           }))
//                         }
//                       />
//                     ) : (
//                       <View style={styles.imagePlaceholder}>
//                         <Text style={styles.placeholderEmoji}>🙏</Text>
//                         <Text style={styles.placeholderText}>{t.noImage}</Text>
//                       </View>
//                     )}
//                     {quantity === 0 ? (
//                       <Pressable
//                         onPress={() => updateQuantity(item, 1)}
//                         style={styles.addButton}
//                       >
//                         <Plus color={C.orange} size={16} />
//                         <Text style={styles.addText}>{t.add}</Text>
//                       </Pressable>
//                     ) : (
//                       <View style={styles.quantityBox}>
//                         <Pressable
//                           onPress={() => updateQuantity(item, -1)}
//                           style={styles.quantityButton}
//                         >
//                           <Minus color={C.dark} size={15} />
//                         </Pressable>
//                         <Text style={styles.quantity}>{quantity}</Text>
//                         <Pressable
//                           onPress={() => updateQuantity(item, 1)}
//                           style={styles.quantityButton}
//                         >
//                           <Plus color={C.dark} size={15} />
//                         </Pressable>
//                       </View>
//                     )}
//                   </View>
//                 </View>
//                 {quantity > 0 && (
//                   <View style={styles.subtotalRow}>
//                     <Text style={styles.subtotalLabel}>{t.selected}</Text>
//                     <Text style={styles.itemSubtotal}>
//                       ₹{(item.price * quantity).toLocaleString('en-IN')}
//                     </Text>
//                   </View>
//                 )}
//               </View>
//             );
//           })}
//         </ScrollView>
//       )}

//       {!loading && items.length > 0 && (
//         <View
//           style={[
//             styles.footer,
//             { paddingBottom: Math.max(insets.bottom, 12) },
//           ]}
//         >
//           <View style={styles.summary}>
//             <View style={styles.summaryLeft}>
//               <View style={styles.bagIcon}>
//                 <ShoppingBag size={17} color={C.orange} />
//               </View>
//               <View>
//                 <Text style={styles.summaryLabel}>{t.selected}</Text>
//                 <Text style={styles.summaryValue}>
//                   {totalItems} {t.items}
//                 </Text>
//               </View>
//             </View>
//             <View style={styles.totalWrap}>
//               <Text style={styles.summaryLabel}>{t.total}</Text>
//               <Text style={styles.totalAmount}>
//                 ₹{totalAmount.toLocaleString('en-IN')}
//               </Text>
//             </View>
//           </View>
//           <Pressable
//             onPress={continueBooking}
//             style={[
//               styles.continueButton,
//               !addedItems.length && styles.continueDisabled,
//             ]}
//           >
//             <Text style={styles.continueText}>{t.continue}</Text>
//             <ChevronRight color={C.white} size={21} />
//           </Pressable>
//         </View>
//       )}
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: C.cream },
//   pageIntro: {
//     backgroundColor: C.white,
//     paddingHorizontal: 22,
//     paddingTop: 17,
//     paddingBottom: 18,
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#F3E6DE',
//   },
//   stepPill: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//     backgroundColor: '#FFF0E5',
//     paddingHorizontal: 10,
//     paddingVertical: 5,
//     borderRadius: 20,
//     marginBottom: 9,
//   },
//   stepText: {
//     color: C.orange,
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 0.7,
//   },
//   pageTitle: {
//     color: C.dark,
//     fontSize: 23,
//     lineHeight: 29,
//     fontWeight: '900',
//     textAlign: 'center',
//   },
//   pageSubtitle: {
//     color: C.muted,
//     fontSize: 13,
//     lineHeight: 19,
//     marginTop: 5,
//     textAlign: 'center',
//   },
//   content: { paddingHorizontal: 16, paddingTop: 19, paddingBottom: 22 },
//   sectionHeading: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     marginBottom: 13,
//   },
//   eyebrow: {
//     color: C.orange,
//     fontSize: 9,
//     fontWeight: '900',
//     letterSpacing: 1.1,
//     marginBottom: 4,
//   },
//   sectionTitle: {
//     color: C.dark,
//     fontSize: 19,
//     lineHeight: 24,
//     fontWeight: '900',
//   },
//   countPill: {
//     minWidth: 29,
//     height: 29,
//     paddingHorizontal: 8,
//     borderRadius: 15,
//     backgroundColor: '#F8E0D0',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   countText: { color: C.primary, fontSize: 12, fontWeight: '900' },
//   card: {
//     backgroundColor: C.card,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 17,
//     padding: 13,
//     marginBottom: 13,
//     shadowColor: C.dark,
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.045,
//     shadowRadius: 7,
//     elevation: 2,
//   },
//   cardSelected: { borderColor: '#E9A17D', backgroundColor: '#FFFAF5' },
//   cardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
//   details: { flex: 1, minWidth: 0, paddingTop: 2 },
//   badge: {
//     alignSelf: 'flex-start',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//     backgroundColor: '#FCE8D9',
//     borderRadius: 6,
//     paddingHorizontal: 8,
//     paddingVertical: 4,
//     marginBottom: 8,
//   },
//   badgeText: {
//     color: C.orange,
//     fontSize: 9,
//     fontWeight: '900',
//     letterSpacing: 0.3,
//   },
//   itemName: { color: C.dark, fontSize: 16, lineHeight: 21, fontWeight: '900' },
//   description: { color: C.muted, fontSize: 12, lineHeight: 18, marginTop: 6 },
//   price: {
//     color: C.orange,
//     fontSize: 18,
//     lineHeight: 23,
//     fontWeight: '900',
//     marginTop: 9,
//   },
//   perItem: { color: C.muted, fontSize: 10, marginTop: 1 },
//   right: { width: 108, alignItems: 'center', gap: 9 },
//   image: {
//     width: 108,
//     height: 100,
//     borderRadius: 12,
//     backgroundColor: '#F5E0CC',
//   },
//   imagePlaceholder: {
//     width: 108,
//     height: 100,
//     borderRadius: 12,
//     backgroundColor: '#F8E9DC',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   placeholderEmoji: { fontSize: 27 },
//   placeholderText: { color: C.muted, fontSize: 10, marginTop: 3 },
//   addButton: {
//     minWidth: 92,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 5,
//     borderWidth: 1.2,
//     borderColor: '#F2B28F',
//     backgroundColor: C.white,
//     borderRadius: 20,
//     paddingHorizontal: 13,
//     paddingVertical: 8,
//   },
//   addText: { color: C.orange, fontSize: 12, fontWeight: '900' },
//   quantityBox: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     width: 108,
//     backgroundColor: '#FFF0E4',
//     borderRadius: 22,
//     padding: 4,
//   },
//   quantityButton: {
//     width: 29,
//     height: 29,
//     borderRadius: 16,
//     backgroundColor: C.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   quantity: {
//     color: C.dark,
//     fontSize: 14,
//     fontWeight: '900',
//     minWidth: 18,
//     textAlign: 'center',
//   },
//   subtotalRow: {
//     borderTopWidth: 1,
//     borderTopColor: '#F1E2D8',
//     marginTop: 11,
//     paddingTop: 9,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   subtotalLabel: { color: C.muted, fontSize: 11, fontWeight: '700' },
//   itemSubtotal: { color: C.primary, fontSize: 14, fontWeight: '900' },
//   center: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 28,
//   },
//   loadingText: { color: C.muted, fontSize: 13, marginTop: 12 },
//   emptyIcon: {
//     width: 66,
//     height: 66,
//     borderRadius: 33,
//     backgroundColor: '#FCEBDD',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 14,
//   },
//   emptyText: {
//     color: C.muted,
//     fontSize: 14,
//     lineHeight: 21,
//     textAlign: 'center',
//     fontWeight: '600',
//   },
//   retryButton: {
//     marginTop: 15,
//     backgroundColor: C.white,
//     borderWidth: 1,
//     borderColor: C.orange,
//     paddingHorizontal: 22,
//     paddingVertical: 9,
//     borderRadius: 20,
//   },
//   retryText: { color: C.orange, fontSize: 12, fontWeight: '900' },
//   footer: {
//     paddingHorizontal: 16,
//     paddingTop: 13,
//     backgroundColor: C.white,
//     borderTopWidth: 1,
//     borderTopColor: '#F0E2D9',
//     shadowColor: C.dark,
//     shadowOffset: { width: 0, height: -3 },
//     shadowOpacity: 0.05,
//     shadowRadius: 7,
//     elevation: 10,
//   },
//   summary: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 12,
//   },
//   summaryLeft: { flexDirection: 'row', alignItems: 'center', gap: 9 },
//   bagIcon: {
//     width: 36,
//     height: 36,
//     borderRadius: 11,
//     backgroundColor: '#FFF0E5',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   summaryLabel: { color: C.muted, fontSize: 11, fontWeight: '600' },
//   summaryValue: {
//     color: C.dark,
//     fontSize: 14,
//     fontWeight: '900',
//     marginTop: 2,
//   },
//   totalWrap: { alignItems: 'flex-end' },
//   totalAmount: {
//     color: C.primary,
//     fontSize: 21,
//     lineHeight: 26,
//     fontWeight: '900',
//     marginTop: 1,
//   },
//   continueButton: {
//     minHeight: 49,
//     backgroundColor: C.primary,
//     paddingHorizontal: 16,
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   continueDisabled: { opacity: 0.78 },
//   continueText: { color: C.white, fontSize: 14, fontWeight: '900' },
// });

import React, { useCallback, useEffect, useMemo, useState } from 'react';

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
  Check,
  ChevronRight,
  Minus,
  Plus,
  ShoppingBag,
  // Sparkles,
} from 'lucide-react-native';

import api from '../../services/api';

import { useAuth } from '../../context/AuthContext';

import AppHeader from '../../components/common/AppHeader';

import { Language } from '../../types/auth.types';

import { BookingStackParamList } from '../../types/booking.types';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'ChadhavaSelection'>;

type AnyRecord = Record<string, any>;

type ChadhavaItem = {
  id: string;

  name: string;

  description: string;

  price: number;

  image: string;

  badge?: string;

  raw?: AnyRecord;
};

type AddedItem = ChadhavaItem & { quantity: number };

const C = {
  primary: '#8B1A1A',

  orange: '#E8620A',

  dark: '#3D0C02',

  cream: '#FFF9F5',

  white: '#FFFFFF',

  muted: '#80675B',

  border: 'rgba(61,12,2,0.12)',

  pale: '#F5E0CC',

  card: '#FFFBF7',

  gold: '#C8960C',
};

const translations = {
  en: {
    title: 'Select Chadhava',

    subtitle: 'Choose sacred offerings for your pooja.',

    loading: 'Loading offerings...',

    empty: 'No chadhava available for this pooja.',

    add: 'Add',

    selected: 'Selected Items',

    total: 'Total Amount',

    continue: 'Continue',

    error: 'Unable to load chadhava items.',

    select: 'Please select at least one chadhava item.',

    items: 'items',

    perItem: 'per item',

    noImage: 'Offering',

    step: 'STEP 3 OF 5',

    login: 'Login',

    skip: 'Skip Chadhava',
  },

  hi: {
    title: 'चढ़ावा चुनें',

    subtitle: 'अपनी पूजा के लिए पवित्र चढ़ावा चुनें।',

    loading: 'चढ़ावा लोड हो रहा है...',

    empty: 'इस पूजा के लिए कोई चढ़ावा उपलब्ध नहीं है।',

    add: 'जोड़ें',

    selected: 'चुनी गई वस्तुएं',

    total: 'कुल राशि',

    continue: 'आगे बढ़ें',

    error: 'चढ़ावा लोड नहीं हो सका।',

    select: 'कृपया कम से कम एक चढ़ावा चुनें।',

    items: 'वस्तुएं',

    perItem: 'प्रति वस्तु',

    noImage: 'चढ़ावा',

    step: 'चरण 3 / 5',

    login: 'लॉगिन',

    skip: 'चढ़ावा छोड़ें',
  },

  mr: {
    title: 'चढावा निवडा',

    subtitle: 'तुमच्या पूजेसाठी पवित्र चढावा निवडा.',

    loading: 'चढावा लोड होत आहे...',

    empty: 'या पूजेसाठी चढावा उपलब्ध नाही.',

    add: 'जोडा',

    selected: 'निवडलेल्या वस्तू',

    total: 'एकूण रक्कम',

    continue: 'पुढे जा',

    error: 'चढावा लोड करता आला नाही.',

    select: 'कृपया किमान एक चढावा निवडा.',

    items: 'वस्तू',

    perItem: 'प्रति वस्तू',

    noImage: 'चढावा',

    step: 'टप्पा 3 / 5',

    login: 'लॉगिन',

    skip: 'चढावा वगळा',
  },
};

const getText = (value: any): string => {
  if (typeof value === 'string') return value.trim();

  if (typeof value === 'number') return String(value);

  return '';
};

const getServerOrigin = () => {
  const baseURL = String(api.defaults.baseURL ?? '');
  return baseURL.replace(/\/api\/?$/i, '').replace(/\/+$/, '');
};

const resolveImage = (value: any): string => {
  const path = getText(value);

  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;

  if (path.startsWith('//')) return `https:${path}`;

  const origin = getServerOrigin();

  return origin ? `${origin}/${path.replace(/^\/+/, '')}` : path;
};

export default function ChadhavaSelectionScreen({
  language,

  route,

  navigation,
}: Props) {
  const t = translations[language] ?? translations.en;

  const insets = useSafeAreaInsets();

  const { user } = useAuth() as any;

  const { selectedPooja, selectedPackage } = route.params;

  const [items, setItems] = useState<ChadhavaItem[]>([]);

  const [addedItems, setAddedItems] = useState<AddedItem[]>([]);

  const [loading, setLoading] = useState(true);

  const [imageFailures, setImageFailures] = useState<Record<string, boolean>>(
    {},
  );

  const poojaId = String(selectedPooja?.pooja_id ?? selectedPooja?.id ?? '');

  const getLocalized = useCallback(
    (item: AnyRecord, field: string) => {
      if (language === 'en') return getText(item?.[field]);

      const langName = language === 'hi' ? 'hindi' : 'marathi';

      const candidates = [
        `${field}_${language}`,

        `${language}_${field}`,

        `${field}${language.toUpperCase()}`,

        `${field}_${langName}`,

        `${langName}_${field}`,
      ];

      for (const key of candidates) {
        const value = getText(item?.[key]);

        if (value) return value;
      }

      return getText(item?.[field]);
    },

    [language],
  );

  const loadChadhava = useCallback(async () => {
    try {
      setLoading(true);

      const response = await api.get('/developables');

      const data: AnyRecord[] = Array.isArray(response.data)
        ? response.data
        : response.data?.developables ?? response.data?.data ?? [];

      const normalized: ChadhavaItem[] = data

        .filter((item: AnyRecord) => {
          const itemPoojaId =
            item.pooja_id ??
            item.poojaId ??
            item.pooja?.pooja_id ??
            item.pooja?.id;

          return String(itemPoojaId ?? '') === poojaId;
        })

        .map((item: AnyRecord, index: number) => ({
          id: String(
            item.id ?? item.developable_id ?? item.developableId ?? index + 1,
          ),

          name: getLocalized(item, 'name') || 'Chadhava',

          description: getLocalized(item, 'description'),

          badge: getLocalized(item, 'badge'),

          price: Number(item.price ?? item.actual_price ?? item.amount ?? 0),

          image: resolveImage(
            item.image_url ?? item.image ?? item.photo ?? item.thumbnail_url,
          ),

          raw: item,
        }))

        .filter(item => item.id && Number.isFinite(item.price));

      setItems(normalized);
    } catch (error: any) {
      console.log('Chadhava API error:', error?.response?.data || error);

      Alert.alert('Error', t.error);

      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [getLocalized, poojaId, t.error]);

  useEffect(() => {
    loadChadhava();
  }, [loadChadhava]);

  const updateQuantity = (item: ChadhavaItem, change: number) => {
    setAddedItems(previous => {
      const existing = previous.find(value => value.id === item.id);

      if (!existing && change > 0)
        return [...previous, { ...item, quantity: 1 }];

      return previous

        .map(value =>
          value.id === item.id
            ? { ...value, quantity: Math.max(0, value.quantity + change) }
            : value,
        )

        .filter(value => value.quantity > 0);
    });
  };

  const totalItems = useMemo(
    () => addedItems.reduce((sum, item) => sum + item.quantity, 0),

    [addedItems],
  );

  const totalAmount = useMemo(
    () => addedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),

    [addedItems],
  );

  const continueBooking = () => {
    const selectedDate = selectedPooja?.pooja_date
      ? String(selectedPooja.pooja_date).slice(0, 10)
      : '';

    navigation.navigate('DevoteeDetails', {
      selectedPooja,
      selectedPackage,
      selectedDate,
      addedItems, // Empty array allowed
    } as any);
  };

  const openLogin = () => {
    const rootNavigation: any =
      navigation.getParent()?.getParent() ?? navigation.getParent();

    if (rootNavigation?.navigate)
      rootNavigation.navigate('Auth', { screen: 'Login' });
    else (navigation as any).navigate('Auth', { screen: 'Login' });
  };

  // const openProfile = () => {
  //   (navigation as any).navigate('Profile');
  // };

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

      <View style={styles.pageIntro}>
        {/* <View style={styles.stepPill}>
          <Sparkles size={12} color={C.orange} />

          <Text style={styles.stepText}>{t.step}</Text>
        </View> */}

        <Text style={styles.pageTitle}>{t.title}</Text>

        <Text style={styles.pageSubtitle}>{t.subtitle}</Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={C.orange} />

          <Text style={styles.loadingText}>{t.loading}</Text>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.center}>
          <View style={styles.emptyIcon}>
            <ShoppingBag size={30} color={C.orange} />
          </View>

          <Text style={styles.emptyText}>{t.empty}</Text>

          <Pressable onPress={loadChadhava} style={styles.retryButton}>
            <Text style={styles.retryText}>Retry</Text>
          </Pressable>
        </View>
      ) : (
        <ScrollView
          contentContainerStyle={styles.content}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.sectionHeading}>
            <View>
              <Text style={styles.eyebrow}>PUNYAKALP OFFERINGS</Text>

              <Text style={styles.sectionTitle}>Choose your offerings</Text>
            </View>

            <View style={styles.countPill}>
              <Text style={styles.countText}>{items.length}</Text>
            </View>
          </View>

          {items.map(item => {
            const selected = addedItems.find(value => value.id === item.id);

            const quantity = selected?.quantity ?? 0;

            const imageFailed = !!imageFailures[item.id];

            return (
              <View
                key={item.id}
                style={[styles.card, quantity > 0 && styles.cardSelected]}
              >
                <View style={styles.cardTop}>
                  <View style={styles.details}>
                    {!!item.badge && (
                      <View style={styles.badge}>
                        <Check size={11} color={C.orange} />

                        <Text style={styles.badgeText}>{item.badge}</Text>
                      </View>
                    )}

                    <Text style={styles.itemName}>{item.name}</Text>

                    {!!item.description && (
                      <Text style={styles.description} numberOfLines={3}>
                        {item.description}
                      </Text>
                    )}

                    <Text style={styles.price}>
                      ₹{item.price.toLocaleString('en-IN')}
                    </Text>

                    <Text style={styles.perItem}>{t.perItem}</Text>
                  </View>

                  <View style={styles.right}>
                    {item.image && !imageFailed ? (
                      <Image
                        source={{ uri: item.image }}
                        style={styles.image}
                        resizeMode="cover"
                        onError={() =>
                          setImageFailures(prev => ({
                            ...prev,

                            [item.id]: true,
                          }))
                        }
                      />
                    ) : (
                      <View style={styles.imagePlaceholder}>
                        <Text style={styles.placeholderEmoji}>🙏</Text>

                        <Text style={styles.placeholderText}>{t.noImage}</Text>
                      </View>
                    )}

                    {quantity === 0 ? (
                      <Pressable
                        onPress={() => updateQuantity(item, 1)}
                        style={styles.addButton}
                      >
                        <Plus color={C.orange} size={16} />

                        <Text style={styles.addText}>{t.add}</Text>
                      </Pressable>
                    ) : (
                      <View style={styles.quantityBox}>
                        <Pressable
                          onPress={() => updateQuantity(item, -1)}
                          style={styles.quantityButton}
                        >
                          <Minus color={C.dark} size={15} />
                        </Pressable>

                        <Text style={styles.quantity}>{quantity}</Text>

                        <Pressable
                          onPress={() => updateQuantity(item, 1)}
                          style={styles.quantityButton}
                        >
                          <Plus color={C.dark} size={15} />
                        </Pressable>
                      </View>
                    )}
                  </View>
                </View>

                {quantity > 0 && (
                  <View style={styles.subtotalRow}>
                    <Text style={styles.subtotalLabel}>{t.selected}</Text>

                    <Text style={styles.itemSubtotal}>
                      ₹{(item.price * quantity).toLocaleString('en-IN')}
                    </Text>
                  </View>
                )}
              </View>
            );
          })}
        </ScrollView>
      )}

      {!loading && (
        <View
          style={[
            styles.footer,

            { paddingBottom: Math.max(insets.bottom, 12) },
          ]}
        >
          <View style={styles.summary}>
            <View style={styles.summaryLeft}>
              <View style={styles.bagIcon}>
                <ShoppingBag size={17} color={C.orange} />
              </View>

              <View>
                <Text style={styles.summaryLabel}>{t.selected}</Text>

                <Text style={styles.summaryValue}>
                  {totalItems} {t.items}
                </Text>
              </View>
            </View>

            <View style={styles.totalWrap}>
              <Text style={styles.summaryLabel}>{t.total}</Text>

              <Text style={styles.totalAmount}>
                ₹{totalAmount.toLocaleString('en-IN')}
              </Text>
            </View>
          </View>

          <Pressable onPress={continueBooking} style={styles.skipButton}>
            <Text style={styles.skipText}>{t.skip}</Text>
          </Pressable>

          <Pressable
            onPress={continueBooking}
            style={[
              styles.continueButton,

              !addedItems.length && styles.continueDisabled,
            ]}
          >
            <Text style={styles.continueText}>{t.continue}</Text>

            <ChevronRight color={C.white} size={21} />
          </Pressable>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },

  pageIntro: {
    backgroundColor: C.white,

    paddingHorizontal: 22,

    paddingTop: 17,

    paddingBottom: 18,

    alignItems: 'center',

    borderBottomWidth: 1,

    borderBottomColor: '#F3E6DE',
  },

  stepPill: {
    flexDirection: 'row',

    alignItems: 'center',

    gap: 5,

    backgroundColor: '#FFF0E5',

    paddingHorizontal: 10,

    paddingVertical: 5,

    borderRadius: 20,

    marginBottom: 9,
  },

  stepText: {
    color: C.orange,

    fontSize: 10,

    fontWeight: '900',

    letterSpacing: 0.7,
  },

  pageTitle: {
    color: C.dark,

    fontSize: 23,

    lineHeight: 29,

    fontWeight: '900',

    textAlign: 'center',
  },

  pageSubtitle: {
    color: C.muted,

    fontSize: 13,

    lineHeight: 19,

    marginTop: 5,

    textAlign: 'center',
  },

  content: { paddingHorizontal: 16, paddingTop: 19, paddingBottom: 22 },

  sectionHeading: {
    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',

    marginBottom: 13,
  },

  eyebrow: {
    color: C.orange,

    fontSize: 9,

    fontWeight: '900',

    letterSpacing: 1.1,

    marginBottom: 4,
  },

  sectionTitle: {
    color: C.dark,

    fontSize: 19,

    lineHeight: 24,

    fontWeight: '900',
  },

  countPill: {
    minWidth: 29,

    height: 29,

    paddingHorizontal: 8,

    borderRadius: 15,

    backgroundColor: '#F8E0D0',

    alignItems: 'center',

    justifyContent: 'center',
  },

  countText: { color: C.primary, fontSize: 12, fontWeight: '900' },

  card: {
    backgroundColor: C.card,

    borderWidth: 1,

    borderColor: C.border,

    borderRadius: 17,

    padding: 13,

    marginBottom: 13,

    shadowColor: C.dark,

    shadowOffset: { width: 0, height: 3 },

    shadowOpacity: 0.045,

    shadowRadius: 7,

    elevation: 2,
  },

  cardSelected: { borderColor: '#E9A17D', backgroundColor: '#FFFAF5' },

  cardTop: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },

  details: { flex: 1, minWidth: 0, paddingTop: 2 },

  badge: {
    alignSelf: 'flex-start',

    flexDirection: 'row',

    alignItems: 'center',

    gap: 4,

    backgroundColor: '#FCE8D9',

    borderRadius: 6,

    paddingHorizontal: 8,

    paddingVertical: 4,

    marginBottom: 8,
  },

  badgeText: {
    color: C.orange,

    fontSize: 9,

    fontWeight: '900',

    letterSpacing: 0.3,
  },

  itemName: { color: C.dark, fontSize: 16, lineHeight: 21, fontWeight: '900' },

  description: { color: C.muted, fontSize: 12, lineHeight: 18, marginTop: 6 },

  price: {
    color: C.orange,

    fontSize: 18,

    lineHeight: 23,

    fontWeight: '900',

    marginTop: 9,
  },

  perItem: { color: C.muted, fontSize: 10, marginTop: 1 },

  right: { width: 108, alignItems: 'center', gap: 9 },

  image: {
    width: 108,

    height: 100,

    borderRadius: 12,

    backgroundColor: '#F5E0CC',
  },

  imagePlaceholder: {
    width: 108,

    height: 100,

    borderRadius: 12,

    backgroundColor: '#F8E9DC',

    alignItems: 'center',

    justifyContent: 'center',
  },

  placeholderEmoji: { fontSize: 27 },

  placeholderText: { color: C.muted, fontSize: 10, marginTop: 3 },

  addButton: {
    minWidth: 92,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    gap: 5,

    borderWidth: 1.2,

    borderColor: '#F2B28F',

    backgroundColor: C.white,

    borderRadius: 20,

    paddingHorizontal: 13,

    paddingVertical: 8,
  },

  addText: { color: C.orange, fontSize: 12, fontWeight: '900' },

  quantityBox: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    width: 108,

    backgroundColor: '#FFF0E4',

    borderRadius: 22,

    padding: 4,
  },

  quantityButton: {
    width: 29,

    height: 29,

    borderRadius: 16,

    backgroundColor: C.white,

    alignItems: 'center',

    justifyContent: 'center',
  },

  quantity: {
    color: C.dark,

    fontSize: 14,

    fontWeight: '900',

    minWidth: 18,

    textAlign: 'center',
  },

  subtotalRow: {
    borderTopWidth: 1,

    borderTopColor: '#F1E2D8',

    marginTop: 11,

    paddingTop: 9,

    flexDirection: 'row',

    justifyContent: 'space-between',

    alignItems: 'center',
  },

  subtotalLabel: { color: C.muted, fontSize: 11, fontWeight: '700' },

  itemSubtotal: { color: C.primary, fontSize: 14, fontWeight: '900' },

  center: {
    flex: 1,

    alignItems: 'center',

    justifyContent: 'center',

    paddingHorizontal: 28,
  },

  loadingText: { color: C.muted, fontSize: 13, marginTop: 12 },

  emptyIcon: {
    width: 66,

    height: 66,

    borderRadius: 33,

    backgroundColor: '#FCEBDD',

    alignItems: 'center',

    justifyContent: 'center',

    marginBottom: 14,
  },

  emptyText: {
    color: C.muted,

    fontSize: 14,

    lineHeight: 21,

    textAlign: 'center',

    fontWeight: '600',
  },

  retryButton: {
    marginTop: 15,

    backgroundColor: C.white,

    borderWidth: 1,

    borderColor: C.orange,

    paddingHorizontal: 22,

    paddingVertical: 9,

    borderRadius: 20,
  },

  retryText: { color: C.orange, fontSize: 12, fontWeight: '900' },

  footer: {
    paddingHorizontal: 16,

    paddingTop: 13,

    backgroundColor: C.white,

    borderTopWidth: 1,

    borderTopColor: '#F0E2D9',

    shadowColor: C.dark,

    shadowOffset: { width: 0, height: -3 },

    shadowOpacity: 0.05,

    shadowRadius: 7,

    elevation: 10,
  },

  summary: {
    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'space-between',

    marginBottom: 12,
  },

  summaryLeft: { flexDirection: 'row', alignItems: 'center', gap: 9 },

  bagIcon: {
    width: 36,

    height: 36,

    borderRadius: 11,

    backgroundColor: '#FFF0E5',

    alignItems: 'center',

    justifyContent: 'center',
  },

  summaryLabel: { color: C.muted, fontSize: 11, fontWeight: '600' },

  summaryValue: {
    color: C.dark,

    fontSize: 14,

    fontWeight: '900',

    marginTop: 2,
  },

  totalWrap: { alignItems: 'flex-end' },

  totalAmount: {
    color: C.primary,

    fontSize: 21,

    lineHeight: 26,

    fontWeight: '900',

    marginTop: 1,
  },

  continueButton: {
    minHeight: 49,

    backgroundColor: C.primary,

    paddingHorizontal: 16,

    borderRadius: 12,

    flexDirection: 'row',

    alignItems: 'center',

    justifyContent: 'center',

    gap: 8,
  },

  continueDisabled: { opacity: 0.78 },

  continueText: { color: C.white, fontSize: 14, fontWeight: '900' },

  skipButton: {
    minHeight: 45,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },

  skipText: {
    color: C.primary,
    fontSize: 14,
    fontWeight: '800',
    textDecorationLine: 'underline',
  },
});
