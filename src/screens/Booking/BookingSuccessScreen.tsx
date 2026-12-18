// import React from 'react';
// import {
//   ScrollView,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { BookingStackParamList } from '../../types/booking.types';
// import { Language } from '../../types/auth.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'BookingSuccess'>;

// const COPY = {
//   en: {
//     title: 'Booking submitted!',
//     subtitle: 'Your pooja booking request has been received.',
//     pending: 'Pending verification',
//     pendingText:
//       'Your payment proof has been submitted. Our team will review the details and update your booking status.',
//     bookingId: 'Booking ID',
//     paymentId: 'Payment reference',
//     pooja: 'Pooja',
//     date: 'Pooja date',
//     amount: 'Amount submitted',
//     next: 'What happens next?',
//     nextText:
//       'Please keep your booking ID safe. The team will verify your payment proof and confirm the booking after review.',
//     home: 'Back to Home',
//     bookings: 'View My Bookings',
//   },
//   hi: {
//     title: 'बुकिंग सबमिट हो गई!',
//     subtitle: 'आपकी पूजा बुकिंग का अनुरोध प्राप्त हो गया है।',
//     pending: 'सत्यापन बाकी है',
//     pendingText:
//       'आपका भुगतान प्रमाण सबमिट हो गया है। हमारी टीम जानकारी की जांच करके बुकिंग का स्टेटस अपडेट करेगी।',
//     bookingId: 'बुकिंग ID',
//     paymentId: 'पेमेंट रेफरेंस',
//     pooja: 'पूजा',
//     date: 'पूजा की तारीख',
//     amount: 'जमा की गई राशि',
//     next: 'अब आगे क्या होगा?',
//     nextText:
//       'अपनी बुकिंग ID सुरक्षित रखें। टीम भुगतान प्रमाण की जांच करने के बाद बुकिंग कन्फर्म करेगी।',
//     home: 'होम पर जाएं',
//     bookings: 'मेरी बुकिंग देखें',
//   },
//   mr: {
//     title: 'बुकिंग सबमिट झाली!',
//     subtitle: 'तुमची पूजा बुकिंग विनंती प्राप्त झाली आहे.',
//     pending: 'पडताळणी बाकी',
//     pendingText:
//       'तुमचा पेमेंट पुरावा सबमिट झाला आहे. आमची टीम तपशील तपासून बुकिंगची स्थिती अपडेट करेल.',
//     bookingId: 'बुकिंग ID',
//     paymentId: 'पेमेंट संदर्भ',
//     pooja: 'पूजा',
//     date: 'पूजेची तारीख',
//     amount: 'सबमिट केलेली रक्कम',
//     next: 'पुढे काय होईल?',
//     nextText:
//       'तुमचा बुकिंग ID सुरक्षित ठेवा. टीम पेमेंट पुरावा तपासल्यानंतर बुकिंगची पुष्टी करेल.',
//     home: 'होमवर जा',
//     bookings: 'माझ्या बुकिंग पहा',
//   },
// } as const;

// export default function BookingSuccessScreen({
//   language,
//   route,
//   navigation,
// }: Props) {
//   const insets = useSafeAreaInsets();
//   const t = COPY[language] ?? COPY.en;
//   const { bookingId, paymentId, amount, selectedPooja, selectedDate } =
//     route.params;
//   const poojaName =
//     selectedPooja?.name ||
//     selectedPooja?.pooja_name ||
//     selectedPooja?.title ||
//     '-';

//   const date = selectedDate
//     ? new Date(`${selectedDate.slice(0, 10)}T00:00:00`).toLocaleDateString(
//         language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
//       )
//     : '-';

//   const goHome = () => {
//     // Return to the root of the app's tab navigator.
//     const parent = navigation.getParent();
//     if (parent) {
//       parent.navigate('Home' as never);
//     } else {
//       navigation.popToTop();
//     }
//   };

//   const goBookings = () => {
//     const parent = navigation.getParent();
//     if (parent) {
//       parent.navigate('MyBookings' as never);
//     } else {
//       navigation.popToTop();
//     }
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <ScrollView
//         contentContainerStyle={[
//           styles.content,
//           { paddingBottom: Math.max(insets.bottom, 20) + 24 },
//         ]}
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.hero}>
//           <View style={styles.successCircle}>
//             <Text style={styles.tick}>✓</Text>
//           </View>
//           <Text style={styles.title}>{t.title}</Text>
//           <Text style={styles.subtitle}>{t.subtitle}</Text>
//           <View style={styles.statusPill}>
//             <View style={styles.statusDot} />
//             <Text style={styles.statusText}>{t.pending}</Text>
//           </View>
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.cardTitle}>{t.pending}</Text>
//           <Text style={styles.body}>{t.pendingText}</Text>
//           <View style={styles.separator} />
//           <Detail label={t.bookingId} value={bookingId} />
//           <Detail label={t.paymentId} value={paymentId} />
//           <Detail label={t.pooja} value={poojaName} />
//           <Detail label={t.date} value={date} />
//           <View style={styles.amountRow}>
//             <Text style={styles.amountLabel}>{t.amount}</Text>
//             <Text style={styles.amountValue}>
//               ₹{Number(amount || 0).toLocaleString('en-IN')}
//             </Text>
//           </View>
//         </View>

//         <View style={styles.infoCard}>
//           <Text style={styles.infoTitle}>{t.next}</Text>
//           <Text style={styles.body}>{t.nextText}</Text>
//         </View>

//         <TouchableOpacity
//           style={styles.primaryButton}
//           onPress={goHome}
//           activeOpacity={0.85}
//         >
//           <Text style={styles.primaryText}>{t.home}</Text>
//         </TouchableOpacity>
//         <TouchableOpacity
//           style={styles.secondaryButton}
//           onPress={goBookings}
//           activeOpacity={0.85}
//         >
//           <Text style={styles.secondaryText}>{t.bookings}</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </View>
//   );
// }

// function Detail({ label, value }: { label: string; value: string }) {
//   return (
//     <View style={styles.detailRow}>
//       <Text style={styles.detailLabel}>{label}</Text>
//       <Text style={styles.detailValue} selectable>
//         {String(value || '-')}
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: '#F8FAFC' },
//   content: { padding: 20, gap: 16 },
//   hero: { alignItems: 'center', paddingTop: 22, paddingBottom: 8 },
//   successCircle: {
//     width: 82,
//     height: 82,
//     borderRadius: 41,
//     backgroundColor: '#DCFCE7',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 18,
//   },
//   tick: { color: '#15803D', fontSize: 45, fontWeight: '900', lineHeight: 52 },
//   title: {
//     color: '#172554',
//     fontSize: 25,
//     fontWeight: '900',
//     textAlign: 'center',
//   },
//   subtitle: {
//     color: '#64748B',
//     fontSize: 14,
//     lineHeight: 21,
//     textAlign: 'center',
//     marginTop: 7,
//   },
//   statusPill: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     backgroundColor: '#FEF3C7',
//     paddingHorizontal: 13,
//     paddingVertical: 8,
//     borderRadius: 20,
//     marginTop: 14,
//   },
//   statusDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#D97706',
//   },
//   statusText: { color: '#92400E', fontSize: 12, fontWeight: '800' },
//   card: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 18,
//     padding: 17,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//     gap: 12,
//   },
//   cardTitle: { color: '#1E293B', fontSize: 17, fontWeight: '800' },
//   body: { color: '#64748B', fontSize: 13, lineHeight: 20 },
//   separator: { height: 1, backgroundColor: '#E2E8F0', marginVertical: 2 },
//   detailRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     gap: 12,
//   },
//   detailLabel: { color: '#64748B', fontSize: 13, flex: 1 },
//   detailValue: {
//     color: '#1E293B',
//     fontSize: 13,
//     fontWeight: '700',
//     flex: 1.4,
//     textAlign: 'right',
//   },
//   amountRow: {
//     borderTopWidth: 1,
//     borderTopColor: '#E2E8F0',
//     paddingTop: 13,
//     marginTop: 3,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   amountLabel: { color: '#334155', fontSize: 14, fontWeight: '700' },
//   amountValue: { color: '#B45309', fontSize: 22, fontWeight: '900' },
//   infoCard: {
//     backgroundColor: '#EFF6FF',
//     borderRadius: 16,
//     padding: 16,
//     gap: 8,
//     borderWidth: 1,
//     borderColor: '#DBEAFE',
//   },
//   infoTitle: { color: '#1E40AF', fontSize: 15, fontWeight: '800' },
//   primaryButton: {
//     backgroundColor: '#B45309',
//     borderRadius: 14,
//     minHeight: 52,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 2,
//   },
//   primaryText: { color: '#FFFFFF', fontSize: 15, fontWeight: '800' },
//   secondaryButton: {
//     borderWidth: 1,
//     borderColor: '#B45309',
//     borderRadius: 14,
//     minHeight: 50,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   secondaryText: { color: '#92400E', fontSize: 15, fontWeight: '800' },
// });

// import React from 'react';
// import {
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import type { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import {
//   Check,
//   CalendarCheck,
//   ClipboardCheck,
//   Home,
//   ChevronRight,
// } from 'lucide-react-native';

// import { useAuth } from '../../context/AuthContext';
// import AppHeader from '../../components/common/AppHeader';
// import type { BookingStackParamList } from '../../types/booking.types';
// import type { Language } from '../../types/auth.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'BookingSuccess'>;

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
//   successBg: '#F0F8E9',
//   success: '#397A32',
//   pendingBg: '#FFF4D8',
//   pending: '#946200',
// };

// const COPY = {
//   en: {
//     title: 'Booking submitted!',
//     subtitle: 'Your pooja booking request has been received.',
//     pending: 'Pending verification',
//     pendingText:
//       'Your payment proof has been submitted. Our team will review the details and update your booking status.',
//     bookingId: 'Booking ID',
//     paymentId: 'Payment reference',
//     pooja: 'Pooja',
//     date: 'Pooja date',
//     amount: 'Amount submitted',
//     next: 'What happens next?',
//     nextText:
//       'Please keep your booking ID safe. Our team will verify your payment proof and confirm the booking after review.',
//     home: 'Back to Home',
//     bookings: 'View My Bookings',
//   },
//   hi: {
//     title: 'बुकिंग सबमिट हो गई!',
//     subtitle: 'आपकी पूजा बुकिंग का अनुरोध प्राप्त हो गया है।',
//     pending: 'सत्यापन बाकी है',
//     pendingText:
//       'आपका भुगतान प्रमाण सबमिट हो गया है। हमारी टीम जानकारी की जांच करके बुकिंग का स्टेटस अपडेट करेगी।',
//     bookingId: 'बुकिंग ID',
//     paymentId: 'पेमेंट रेफरेंस',
//     pooja: 'पूजा',
//     date: 'पूजा की तारीख',
//     amount: 'जमा की गई राशि',
//     next: 'अब आगे क्या होगा?',
//     nextText:
//       'अपनी बुकिंग ID सुरक्षित रखें। टीम भुगतान प्रमाण की जांच करने के बाद बुकिंग कन्फर्म करेगी।',
//     home: 'होम पर जाएं',
//     bookings: 'मेरी बुकिंग देखें',
//   },
//   mr: {
//     title: 'बुकिंग सबमिट झाली!',
//     subtitle: 'तुमची पूजा बुकिंग विनंती प्राप्त झाली आहे.',
//     pending: 'पडताळणी बाकी',
//     pendingText:
//       'तुमचा पेमेंट पुरावा सबमिट झाला आहे. आमची टीम तपशील तपासून बुकिंगची स्थिती अपडेट करेल.',
//     bookingId: 'बुकिंग ID',
//     paymentId: 'पेमेंट संदर्भ',
//     pooja: 'पूजा',
//     date: 'पूजेची तारीख',
//     amount: 'सबमिट केलेली रक्कम',
//     next: 'पुढे काय होईल?',
//     nextText:
//       'तुमचा बुकिंग ID सुरक्षित ठेवा. टीम पेमेंट पुरावा तपासल्यानंतर बुकिंगची पुष्टी करेल.',
//     home: 'होमवर जा',
//     bookings: 'माझ्या बुकिंग पहा',
//   },
// } as const;

// export default function BookingSuccessScreen({
//   language,
//   route,
//   navigation,
// }: Props) {
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth();
//   const t = COPY[language] ?? COPY.en;
//   const { bookingId, paymentId, amount, selectedPooja, selectedDate } =
//     route.params;

//   const poojaName =
//     selectedPooja?.name ||
//     selectedPooja?.pooja_name ||
//     selectedPooja?.title ||
//     '-';

//   const date = selectedDate
//     ? new Date(`${selectedDate.slice(0, 10)}T00:00:00`).toLocaleDateString(
//         language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
//       )
//     : '-';

//   const getTabNavigation = () => navigation.getParent<any>();

//   const goHome = () => {
//     const tabs = getTabNavigation();
//     if (tabs?.navigate) {
//       tabs.navigate('Home');
//       return;
//     }
//     navigation.popToTop();
//   };

//   // AppNavigator tab route is named "Bookings" (not "MyBookings").
//   const goBookings = () => {
//     const tabs = getTabNavigation();
//     if (tabs?.navigate) {
//       tabs.navigate('Bookings');
//       return;
//     }
//     navigation.popToTop();
//   };

//   const openLogin = () => {
//     const rootNavigation: any =
//       navigation.getParent()?.getParent() ?? navigation.getParent();
//     rootNavigation?.navigate?.('Auth', { screen: 'Login' });
//   };

//   const openProfile = () => {
//     (navigation as any).navigate('Profile');
//   };

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="dark-content" />
//       <AppHeader
//         isLoggedIn={!!user}
//         onMenuPress={goHome}
//         onLoginPress={openLogin}
//         onProfilePress={openProfile}
//         onBrandPress={goHome}
//       />

//       <ScrollView
//         contentContainerStyle={[
//           styles.content,
//           { paddingBottom: Math.max(insets.bottom, 16) + 24 },
//         ]}
//         showsVerticalScrollIndicator={false}
//       >
//         <View style={styles.hero}>
//           <View style={styles.successCircle}>
//             <Check color={C.success} size={43} strokeWidth={3.2} />
//           </View>
//           <Text style={styles.eyebrow}>PUNYAKALP</Text>
//           <Text style={styles.title}>{t.title}</Text>
//           <Text style={styles.subtitle}>{t.subtitle}</Text>
//           <View style={styles.statusPill}>
//             <View style={styles.statusDot} />
//             <Text style={styles.statusText}>{t.pending}</Text>
//           </View>
//         </View>

//         <View style={styles.card}>
//           <View style={styles.cardHeading}>
//             <View style={styles.cardIcon}>
//               <ClipboardCheck color={C.primary} size={19} />
//             </View>
//             <Text style={styles.cardTitle}>{t.pending}</Text>
//           </View>
//           <Text style={styles.body}>{t.pendingText}</Text>
//           <View style={styles.separator} />
//           <Detail label={t.bookingId} value={bookingId} />
//           <Detail label={t.paymentId} value={paymentId} />
//           <Detail label={t.pooja} value={poojaName} />
//           <Detail label={t.date} value={date} />
//           <View style={styles.amountRow}>
//             <Text style={styles.amountLabel}>{t.amount}</Text>
//             <Text style={styles.amountValue}>
//               ₹{Number(amount || 0).toLocaleString('en-IN')}
//             </Text>
//           </View>
//         </View>

//         <View style={styles.infoCard}>
//           <View style={styles.infoHeading}>
//             <View style={styles.infoIcon}>
//               <CalendarCheck color={C.gold} size={18} />
//             </View>
//             <Text style={styles.infoTitle}>{t.next}</Text>
//           </View>
//           <Text style={styles.infoBody}>{t.nextText}</Text>
//         </View>

//         <TouchableOpacity
//           style={styles.primaryButton}
//           onPress={goBookings}
//           activeOpacity={0.86}
//         >
//           <CalendarCheck color={C.white} size={19} />
//           <Text style={styles.primaryText}>{t.bookings}</Text>
//           <ChevronRight color={C.white} size={19} />
//         </TouchableOpacity>

//         <TouchableOpacity
//           style={styles.secondaryButton}
//           onPress={goHome}
//           activeOpacity={0.86}
//         >
//           <Home color={C.primary} size={18} />
//           <Text style={styles.secondaryText}>{t.home}</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </View>
//   );
// }

// function Detail({ label, value }: { label: string; value: unknown }) {
//   return (
//     <View style={styles.detailRow}>
//       <Text style={styles.detailLabel}>{label}</Text>
//       <Text style={styles.detailValue} selectable>
//         {String(value || '-')}
//       </Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: C.cream },
//   content: { paddingHorizontal: 18, paddingTop: 16, gap: 15 },
//   hero: { alignItems: 'center', paddingTop: 8, paddingBottom: 4 },
//   successCircle: {
//     width: 82,
//     height: 82,
//     borderRadius: 41,
//     backgroundColor: C.successBg,
//     borderWidth: 1,
//     borderColor: '#D7E9CC',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 13,
//   },
//   eyebrow: {
//     color: C.orange,
//     fontSize: 11,
//     fontWeight: '900',
//     letterSpacing: 2.2,
//     marginBottom: 5,
//   },
//   title: {
//     color: C.dark,
//     fontSize: 27,
//     lineHeight: 34,
//     fontWeight: '900',
//     textAlign: 'center',
//   },
//   subtitle: {
//     color: C.muted,
//     fontSize: 15,
//     lineHeight: 22,
//     textAlign: 'center',
//     marginTop: 6,
//   },
//   statusPill: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 8,
//     backgroundColor: C.pendingBg,
//     borderWidth: 1,
//     borderColor: '#F1D99C',
//     paddingHorizontal: 14,
//     paddingVertical: 8,
//     borderRadius: 22,
//     marginTop: 13,
//   },
//   statusDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: C.pending,
//   },
//   statusText: { color: C.pending, fontSize: 13, fontWeight: '800' },
//   card: {
//     backgroundColor: C.card,
//     borderRadius: 19,
//     padding: 17,
//     borderWidth: 1,
//     borderColor: C.border,
//     gap: 13,
//     shadowColor: C.dark,
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.045,
//     shadowRadius: 8,
//     elevation: 2,
//   },
//   cardHeading: { flexDirection: 'row', alignItems: 'center', gap: 10 },
//   cardIcon: {
//     width: 36,
//     height: 36,
//     borderRadius: 11,
//     backgroundColor: '#F8E9E1',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   cardTitle: { color: C.dark, fontSize: 18, fontWeight: '900' },
//   body: { color: C.muted, fontSize: 14, lineHeight: 21 },
//   separator: { height: 1, backgroundColor: C.border, marginVertical: 1 },
//   detailRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     gap: 12,
//   },
//   detailLabel: { color: C.muted, fontSize: 14, flex: 0.9, lineHeight: 20 },
//   detailValue: {
//     color: C.dark,
//     fontSize: 14,
//     fontWeight: '800',
//     flex: 1.4,
//     textAlign: 'right',
//     lineHeight: 20,
//   },
//   amountRow: {
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     paddingTop: 14,
//     marginTop: 2,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     gap: 10,
//   },
//   amountLabel: { color: C.dark, fontSize: 15, fontWeight: '800' },
//   amountValue: { color: C.primary, fontSize: 25, fontWeight: '900' },
//   infoCard: {
//     backgroundColor: '#FFF5E8',
//     borderRadius: 17,
//     padding: 16,
//     gap: 9,
//     borderWidth: 1,
//     borderColor: '#F0D9B8',
//   },
//   infoHeading: { flexDirection: 'row', alignItems: 'center', gap: 9 },
//   infoIcon: {
//     width: 33,
//     height: 33,
//     borderRadius: 10,
//     backgroundColor: '#FCE8C8',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   infoTitle: { color: C.dark, fontSize: 16, fontWeight: '900' },
//   infoBody: { color: C.muted, fontSize: 14, lineHeight: 21 },
//   primaryButton: {
//     backgroundColor: C.primary,
//     borderRadius: 14,
//     minHeight: 54,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 10,
//     paddingHorizontal: 16,
//     shadowColor: C.primary,
//     shadowOffset: { width: 0, height: 4 },
//     shadowOpacity: 0.16,
//     shadowRadius: 7,
//     elevation: 3,
//   },
//   primaryText: {
//     color: C.white,
//     fontSize: 16,
//     fontWeight: '900',
//     flex: 1,
//     textAlign: 'center',
//   },
//   secondaryButton: {
//     backgroundColor: C.white,
//     borderWidth: 1.3,
//     borderColor: C.primary,
//     borderRadius: 14,
//     minHeight: 51,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 9,
//   },
//   secondaryText: { color: C.primary, fontSize: 15, fontWeight: '900' },
// });

import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Check,
  CalendarCheck,
  ClipboardCheck,
  Home,
  ChevronRight,
} from 'lucide-react-native';

import { useAuth } from '../../context/AuthContext';
import AppHeader from '../../components/common/AppHeader';
import type { BookingStackParamList } from '../../types/booking.types';
import type { Language } from '../../types/auth.types';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'BookingSuccess'>;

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
  successBg: '#F0F8E9',
  success: '#397A32',
  pendingBg: '#FFF4D8',
  pending: '#946200',
};

const COPY = {
  en: {
    title: 'Booking submitted!',
    subtitle: 'Your pooja booking request has been received.',
    pending: 'Pending verification',
    pendingText:
      'Your payment proof has been submitted. Our team will review the details and update your booking status.',
    bookingId: 'Booking ID',
    paymentId: 'Payment reference',
    pooja: 'Pooja',
    date: 'Pooja date',
    amount: 'Amount submitted',
    next: 'What happens next?',
    nextText:
      'Please keep your booking ID safe. Our team will verify your payment proof and confirm the booking after review.',
    home: 'Back to Home',
    bookings: 'View My Bookings',
  },
  hi: {
    title: 'बुकिंग सबमिट हो गई!',
    subtitle: 'आपकी पूजा बुकिंग का अनुरोध प्राप्त हो गया है।',
    pending: 'सत्यापन बाकी है',
    pendingText:
      'आपका भुगतान प्रमाण सबमिट हो गया है। हमारी टीम जानकारी की जांच करके बुकिंग का स्टेटस अपडेट करेगी।',
    bookingId: 'बुकिंग ID',
    paymentId: 'पेमेंट रेफरेंस',
    pooja: 'पूजा',
    date: 'पूजा की तारीख',
    amount: 'जमा की गई राशि',
    next: 'अब आगे क्या होगा?',
    nextText:
      'अपनी बुकिंग ID सुरक्षित रखें। टीम भुगतान प्रमाण की जांच करने के बाद बुकिंग कन्फर्म करेगी।',
    home: 'होम पर जाएं',
    bookings: 'मेरी बुकिंग देखें',
  },
  mr: {
    title: 'बुकिंग सबमिट झाली!',
    subtitle: 'तुमची पूजा बुकिंग विनंती प्राप्त झाली आहे.',
    pending: 'पडताळणी बाकी',
    pendingText:
      'तुमचा पेमेंट पुरावा सबमिट झाला आहे. आमची टीम तपशील तपासून बुकिंगची स्थिती अपडेट करेल.',
    bookingId: 'बुकिंग ID',
    paymentId: 'पेमेंट संदर्भ',
    pooja: 'पूजा',
    date: 'पूजेची तारीख',
    amount: 'सबमिट केलेली रक्कम',
    next: 'पुढे काय होईल?',
    nextText:
      'तुमचा बुकिंग ID सुरक्षित ठेवा. टीम पेमेंट पुरावा तपासल्यानंतर बुकिंगची पुष्टी करेल.',
    home: 'होमवर जा',
    bookings: 'माझ्या बुकिंग पहा',
  },
} as const;

export default function BookingSuccessScreen({
  language,
  route,
  navigation,
}: Props) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const t = COPY[language] ?? COPY.en;
  const { bookingId, paymentId, amount, selectedPooja, selectedDate } =
    route.params;

  const poojaName =
    selectedPooja?.name ||
    selectedPooja?.pooja_name ||
    selectedPooja?.title ||
    '-';

  const date = selectedDate
    ? new Date(`${selectedDate.slice(0, 10)}T00:00:00`).toLocaleDateString(
        language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
      )
    : '-';

  const getTabNavigation = () => navigation.getParent<any>();

  /**
   * Clear the completed booking flow from the nested Pooja stack.
   * Reopening the Pooja tab will start at PoojaList instead of restoring
   * the previous booking/payment/success screens.
   */
  const resetPoojaFlow = () => {
    navigation.reset({
      index: 0,
      routes: [{ name: 'PoojaList' }],
    });
  };

  const goHome = () => {
    resetPoojaFlow();

    const tabs = getTabNavigation();
    if (tabs?.navigate) {
      tabs.navigate('Home');
      return;
    }

    navigation.popToTop();
  };

  // AppNavigator tab route is named "Bookings" (not "MyBookings").
  const goBookings = () => {
    resetPoojaFlow();

    const tabs = getTabNavigation();
    if (tabs?.navigate) {
      tabs.navigate('Bookings');
      return;
    }

    navigation.popToTop();
  };

  const openLogin = () => {
    const rootNavigation: any =
      navigation.getParent()?.getParent() ?? navigation.getParent();
    rootNavigation?.navigate?.('Auth', { screen: 'Login' });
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

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 16) + 24 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.successCircle}>
            <Check color={C.success} size={43} strokeWidth={3.2} />
          </View>
          <Text style={styles.eyebrow}>PUNYAKALP</Text>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
          <View style={styles.statusPill}>
            <View style={styles.statusDot} />
            <Text style={styles.statusText}>{t.pending}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeading}>
            <View style={styles.cardIcon}>
              <ClipboardCheck color={C.primary} size={19} />
            </View>
            <Text style={styles.cardTitle}>{t.pending}</Text>
          </View>
          <Text style={styles.body}>{t.pendingText}</Text>
          <View style={styles.separator} />
          <Detail label={t.bookingId} value={bookingId} />
          <Detail label={t.paymentId} value={paymentId} />
          <Detail label={t.pooja} value={poojaName} />
          <Detail label={t.date} value={date} />
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>{t.amount}</Text>
            <Text style={styles.amountValue}>
              ₹{Number(amount || 0).toLocaleString('en-IN')}
            </Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <View style={styles.infoHeading}>
            <View style={styles.infoIcon}>
              <CalendarCheck color={C.gold} size={18} />
            </View>
            <Text style={styles.infoTitle}>{t.next}</Text>
          </View>
          <Text style={styles.infoBody}>{t.nextText}</Text>
        </View>

        <TouchableOpacity
          style={styles.primaryButton}
          onPress={goBookings}
          activeOpacity={0.86}
        >
          <CalendarCheck color={C.white} size={19} />
          <Text style={styles.primaryText}>{t.bookings}</Text>
          <ChevronRight color={C.white} size={19} />
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.secondaryButton}
          onPress={goHome}
          activeOpacity={0.86}
        >
          <Home color={C.primary} size={18} />
          <Text style={styles.secondaryText}>{t.home}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function Detail({ label, value }: { label: string; value: unknown }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue} selectable>
        {String(value || '-')}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  content: { paddingHorizontal: 18, paddingTop: 16, gap: 15 },
  hero: { alignItems: 'center', paddingTop: 8, paddingBottom: 4 },
  successCircle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    backgroundColor: C.successBg,
    borderWidth: 1,
    borderColor: '#D7E9CC',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
  },
  eyebrow: {
    color: C.orange,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 2.2,
    marginBottom: 5,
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
    fontSize: 15,
    lineHeight: 22,
    textAlign: 'center',
    marginTop: 6,
  },
  statusPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    backgroundColor: C.pendingBg,
    borderWidth: 1,
    borderColor: '#F1D99C',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 22,
    marginTop: 13,
  },
  statusDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.pending,
  },
  statusText: { color: C.pending, fontSize: 13, fontWeight: '800' },
  card: {
    backgroundColor: C.card,
    borderRadius: 19,
    padding: 17,
    borderWidth: 1,
    borderColor: C.border,
    gap: 13,
    shadowColor: C.dark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.045,
    shadowRadius: 8,
    elevation: 2,
  },
  cardHeading: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  cardIcon: {
    width: 36,
    height: 36,
    borderRadius: 11,
    backgroundColor: '#F8E9E1',
    alignItems: 'center',
    justifyContent: 'center',
  },
  cardTitle: { color: C.dark, fontSize: 18, fontWeight: '900' },
  body: { color: C.muted, fontSize: 14, lineHeight: 21 },
  separator: { height: 1, backgroundColor: C.border, marginVertical: 1 },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  detailLabel: { color: C.muted, fontSize: 14, flex: 0.9, lineHeight: 20 },
  detailValue: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '800',
    flex: 1.4,
    textAlign: 'right',
    lineHeight: 20,
  },
  amountRow: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 14,
    marginTop: 2,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  amountLabel: { color: C.dark, fontSize: 15, fontWeight: '800' },
  amountValue: { color: C.primary, fontSize: 25, fontWeight: '900' },
  infoCard: {
    backgroundColor: '#FFF5E8',
    borderRadius: 17,
    padding: 16,
    gap: 9,
    borderWidth: 1,
    borderColor: '#F0D9B8',
  },
  infoHeading: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  infoIcon: {
    width: 33,
    height: 33,
    borderRadius: 10,
    backgroundColor: '#FCE8C8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  infoTitle: { color: C.dark, fontSize: 16, fontWeight: '900' },
  infoBody: { color: C.muted, fontSize: 14, lineHeight: 21 },
  primaryButton: {
    backgroundColor: C.primary,
    borderRadius: 14,
    minHeight: 54,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 16,
    shadowColor: C.primary,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.16,
    shadowRadius: 7,
    elevation: 3,
  },
  primaryText: {
    color: C.white,
    fontSize: 16,
    fontWeight: '900',
    flex: 1,
    textAlign: 'center',
  },
  secondaryButton: {
    backgroundColor: C.white,
    borderWidth: 1.3,
    borderColor: C.primary,
    borderRadius: 14,
    minHeight: 51,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 9,
  },
  secondaryText: { color: C.primary, fontSize: 15, fontWeight: '900' },
});
