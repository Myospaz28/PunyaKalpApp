// import React, { useCallback, useEffect, useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Linking,
//   Pressable,
//   RefreshControl,
//   ScrollView,
//   StyleSheet,
//   Text,
//   View,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import api from '../../services/api';

// type Language = 'en' | 'mr' | 'hi';
// type TabKey = 'pooja' | 'vipPooja' | 'chadhava' | 'videos';

// type Booking = {
//   id?: number | string;
//   booking_id?: string;
//   name?: string;
//   phone?: string;
//   email?: string | null;
//   pooja_name?: string;
//   vip_pooja_name?: string;
//   package_name?: string;
//   offer_name?: string;
//   quantity?: number | string;
//   devotees?: number | string;
//   amount?: number | string;
//   payment_method?: string;
//   status?: string;
//   video_url?: string | null;
//   devotee_details?: unknown;
//   devoteeDetails?: unknown;
//   form?: unknown;
//   added_items?: unknown;
//   addedItems?: unknown;
//   pooja_date?: string;
//   created_at?: string;
//   [key: string]: any;
// };

// type Orders = {
//   pooja: Booking[];
//   vipPooja: Booking[];
//   chadhava: Booking[];
// };

// const COPY = {
//   en: {
//     title: 'My Bookings',
//     subtitle: 'Your pooja bookings and offerings in one place.',
//     pooja: 'Pooja',
//     vipPooja: 'VIP Pooja',
//     chadhava: 'Chadhava',
//     videos: 'Videos',
//     loading: 'Loading your bookings...',
//     empty: 'No bookings found in this category.',
//     error: 'Could not load bookings.',
//     retry: 'Retry',
//     bookingId: 'Booking ID',
//     customer: 'Customer',
//     phone: 'Phone',
//     email: 'Email',
//     poojaName: 'Pooja',
//     vipName: 'VIP Pooja',
//     devotees: 'Devotees',
//     package: 'Package',
//     bhet: 'Bhet / Add-ons',
//     offer: 'Offer',
//     quantity: 'Quantity',
//     amount: 'Amount',
//     payment: 'Payment method',
//     status: 'Status',
//     paymentRef: 'Payment reference',
//     date: 'Date',
//     openVideo: 'Open booking video',
//     videoNote: 'Video uploaded for this booking',
//     pending: 'Pending',
//     completed: 'Completed',
//     unknown: '—',
//   },
//   hi: {
//     title: 'मेरी बुकिंग',
//     subtitle: 'आपकी पूजा बुकिंग और चढ़ावा एक ही जगह।',
//     pooja: 'पूजा',
//     vipPooja: 'VIP पूजा',
//     chadhava: 'चढ़ावा',
//     videos: 'वीडियो',
//     loading: 'आपकी बुकिंग लोड हो रही हैं...',
//     empty: 'इस श्रेणी में कोई बुकिंग नहीं मिली।',
//     error: 'बुकिंग लोड नहीं हो सकीं।',
//     retry: 'दोबारा प्रयास करें',
//     bookingId: 'बुकिंग ID',
//     customer: 'ग्राहक',
//     phone: 'फोन',
//     email: 'ईमेल',
//     poojaName: 'पूजा',
//     vipName: 'VIP पूजा',
//     devotees: 'भक्त',
//     package: 'पैकेज',
//     bhet: 'भेंट / अतिरिक्त सामग्री',
//     offer: 'ऑफर',
//     quantity: 'मात्रा',
//     amount: 'राशि',
//     payment: 'भुगतान का तरीका',
//     status: 'स्टेटस',
//     paymentRef: 'पेमेंट रेफरेंस',
//     date: 'तारीख',
//     openVideo: 'बुकिंग वीडियो खोलें',
//     videoNote: 'इस बुकिंग के लिए वीडियो अपलोड किया गया है',
//     pending: 'Pending',
//     completed: 'Completed',
//     unknown: '—',
//   },
//   mr: {
//     title: 'माझ्या बुकिंग',
//     subtitle: 'तुमच्या पूजा बुकिंग आणि चढावा एकाच ठिकाणी.',
//     pooja: 'पूजा',
//     vipPooja: 'VIP पूजा',
//     chadhava: 'चढावा',
//     videos: 'व्हिडिओ',
//     loading: 'तुमच्या बुकिंग लोड होत आहेत...',
//     empty: 'या प्रकारात कोणतीही बुकिंग आढळली नाही.',
//     error: 'बुकिंग लोड करता आल्या नाहीत.',
//     retry: 'पुन्हा प्रयत्न करा',
//     bookingId: 'बुकिंग ID',
//     customer: 'ग्राहक',
//     phone: 'फोन',
//     email: 'ईमेल',
//     poojaName: 'पूजा',
//     vipName: 'VIP पूजा',
//     devotees: 'भक्त',
//     package: 'पॅकेज',
//     bhet: 'भेट / अतिरिक्त वस्तू',
//     offer: 'ऑफर',
//     quantity: 'प्रमाण',
//     amount: 'रक्कम',
//     payment: 'पेमेंट पद्धत',
//     status: 'स्थिती',
//     paymentRef: 'पेमेंट संदर्भ',
//     date: 'तारीख',
//     openVideo: 'बुकिंग व्हिडिओ उघडा',
//     videoNote: 'या बुकिंगसाठी व्हिडिओ अपलोड केला आहे',
//     pending: 'Pending',
//     completed: 'Completed',
//     unknown: '—',
//   },
// } as const;

// const emptyOrders = (): Orders => ({ pooja: [], vipPooja: [], chadhava: [] });

// function parseJson(value: any): any[] {
//   if (!value) return [];
//   if (Array.isArray(value)) return value;
//   if (typeof value === 'object') return [value];
//   if (typeof value !== 'string') return [];
//   try {
//     const parsed = JSON.parse(value);
//     return Array.isArray(parsed) ? parsed : parsed && typeof parsed === 'object' ? [parsed] : [];
//   } catch {
//     return [];
//   }
// }

// function formatCurrency(value: number | string | null | undefined): string {
//   const amount = Number(value) || 0;
//   return new Intl.NumberFormat('en-IN', {
//     style: 'currency',
//     currency: 'INR',
//     maximumFractionDigits: 0,
//   }).format(amount);
// }

// function formatDate(value?: string): string {
//   if (!value) return '—';
//   const parsed = new Date(value.length <= 10 ? `${value.slice(0, 10)}T00:00:00` : value);
//   if (Number.isNaN(parsed.getTime())) return value;
//   return parsed.toLocaleDateString('en-IN', {
//     day: '2-digit',
//     month: 'short',
//     year: 'numeric',
//   });
// }

// function getDevotees(booking: Booking): string[] {
//   const details = parseJson(booking.devotee_details ?? booking.devoteeDetails);
//   if (details.length) {
//     return details.map((person: any, index: number) =>
//       `${index + 1}. ${person?.name || '—'} / ${person?.rashi || '—'} / ${person?.gotra || '—'}`,
//     );
//   }

//   const legacy = parseJson(booking.form)[0];
//   if (legacy?.name) {
//     return [`1. ${legacy.name} / ${legacy.rashi || '—'} / ${legacy.gotra || '—'}`];
//   }
//   return [];
// }

// function getAddons(booking: Booking): string[] {
//   return parseJson(booking.added_items ?? booking.addedItems).map((item: any) => {
//     const quantity = Number(item?.quantity) || 1;
//     return `${item?.name || 'Item'} × ${quantity}`;
//   });
// }

// function StatusBadge({ status, t }: { status?: string; t: (typeof COPY)[Language] }) {
//   const normalized = String(status || '').trim().toLowerCase();
//   const completed = normalized === 'completed';
//   const label = completed ? t.completed : t.pending;
//   return (
//     <View style={[styles.statusBadge, completed ? styles.completedBadge : styles.pendingBadge]}>
//       <View style={[styles.statusDot, completed ? styles.completedDot : styles.pendingDot]} />
//       <Text style={[styles.statusText, completed ? styles.completedText : styles.pendingText]}>
//         {label}
//       </Text>
//     </View>
//   );
// }

// function Info({ label, value }: { label: string; value?: string | number | null }) {
//   return (
//     <View style={styles.infoRow}>
//       <Text style={styles.infoLabel}>{label}</Text>
//       <Text style={styles.infoValue}>{String(value ?? '—') || '—'}</Text>
//     </View>
//   );
// }

// export default function BookingScreen({ language }: { language: Language }) {
//   const insets = useSafeAreaInsets();
//   const t = COPY[language] ?? COPY.en;
//   const [orders, setOrders] = useState<Orders>(emptyOrders);
//   const [activeTab, setActiveTab] = useState<TabKey>('pooja');
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');

//   const fetchOrders = useCallback(async (isRefresh = false) => {
//     if (isRefresh) setRefreshing(true);
//     else setLoading(true);
//     setError('');
//     try {
//       // The website uses GET /api/user/orders. The shared Axios instance adds customerToken.
//       const response = await api.get('/user/orders');
//       const data = response?.data;
//       if (data?.success && data?.orders) {
//         setOrders({
//           pooja: Array.isArray(data.orders.pooja) ? data.orders.pooja : [],
//           vipPooja: Array.isArray(data.orders.vipPooja) ? data.orders.vipPooja : [],
//           chadhava: Array.isArray(data.orders.chadhava) ? data.orders.chadhava : [],
//         });
//       } else {
//         setOrders(emptyOrders());
//         setError(data?.message || t.error);
//       }
//     } catch (e: any) {
//       setError(e?.response?.data?.message || t.error);
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, [t.error]);

//   useEffect(() => {
//     fetchOrders();
//   }, [fetchOrders]);

//   const videoBookings = useMemo(
//     () => [...orders.pooja, ...orders.vipPooja].filter(item => Boolean(item.video_url)),
//     [orders],
//   );

//   const tabs = useMemo(
//     () => [
//       { key: 'pooja' as const, label: t.pooja, count: orders.pooja.length },
//       { key: 'vipPooja' as const, label: t.vipPooja, count: orders.vipPooja.length },
//       { key: 'chadhava' as const, label: t.chadhava, count: orders.chadhava.length },
//       { key: 'videos' as const, label: t.videos, count: videoBookings.length },
//     ],
//     [orders, videoBookings.length, t],
//   );

//   const currentOrders = activeTab === 'videos' ? videoBookings : orders[activeTab];

//   const renderBooking = (booking: Booking, index: number) => {
//     const isVip = activeTab === 'vipPooja';
//     const isChadhava = activeTab === 'chadhava';
//     const poojaName = isVip
//       ? booking.vip_pooja_name || booking.pooja_name || t.vipName
//       : booking.pooja_name || booking.poojaName || '—';
//     const devotees = getDevotees(booking);
//     const addons = getAddons(booking);
//     const id = booking.booking_id || booking.id || `booking-${index}`;

//     return (
//       <View key={String(id)} style={styles.bookingCard}>
//         <View style={styles.cardTop}>
//           <View style={styles.cardHeading}>
//             <Text style={styles.cardEyebrow}>{t.bookingId}</Text>
//             <Text style={styles.bookingId} selectable>{String(id)}</Text>
//           </View>
//           <StatusBadge status={booking.status} t={t} />
//         </View>

//         <View style={styles.divider} />
//         <Info label={t.customer} value={booking.name} />
//         <Info label={t.phone} value={booking.phone} />
//         <Info label={t.email} value={booking.email} />
//         <Info label={isVip ? t.vipName : t.poojaName} value={poojaName} />
//         {booking.pooja_date || booking.created_at ? (
//           <Info label={t.date} value={formatDate(booking.pooja_date || booking.created_at)} />
//         ) : null}

//         {!isChadhava ? (
//           <>
//             <View style={styles.block}>
//               <Text style={styles.blockLabel}>{t.devotees}</Text>
//               {devotees.length ? devotees.map((person, i) => (
//                 <Text key={`${id}-devotee-${i}`} style={styles.blockValue}>{person}</Text>
//               )) : <Text style={styles.muted}>—</Text>}
//             </View>
//             <Info label={t.package} value={booking.package_name || booking.devotees} />
//             {activeTab === 'pooja' ? (
//               <View style={styles.block}>
//                 <Text style={styles.blockLabel}>{t.bhet}</Text>
//                 {addons.length ? addons.map((item, i) => (
//                   <Text key={`${id}-addon-${i}`} style={styles.blockValue}>{item}</Text>
//                 )) : <Text style={styles.muted}>—</Text>}
//               </View>
//             ) : null}
//           </>
//         ) : (
//           <>
//             <Info label={t.offer} value={booking.offer_name} />
//             <Info label={t.quantity} value={booking.quantity} />
//           </>
//         )}

//         <View style={styles.divider} />
//         <Info label={t.payment} value={booking.payment_method} />
//         <View style={styles.amountRow}>
//           <Text style={styles.amountLabel}>{t.amount}</Text>
//           <Text style={styles.amountValue}>{formatCurrency(booking.amount)}</Text>
//         </View>
//       </View>
//     );
//   };

//   const renderVideo = (booking: Booking, index: number) => {
//     const id = booking.booking_id || booking.id || `video-${index}`;
//     const title = booking.vip_pooja_name || booking.pooja_name || 'Pooja video';
//     return (
//       <View key={String(id)} style={styles.bookingCard}>
//         <Text style={styles.videoTitle}>{title}</Text>
//         <Info label={t.bookingId} value={String(id)} />
//         <Text style={styles.muted}>{t.videoNote}</Text>
//         <Pressable
//           style={styles.videoButton}
//           onPress={() => booking.video_url && Linking.openURL(booking.video_url)}
//         >
//           <Text style={styles.videoButtonText}>{t.openVideo}</Text>
//         </Pressable>
//       </View>
//     );
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <ScrollView
//         contentContainerStyle={[styles.content, { paddingBottom: Math.max(insets.bottom, 20) + 24 }]}
//         refreshControl={
//           <RefreshControl refreshing={refreshing} onRefresh={() => fetchOrders(true)} tintColor="#A33B16" />
//         }
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.header}>
//           <Text style={styles.eyebrow}>PUNYAKALP</Text>
//           <Text style={styles.title}>{t.title}</Text>
//           <Text style={styles.subtitle}>{t.subtitle}</Text>
//         </View>

//         <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.tabs}>
//           {tabs.map(tab => {
//             const selected = activeTab === tab.key;
//             return (
//               <Pressable
//                 key={tab.key}
//                 onPress={() => setActiveTab(tab.key)}
//                 style={[styles.tab, selected && styles.activeTab]}
//               >
//                 <Text style={[styles.tabText, selected && styles.activeTabText]}>{tab.label}</Text>
//                 <View style={[styles.countPill, selected && styles.activeCountPill]}>
//                   <Text style={[styles.countText, selected && styles.activeCountText]}>{tab.count}</Text>
//                 </View>
//               </Pressable>
//             );
//           })}
//         </ScrollView>

//         {loading ? (
//           <View style={styles.stateBox}>
//             <ActivityIndicator size="large" color="#A33B16" />
//             <Text style={styles.stateText}>{t.loading}</Text>
//           </View>
//         ) : error ? (
//           <View style={styles.stateBox}>
//             <Text style={styles.errorText}>{error}</Text>
//             <Pressable style={styles.retryButton} onPress={() => fetchOrders()}>
//               <Text style={styles.retryText}>{t.retry}</Text>
//             </Pressable>
//           </View>
//         ) : currentOrders.length === 0 ? (
//           <View style={styles.stateBox}>
//             <Text style={styles.emptyIcon}>ॐ</Text>
//             <Text style={styles.stateText}>{t.empty}</Text>
//           </View>
//         ) : activeTab === 'videos' ? (
//           videoBookings.map(renderVideo)
//         ) : (
//           currentOrders.map(renderBooking)
//         )}
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: '#FFF9F3' },
//   content: { padding: 16, gap: 15 },
//   header: { paddingTop: 8, paddingBottom: 4 },
//   eyebrow: { color: '#A35B36', fontSize: 11, fontWeight: '800', letterSpacing: 2.2 },
//   title: { color: '#5A170C', fontSize: 27, fontWeight: '900', marginTop: 5 },
//   subtitle: { color: '#80695E', fontSize: 13, lineHeight: 19, marginTop: 4 },
//   tabs: { gap: 8, paddingVertical: 3, paddingRight: 12 },
//   tab: { flexDirection: 'row', alignItems: 'center', gap: 7, paddingHorizontal: 13, paddingVertical: 10, borderRadius: 24, backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#F0DCD0' },
//   activeTab: { backgroundColor: '#8B1E10', borderColor: '#8B1E10' },
//   tabText: { color: '#6B3828', fontSize: 12, fontWeight: '700' },
//   activeTabText: { color: '#FFFFFF' },
//   countPill: { minWidth: 20, height: 20, paddingHorizontal: 5, borderRadius: 10, alignItems: 'center', justifyContent: 'center', backgroundColor: '#F8E9DF' },
//   activeCountPill: { backgroundColor: '#FFFFFF' },
//   countText: { color: '#8B1E10', fontSize: 10, fontWeight: '800' },
//   activeCountText: { color: '#8B1E10' },
//   bookingCard: { backgroundColor: '#FFFDFB', borderWidth: 1, borderColor: '#F0DED3', borderRadius: 17, padding: 15, gap: 11, shadowColor: '#5A170C', shadowOpacity: 0.06, shadowRadius: 10, shadowOffset: { width: 0, height: 4 }, elevation: 2 },
//   cardTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
//   cardHeading: { flex: 1, gap: 3 },
//   cardEyebrow: { color: '#9A7869', fontSize: 10, fontWeight: '700', textTransform: 'uppercase', letterSpacing: 1 },
//   bookingId: { color: '#5A170C', fontSize: 14, fontWeight: '900' },
//   statusBadge: { flexDirection: 'row', alignItems: 'center', gap: 5, borderRadius: 20, paddingHorizontal: 9, paddingVertical: 6, borderWidth: 1 },
//   pendingBadge: { backgroundColor: '#FFF4E2', borderColor: '#F5D6A5' },
//   completedBadge: { backgroundColor: '#EAF9EE', borderColor: '#BFE7C8' },
//   statusDot: { width: 6, height: 6, borderRadius: 3 },
//   pendingDot: { backgroundColor: '#E8620A' },
//   completedDot: { backgroundColor: '#1E8E4E' },
//   statusText: { fontSize: 10, fontWeight: '800' },
//   pendingText: { color: '#A25611' },
//   completedText: { color: '#157A3D' },
//   divider: { height: 1, backgroundColor: '#F1E5DE' },
//   infoRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 },
//   infoLabel: { color: '#8A7166', fontSize: 12, flex: 0.85 },
//   infoValue: { color: '#4D2A1A', fontSize: 12, fontWeight: '700', flex: 1.3, textAlign: 'right' },
//   block: { gap: 5 },
//   blockLabel: { color: '#8A7166', fontSize: 12, fontWeight: '700' },
//   blockValue: { color: '#4D2A1A', fontSize: 12, lineHeight: 18 },
//   muted: { color: '#A08D84', fontSize: 12 },
//   amountRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingTop: 2 },
//   amountLabel: { color: '#5A4034', fontSize: 13, fontWeight: '800' },
//   amountValue: { color: '#8B1E10', fontSize: 19, fontWeight: '900' },
//   stateBox: { minHeight: 190, borderRadius: 17, backgroundColor: '#FFFDFB', borderWidth: 1, borderColor: '#F0DED3', alignItems: 'center', justifyContent: 'center', padding: 22, gap: 12 },
//   stateText: { color: '#80695E', fontSize: 13, textAlign: 'center' },
//   errorText: { color: '#B42318', fontSize: 13, textAlign: 'center' },
//   retryButton: { backgroundColor: '#8B1E10', borderRadius: 10, paddingHorizontal: 20, paddingVertical: 10 },
//   retryText: { color: '#FFFFFF', fontSize: 12, fontWeight: '800' },
//   emptyIcon: { color: '#B45309', fontSize: 36 },
//   videoTitle: { color: '#5A170C', fontSize: 16, fontWeight: '900' },
//   videoButton: { backgroundColor: '#8B1E10', borderRadius: 11, padding: 12, alignItems: 'center' },
//   videoButtonText: { color: '#FFFFFF', fontSize: 13, fontWeight: '800' },
// });

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import api from '../../services/api';

type Language = 'en' | 'mr' | 'hi';
type TabKey = 'pooja' | 'vipPooja' | 'chadhava' | 'videos';

type Booking = {
  id?: number | string;
  booking_id?: string;
  name?: string;
  phone?: string;
  email?: string | null;
  pooja_name?: string;
  vip_pooja_name?: string;
  package_name?: string;
  offer_name?: string;
  quantity?: number | string;
  devotees?: number | string;
  amount?: number | string;
  payment_method?: string;
  status?: string;
  video_url?: string | null;
  devotee_details?: unknown;
  devoteeDetails?: unknown;
  form?: unknown;
  added_items?: unknown;
  addedItems?: unknown;
  pooja_date?: string;
  created_at?: string;
  [key: string]: any;
};

type Orders = {
  pooja: Booking[];
  vipPooja: Booking[];
  chadhava: Booking[];
};

const COPY = {
  en: {
    title: 'My Bookings',
    subtitle: 'Your pooja bookings and offerings in one place.',
    pooja: 'Pooja',
    vipPooja: 'VIP Pooja',
    chadhava: 'Chadhava',
    videos: 'Videos',
    loading: 'Loading your bookings...',
    empty: 'No bookings found in this category.',
    error: 'Could not load bookings.',
    retry: 'Retry',
    bookingId: 'Booking ID',
    customer: 'Customer',
    phone: 'Phone',
    email: 'Email',
    poojaName: 'Pooja',
    vipName: 'VIP Pooja',
    devotees: 'Devotees',
    package: 'Package',
    bhet: 'Bhet / Add-ons',
    offer: 'Offer',
    quantity: 'Quantity',
    amount: 'Amount',
    payment: 'Payment method',
    status: 'Status',
    paymentRef: 'Payment reference',
    date: 'Date',
    openVideo: 'Open booking video',
    videoNote: 'Video uploaded for this booking',
    pending: 'Pending',
    completed: 'Completed',
    unknown: '—',
  },
  hi: {
    title: 'मेरी बुकिंग',
    subtitle: 'आपकी पूजा बुकिंग और चढ़ावा एक ही जगह।',
    pooja: 'पूजा',
    vipPooja: 'VIP पूजा',
    chadhava: 'चढ़ावा',
    videos: 'वीडियो',
    loading: 'आपकी बुकिंग लोड हो रही हैं...',
    empty: 'इस श्रेणी में कोई बुकिंग नहीं मिली।',
    error: 'बुकिंग लोड नहीं हो सकीं।',
    retry: 'दोबारा प्रयास करें',
    bookingId: 'बुकिंग ID',
    customer: 'ग्राहक',
    phone: 'फोन',
    email: 'ईमेल',
    poojaName: 'पूजा',
    vipName: 'VIP पूजा',
    devotees: 'भक्त',
    package: 'पैकेज',
    bhet: 'भेंट / अतिरिक्त सामग्री',
    offer: 'ऑफर',
    quantity: 'मात्रा',
    amount: 'राशि',
    payment: 'भुगतान का तरीका',
    status: 'स्टेटस',
    paymentRef: 'पेमेंट रेफरेंस',
    date: 'तारीख',
    openVideo: 'बुकिंग वीडियो खोलें',
    videoNote: 'इस बुकिंग के लिए वीडियो अपलोड किया गया है',
    pending: 'Pending',
    completed: 'Completed',
    unknown: '—',
  },
  mr: {
    title: 'माझ्या बुकिंग',
    subtitle: 'तुमच्या पूजा बुकिंग आणि चढावा एकाच ठिकाणी.',
    pooja: 'पूजा',
    vipPooja: 'VIP पूजा',
    chadhava: 'चढावा',
    videos: 'व्हिडिओ',
    loading: 'तुमच्या बुकिंग लोड होत आहेत...',
    empty: 'या प्रकारात कोणतीही बुकिंग आढळली नाही.',
    error: 'बुकिंग लोड करता आल्या नाहीत.',
    retry: 'पुन्हा प्रयत्न करा',
    bookingId: 'बुकिंग ID',
    customer: 'ग्राहक',
    phone: 'फोन',
    email: 'ईमेल',
    poojaName: 'पूजा',
    vipName: 'VIP पूजा',
    devotees: 'भक्त',
    package: 'पॅकेज',
    bhet: 'भेट / अतिरिक्त वस्तू',
    offer: 'ऑफर',
    quantity: 'प्रमाण',
    amount: 'रक्कम',
    payment: 'पेमेंट पद्धत',
    status: 'स्थिती',
    paymentRef: 'पेमेंट संदर्भ',
    date: 'तारीख',
    openVideo: 'बुकिंग व्हिडिओ उघडा',
    videoNote: 'या बुकिंगसाठी व्हिडिओ अपलोड केला आहे',
    pending: 'Pending',
    completed: 'Completed',
    unknown: '—',
  },
} as const;

const emptyOrders = (): Orders => ({ pooja: [], vipPooja: [], chadhava: [] });

function parseJson(value: any): any[] {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  if (typeof value === 'object') return [value];
  if (typeof value !== 'string') return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed)
      ? parsed
      : parsed && typeof parsed === 'object'
      ? [parsed]
      : [];
  } catch {
    return [];
  }
}

function formatCurrency(value: number | string | null | undefined): string {
  const amount = Number(value) || 0;
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

function formatDate(value?: string): string {
  if (!value) return '—';
  const parsed = new Date(
    value.length <= 10 ? `${value.slice(0, 10)}T00:00:00` : value,
  );
  if (Number.isNaN(parsed.getTime())) return value;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function getDevotees(booking: Booking): string[] {
  const details = parseJson(booking.devotee_details ?? booking.devoteeDetails);
  if (details.length) {
    return details.map(
      (person: any, index: number) =>
        `${index + 1}. ${person?.name || '—'} / ${person?.rashi || '—'} / ${
          person?.gotra || '—'
        }`,
    );
  }

  const legacy = parseJson(booking.form)[0];
  if (legacy?.name) {
    return [
      `1. ${legacy.name} / ${legacy.rashi || '—'} / ${legacy.gotra || '—'}`,
    ];
  }
  return [];
}

function getAddons(booking: Booking): string[] {
  return parseJson(booking.added_items ?? booking.addedItems).map(
    (item: any) => {
      const quantity = Number(item?.quantity) || 1;
      return `${item?.name || 'Item'} × ${quantity}`;
    },
  );
}

function StatusBadge({
  status,
  t,
}: {
  status?: string;
  t: (typeof COPY)[Language];
}) {
  const normalized = String(status || '')
    .trim()
    .toLowerCase();
  const completed = normalized === 'completed';
  const label = completed ? t.completed : t.pending;
  return (
    <View
      style={[
        styles.statusBadge,
        completed ? styles.completedBadge : styles.pendingBadge,
      ]}
    >
      <View
        style={[
          styles.statusDot,
          completed ? styles.completedDot : styles.pendingDot,
        ]}
      />
      <Text
        style={[
          styles.statusText,
          completed ? styles.completedText : styles.pendingText,
        ]}
      >
        {label}
      </Text>
    </View>
  );
}

function Info({
  label,
  value,
}: {
  label: string;
  value?: string | number | null;
}) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{String(value ?? '—') || '—'}</Text>
    </View>
  );
}

export default function BookingScreen({ language }: { language: Language }) {
  const insets = useSafeAreaInsets();
  const t = COPY[language] ?? COPY.en;
  const [orders, setOrders] = useState<Orders>(emptyOrders);
  const [activeTab, setActiveTab] = useState<TabKey>('pooja');
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const fetchOrders = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true);
      else setLoading(true);
      setError('');
      try {
        // The website uses GET /api/user/orders. The shared Axios instance adds customerToken.
        const response = await api.get('/user/orders');
        const data = response?.data;
        if (data?.success && data?.orders) {
          setOrders({
            pooja: Array.isArray(data.orders.pooja) ? data.orders.pooja : [],
            vipPooja: Array.isArray(data.orders.vipPooja)
              ? data.orders.vipPooja
              : [],
            chadhava: Array.isArray(data.orders.chadhava)
              ? data.orders.chadhava
              : [],
          });
        } else {
          setOrders(emptyOrders());
          setError(data?.message || t.error);
        }
      } catch (e: any) {
        setError(e?.response?.data?.message || t.error);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [t.error],
  );

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const videoBookings = useMemo(
    () =>
      [...orders.pooja, ...orders.vipPooja].filter(item =>
        Boolean(item.video_url),
      ),
    [orders],
  );

  const tabs = useMemo(
    () => [
      { key: 'pooja' as const, label: t.pooja, count: orders.pooja.length },
      {
        key: 'vipPooja' as const,
        label: t.vipPooja,
        count: orders.vipPooja.length,
      },
      {
        key: 'chadhava' as const,
        label: t.chadhava,
        count: orders.chadhava.length,
      },
      { key: 'videos' as const, label: t.videos, count: videoBookings.length },
    ],
    [orders, videoBookings.length, t],
  );

  const currentOrders =
    activeTab === 'videos' ? videoBookings : orders[activeTab];

  const renderBooking = (booking: Booking, index: number) => {
    const isVip = activeTab === 'vipPooja';
    const isChadhava = activeTab === 'chadhava';
    const poojaName = isVip
      ? booking.vip_pooja_name || booking.pooja_name || t.vipName
      : booking.pooja_name || booking.poojaName || '—';
    const devotees = getDevotees(booking);
    const addons = getAddons(booking);
    const id = booking.booking_id || booking.id || `booking-${index}`;

    return (
      <View key={String(id)} style={styles.bookingCard}>
        <View style={styles.cardTop}>
          <View style={styles.cardHeading}>
            <Text style={styles.cardEyebrow}>{t.bookingId}</Text>
            <Text style={styles.bookingId} selectable>
              {String(id)}
            </Text>
          </View>
          <StatusBadge status={booking.status} t={t} />
        </View>

        <View style={styles.divider} />
        <Info label={t.customer} value={booking.name} />
        <Info label={t.phone} value={booking.phone} />
        <Info label={t.email} value={booking.email} />
        <Info label={isVip ? t.vipName : t.poojaName} value={poojaName} />
        {booking.pooja_date || booking.created_at ? (
          <Info
            label={t.date}
            value={formatDate(booking.pooja_date || booking.created_at)}
          />
        ) : null}

        {!isChadhava ? (
          <>
            <View style={styles.block}>
              <Text style={styles.blockLabel}>{t.devotees}</Text>
              {devotees.length ? (
                devotees.map((person, i) => (
                  <Text key={`${id}-devotee-${i}`} style={styles.blockValue}>
                    {person}
                  </Text>
                ))
              ) : (
                <Text style={styles.muted}>—</Text>
              )}
            </View>
            <Info
              label={t.package}
              value={booking.package_name || booking.devotees}
            />
            {activeTab === 'pooja' || activeTab === 'vipPooja' ? (
              <View style={styles.block}>
                <Text style={styles.blockLabel}>{t.bhet}</Text>
                {addons.length ? (
                  addons.map((item, i) => (
                    <Text key={`${id}-addon-${i}`} style={styles.blockValue}>
                      {item}
                    </Text>
                  ))
                ) : (
                  <Text style={styles.muted}>—</Text>
                )}
              </View>
            ) : null}
          </>
        ) : (
          <>
            <Info label={t.offer} value={booking.offer_name} />
            <Info label={t.quantity} value={booking.quantity} />
          </>
        )}

        <View style={styles.divider} />
        <Info label={t.payment} value={booking.payment_method} />
        <View style={styles.amountRow}>
          <Text style={styles.amountLabel}>{t.amount}</Text>
          <Text style={styles.amountValue}>
            {formatCurrency(booking.amount)}
          </Text>
        </View>
      </View>
    );
  };

  const renderVideo = (booking: Booking, index: number) => {
    const id = booking.booking_id || booking.id || `video-${index}`;
    const title = booking.vip_pooja_name || booking.pooja_name || 'Pooja video';
    return (
      <View key={String(id)} style={styles.bookingCard}>
        <Text style={styles.videoTitle}>{title}</Text>
        <Info label={t.bookingId} value={String(id)} />
        <Text style={styles.muted}>{t.videoNote}</Text>
        <Pressable
          style={styles.videoButton}
          onPress={() =>
            booking.video_url && Linking.openURL(booking.video_url)
          }
        >
          <Text style={styles.videoButtonText}>{t.openVideo}</Text>
        </Pressable>
      </View>
    );
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 20) + 24 },
        ]}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => fetchOrders(true)}
            tintColor="#A33B16"
          />
        }
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.eyebrow}>PUNYAKALP</Text>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
        </View>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.tabs}
        >
          {tabs.map(tab => {
            const selected = activeTab === tab.key;
            return (
              <Pressable
                key={tab.key}
                onPress={() => setActiveTab(tab.key)}
                style={[styles.tab, selected && styles.activeTab]}
              >
                <Text
                  style={[styles.tabText, selected && styles.activeTabText]}
                >
                  {tab.label}
                </Text>
                <View
                  style={[styles.countPill, selected && styles.activeCountPill]}
                >
                  <Text
                    style={[
                      styles.countText,
                      selected && styles.activeCountText,
                    ]}
                  >
                    {tab.count}
                  </Text>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>

        {loading ? (
          <View style={styles.stateBox}>
            <ActivityIndicator size="large" color="#A33B16" />
            <Text style={styles.stateText}>{t.loading}</Text>
          </View>
        ) : error ? (
          <View style={styles.stateBox}>
            <Text style={styles.errorText}>{error}</Text>
            <Pressable style={styles.retryButton} onPress={() => fetchOrders()}>
              <Text style={styles.retryText}>{t.retry}</Text>
            </Pressable>
          </View>
        ) : currentOrders.length === 0 ? (
          <View style={styles.stateBox}>
            <Text style={styles.emptyIcon}>ॐ</Text>
            <Text style={styles.stateText}>{t.empty}</Text>
          </View>
        ) : activeTab === 'videos' ? (
          videoBookings.map(renderVideo)
        ) : (
          currentOrders.map(renderBooking)
        )}
      </ScrollView>
    </View>
  );
}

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

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  content: {
    paddingHorizontal: 18,
    paddingTop: 14,
    paddingBottom: 28,
    gap: 17,
  },
  header: {
    paddingTop: 10,
    paddingBottom: 8,
    paddingHorizontal: 3,
  },
  eyebrow: {
    color: C.orange,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
    fontFamily: 'sans-serif',
  },
  title: {
    color: C.dark,
    fontSize: 30,
    lineHeight: 37,
    fontWeight: '900',
    fontFamily: 'sans-serif',
    letterSpacing: -0.7,
    marginTop: 5,
  },
  subtitle: {
    color: C.muted,
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '500',
    marginTop: 6,
  },
  tabs: { gap: 9, paddingVertical: 4, paddingRight: 14 },
  tab: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    borderRadius: 24,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
  },
  activeTab: { backgroundColor: C.primary, borderColor: C.primary },
  tabText: { color: C.muted, fontSize: 13, fontWeight: '800' },
  activeTabText: { color: C.white },
  countPill: {
    minWidth: 22,
    height: 22,
    paddingHorizontal: 6,
    borderRadius: 11,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: C.pale,
  },
  activeCountPill: { backgroundColor: C.white },
  countText: { color: C.primary, fontSize: 11, fontWeight: '900' },
  activeCountText: { color: C.primary },
  bookingCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 19,
    padding: 18,
    gap: 14,
    shadowColor: C.dark,
    shadowOpacity: 0.055,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 2,
  },
  cardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  cardHeading: { flex: 1, gap: 5 },
  cardEyebrow: {
    color: C.muted,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  bookingId: { color: C.dark, fontSize: 16, lineHeight: 22, fontWeight: '900' },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    borderRadius: 20,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderWidth: 1,
  },
  pendingBadge: { backgroundColor: '#FFF3E6', borderColor: '#F2D0A8' },
  completedBadge: { backgroundColor: '#EAF7ED', borderColor: '#BFE2C7' },
  statusDot: { width: 7, height: 7, borderRadius: 4 },
  pendingDot: { backgroundColor: C.orange },
  completedDot: { backgroundColor: '#1E8E4E' },
  statusText: { fontSize: 12, fontWeight: '900' },
  pendingText: { color: '#A25611' },
  completedText: { color: '#157A3D' },
  divider: { height: 1, backgroundColor: '#F0E2D9' },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 14,
  },
  infoLabel: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 20,
    flex: 0.9,
    fontWeight: '500',
  },
  infoValue: {
    color: C.dark,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '800',
    flex: 1.35,
    textAlign: 'right',
  },
  block: { gap: 7 },
  blockLabel: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 20,
    fontWeight: '800',
  },
  blockValue: {
    color: C.dark,
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
  },
  muted: { color: '#9A8175', fontSize: 13, lineHeight: 20 },
  amountRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 5,
  },
  amountLabel: { color: C.dark, fontSize: 15, fontWeight: '800' },
  amountValue: {
    color: C.primary,
    fontSize: 23,
    lineHeight: 29,
    fontWeight: '900',
  },
  stateBox: {
    minHeight: 210,
    borderRadius: 19,
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 14,
  },
  stateText: {
    color: C.muted,
    fontSize: 15,
    lineHeight: 23,
    textAlign: 'center',
    fontWeight: '600',
  },
  errorText: {
    color: '#B42318',
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: C.primary,
    borderRadius: 12,
    paddingHorizontal: 24,
    paddingVertical: 13,
  },
  retryText: { color: C.white, fontSize: 14, fontWeight: '900' },
  emptyIcon: { color: C.gold, fontSize: 42, fontWeight: '800' },
  videoTitle: {
    color: C.dark,
    fontSize: 18,
    lineHeight: 25,
    fontWeight: '900',
  },
  videoButton: {
    backgroundColor: C.primary,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
  },
  videoButtonText: { color: C.white, fontSize: 14, fontWeight: '900' },
});
