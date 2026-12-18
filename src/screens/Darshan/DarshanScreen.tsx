// import React, { useCallback, useEffect, useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { useFocusEffect, useNavigation } from '@react-navigation/native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import AppHeader from '../../components/common/AppHeader';
// import api from '../../services/api';
// import { useAuth } from '../../context/AuthContext';
// import type { Language } from '../../types/auth.types';

// type DarshanSlot = {
//   id: number;
//   slot_date: string;
//   start_time: string;
//   end_time: string;
//   price: number | string;
//   capacity: number;
//   available_seats: number;
// };

// type Props = { language: Language };

// const COPY = {
//   en: {
//     title: 'Book Your Darshan',
//     subtitle: 'Choose a date and a convenient time slot.',
//     date: 'Select date',
//     slots: 'Available time slots',
//     devotees: 'Number of devotees',
//     details: 'Booking details',
//     name: 'Full name',
//     phone: 'Mobile number',
//     email: 'Email (optional)',
//     total: 'Total amount',
//     continue: 'Continue to payment',
//     loading: 'Loading slots...',
//     empty: 'No slots available for this date. Please choose another date.',
//     chooseDate: 'Please select a date.',
//     chooseSlot: 'Please select an available time slot.',
//     enterName: 'Please enter your name.',
//     enterPhone: 'Please enter a valid 10-digit mobile number.',
//     failed: 'Unable to load Darshan slots.',
//     seats: 'seats left',
//     perPerson: 'per person',
//     noCharge: 'Free',
//     login:
//       'You can browse slots as a guest. Login will be required at payment.',
//   },
//   hi: {
//     title: 'दर्शन बुक करें',
//     subtitle: 'तारीख और अपनी सुविधानुसार समय चुनें।',
//     date: 'तारीख चुनें',
//     slots: 'उपलब्ध समय स्लॉट',
//     devotees: 'भक्तों की संख्या',
//     details: 'बुकिंग विवरण',
//     name: 'पूरा नाम',
//     phone: 'मोबाइल नंबर',
//     email: 'ईमेल (वैकल्पिक)',
//     total: 'कुल राशि',
//     continue: 'पेमेंट के लिए आगे बढ़ें',
//     loading: 'स्लॉट लोड हो रहे हैं...',
//     empty: 'इस तारीख के लिए स्लॉट उपलब्ध नहीं हैं। दूसरी तारीख चुनें।',
//     chooseDate: 'कृपया तारीख चुनें।',
//     chooseSlot: 'कृपया उपलब्ध स्लॉट चुनें।',
//     enterName: 'कृपया अपना नाम दर्ज करें।',
//     enterPhone: 'कृपया 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     failed: 'दर्शन स्लॉट लोड नहीं हो सके।',
//     seats: 'सीट बाकी',
//     perPerson: 'प्रति व्यक्ति',
//     noCharge: 'निःशुल्क',
//     login:
//       'आप गेस्ट के रूप में स्लॉट देख सकते हैं। पेमेंट के समय लॉगिन जरूरी होगा।',
//   },
//   mr: {
//     title: 'दर्शन बुक करा',
//     subtitle: 'तारीख आणि सोयीची वेळ निवडा.',
//     date: 'तारीख निवडा',
//     slots: 'उपलब्ध वेळ स्लॉट',
//     devotees: 'भक्तांची संख्या',
//     details: 'बुकिंग तपशील',
//     name: 'पूर्ण नाव',
//     phone: 'मोबाईल नंबर',
//     email: 'ईमेल (पर्यायी)',
//     total: 'एकूण रक्कम',
//     continue: 'पेमेंटसाठी पुढे जा',
//     loading: 'स्लॉट लोड होत आहेत...',
//     empty: 'या तारखेसाठी स्लॉट उपलब्ध नाहीत. दुसरी तारीख निवडा.',
//     chooseDate: 'कृपया तारीख निवडा.',
//     chooseSlot: 'कृपया उपलब्ध स्लॉट निवडा.',
//     enterName: 'कृपया तुमचे नाव टाका.',
//     enterPhone: 'कृपया 10 अंकी मोबाईल नंबर टाका.',
//     failed: 'दर्शन स्लॉट लोड करता आले नाहीत.',
//     seats: 'जागा शिल्लक',
//     perPerson: 'प्रति व्यक्ती',
//     noCharge: 'मोफत',
//     login:
//       'तुम्ही गेस्ट म्हणून स्लॉट पाहू शकता. पेमेंटच्या वेळी लॉगिन आवश्यक असेल.',
//   },
// } as const;

// const pad = (value: number) => String(value).padStart(2, '0');
// const toISODate = (date: Date) =>
//   `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

// const formatTime = (value: string) => {
//   const [hourText, minuteText] = String(value).split(':');
//   const hour = Number(hourText);
//   const suffix = hour >= 12 ? 'PM' : 'AM';
//   const displayHour = hour % 12 || 12;
//   return `${displayHour}:${minuteText || '00'} ${suffix}`;
// };

// export default function DarshanScreen({ language }: Props) {
//   const navigation = useNavigation<any>();
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth();
//   const t = COPY[language] ?? COPY.en;

//   const dates = useMemo(
//     () =>
//       Array.from({ length: 10 }, (_, index) => {
//         const date = new Date();
//         date.setDate(date.getDate() + index);
//         return date;
//       }),
//     [],
//   );

//   // Start from tomorrow so upcoming slots are visible immediately.
//   // Users can still select today or any other date from the date strip.
//   const [selectedDate, setSelectedDate] = useState(
//     toISODate(dates[Math.min(1, dates.length - 1)]),
//   );
//   const [slots, setSlots] = useState<DarshanSlot[]>([]);
//   const [selectedSlot, setSelectedSlot] = useState<DarshanSlot | null>(null);
//   const [devotees, setDevotees] = useState(1);
//   const [name, setName] = useState(String(user?.name || ''));
//   const [phone, setPhone] = useState(String(user?.mobile_number || ''));
//   const [email, setEmail] = useState(String(user?.email || ''));
//   const [loading, setLoading] = useState(false);

//   const loadSlots = useCallback(async () => {
//     setLoading(true);
//     setSelectedSlot(null);
//     try {
//       const response = await api.get('/darshan/slots', {
//         params: { date: selectedDate },
//       });
//       const responseData = response?.data;

//       // Support common API response formats:
//       // { slots: [] }, { data: { slots: [] } }, { data: [] }, or a direct [].
//       const rows: DarshanSlot[] = Array.isArray(responseData)
//         ? responseData
//         : Array.isArray(responseData?.slots)
//         ? responseData.slots
//         : Array.isArray(responseData?.data?.slots)
//         ? responseData.data.slots
//         : Array.isArray(responseData?.data)
//         ? responseData.data
//         : Array.isArray(responseData?.rows)
//         ? responseData.rows
//         : Array.isArray(responseData?.results)
//         ? responseData.results
//         : [];

//       console.log('[Darshan] selected date:', selectedDate);
//       console.log('[Darshan] API response:', responseData);
//       console.log('[Darshan] slots received:', rows.length);

//       setSlots(rows);
//     } catch (error: any) {
//       setSlots([]);
//       Alert.alert(
//         t.failed,
//         error?.response?.data?.message || error?.message || t.failed,
//       );
//     } finally {
//       setLoading(false);
//     }
//   }, [selectedDate, t.failed]);

//   useEffect(() => {
//     loadSlots();
//   }, [loadSlots]);

//   useFocusEffect(
//     useCallback(() => {
//       if (user) {
//         setName(String(user.name || ''));
//         setPhone(String(user.mobile_number || ''));
//         setEmail(String(user.email || ''));
//       }
//     }, [user]),
//   );

//   const selectedAmount = selectedSlot
//     ? Number(selectedSlot.price || 0) * devotees
//     : 0;

//   const continueToPayment = () => {
//     if (!selectedDate) return Alert.alert(t.chooseDate);
//     if (!selectedSlot) return Alert.alert(t.chooseSlot);
//     if (!name.trim()) return Alert.alert(t.enterName);
//     if (!/^[6-9]\d{9}$/.test(phone.trim())) {
//       return Alert.alert(t.enterPhone);
//     }

//     const bookingId = `DRS${Date.now()}`;
//     const selectedPooja = {
//       id: selectedSlot.id,
//       name: 'Darshan',
//       pooja_name: 'Darshan',
//       price: Number(selectedSlot.price || 0),
//       slot_price: Number(selectedSlot.price || 0),
//       slot_id: selectedSlot.id,
//       start_time: selectedSlot.start_time,
//       end_time: selectedSlot.end_time,
//       devotees,
//     };

//     const form = {
//       name: name.trim(),
//       phone: phone.trim(),
//       email: email.trim(),
//       devotees,
//       slot_id: selectedSlot.id,
//     };

//     navigation.navigate('Payment', {
//       selectedPooja,
//       selectedPackage: null,
//       selectedDate,
//       form,
//       devoteeDetails: [],
//       addedItems: [],
//       bookingId,
//       bookingType: 'darshan',
//       darshanSlot: selectedSlot,
//     });
//   };

//   const locale =
//     language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="dark-content" />
//       <AppHeader
//         isLoggedIn={!!user}
//         showBackButton
//         onBackPress={() => navigation.getParent()?.navigate('Home')}
//         onMenuPress={() => navigation.getParent()?.navigate('Home')}
//         onLoginPress={() => navigation.navigate('AuthLogin')}
//         onProfilePress={() => navigation.getParent()?.navigate('Profile')}
//         onBrandPress={() => navigation.getParent()?.navigate('Home')}
//       />

//       <ScrollView
//         contentContainerStyle={[
//           styles.content,
//           { paddingBottom: Math.max(insets.bottom, 20) + 24 },
//         ]}
//         showsVerticalScrollIndicator={false}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.hero}>
//           <View style={styles.omCircle}>
//             <Text style={styles.om}>ॐ</Text>
//           </View>
//           <Text style={styles.title}>{t.title}</Text>
//           <Text style={styles.subtitle}>{t.subtitle}</Text>
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>{t.date}</Text>
//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.dateList}
//           >
//             {dates.map(date => {
//               const value = toISODate(date);
//               const active = selectedDate === value;
//               return (
//                 <TouchableOpacity
//                   key={value}
//                   style={[styles.dateCard, active && styles.dateCardActive]}
//                   onPress={() => setSelectedDate(value)}
//                   activeOpacity={0.8}
//                 >
//                   <Text style={[styles.dateDay, active && styles.activeText]}>
//                     {date.toLocaleDateString(locale, { weekday: 'short' })}
//                   </Text>
//                   <Text
//                     style={[styles.dateNumber, active && styles.activeText]}
//                   >
//                     {date.getDate()}
//                   </Text>
//                   <Text style={[styles.dateMonth, active && styles.activeText]}>
//                     {date.toLocaleDateString(locale, { month: 'short' })}
//                   </Text>
//                 </TouchableOpacity>
//               );
//             })}
//           </ScrollView>
//         </View>

//         <View style={styles.card}>
//           <View style={styles.sectionHeader}>
//             <Text style={styles.sectionTitle}>{t.slots}</Text>
//             <TouchableOpacity onPress={loadSlots}>
//               <Text style={styles.refresh}>Refresh</Text>
//             </TouchableOpacity>
//           </View>

//           {loading ? (
//             <View style={styles.loadingBox}>
//               <ActivityIndicator color="#8B1A1A" size="large" />
//               <Text style={styles.helper}>{t.loading}</Text>
//             </View>
//           ) : slots.length === 0 ? (
//             <Text style={styles.emptyText}>{t.empty}</Text>
//           ) : (
//             <View style={styles.slotGrid}>
//               {slots.map(slot => {
//                 const active = selectedSlot?.id === slot.id;
//                 const available = Number(slot.available_seats || 0);
//                 const disabled = available <= 0;
//                 return (
//                   <TouchableOpacity
//                     key={slot.id}
//                     disabled={disabled}
//                     onPress={() => {
//                       setSelectedSlot(slot);
//                       setDevotees(current =>
//                         Math.min(current, Math.max(available, 1)),
//                       );
//                     }}
//                     style={[
//                       styles.slotCard,
//                       active && styles.slotCardActive,
//                       disabled && styles.slotCardDisabled,
//                     ]}
//                     activeOpacity={0.8}
//                   >
//                     <Text
//                       style={[styles.slotTime, active && styles.slotActiveText]}
//                     >
//                       {formatTime(slot.start_time)} –{' '}
//                       {formatTime(slot.end_time)}
//                     </Text>
//                     <Text
//                       style={[
//                         styles.slotPrice,
//                         active && styles.slotActivePrice,
//                       ]}
//                     >
//                       ₹{Number(slot.price).toLocaleString('en-IN')}{' '}
//                       <Text style={styles.perPerson}>{t.perPerson}</Text>
//                     </Text>
//                     <Text style={[styles.seats, disabled && styles.soldOut]}>
//                       {disabled ? 'Full' : `${available} ${t.seats}`}
//                     </Text>
//                     {active ? (
//                       <Text style={styles.selectedLabel}>✓ Selected</Text>
//                     ) : null}
//                   </TouchableOpacity>
//                 );
//               })}
//             </View>
//           )}
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>{t.devotees}</Text>
//           <View style={styles.counterRow}>
//             <Text style={styles.counterHint}>Select total visitors</Text>
//             <View style={styles.counter}>
//               <TouchableOpacity
//                 style={styles.counterButton}
//                 onPress={() => setDevotees(value => Math.max(1, value - 1))}
//               >
//                 <Text style={styles.counterButtonText}>−</Text>
//               </TouchableOpacity>
//               <Text style={styles.counterValue}>{devotees}</Text>
//               <TouchableOpacity
//                 style={styles.counterButton}
//                 disabled={
//                   !selectedSlot ||
//                   devotees >= Number(selectedSlot.available_seats)
//                 }
//                 onPress={() => setDevotees(value => value + 1)}
//               >
//                 <Text style={styles.counterButtonText}>+</Text>
//               </TouchableOpacity>
//             </View>
//           </View>
//           {selectedSlot ? (
//             <Text style={styles.helper}>
//               ₹{Number(selectedSlot.price).toLocaleString('en-IN')} × {devotees}{' '}
//               = ₹{selectedAmount.toLocaleString('en-IN')}
//             </Text>
//           ) : null}
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>{t.details}</Text>
//           <TextInput
//             value={name}
//             onChangeText={setName}
//             placeholder={t.name}
//             placeholderTextColor="#A58D82"
//             style={styles.input}
//           />
//           <TextInput
//             value={phone}
//             onChangeText={setPhone}
//             placeholder={t.phone}
//             placeholderTextColor="#A58D82"
//             style={styles.input}
//             keyboardType="phone-pad"
//             maxLength={10}
//           />
//           <TextInput
//             value={email}
//             onChangeText={setEmail}
//             placeholder={t.email}
//             placeholderTextColor="#A58D82"
//             style={styles.input}
//             keyboardType="email-address"
//             autoCapitalize="none"
//           />
//           <Text style={styles.guestNote}>{t.login}</Text>
//         </View>

//         <View style={styles.totalCard}>
//           <View>
//             <Text style={styles.totalLabel}>{t.total}</Text>
//             <Text style={styles.totalHint}>
//               {selectedSlot ? `${devotees} devotee(s)` : 'Select a time slot'}
//             </Text>
//           </View>
//           <Text style={styles.totalAmount}>
//             ₹{selectedAmount.toLocaleString('en-IN')}
//           </Text>
//         </View>

//         <TouchableOpacity
//           style={[
//             styles.primaryButton,
//             (!selectedSlot || loading) && styles.buttonDisabled,
//           ]}
//           disabled={!selectedSlot || loading}
//           onPress={continueToPayment}
//           activeOpacity={0.85}
//         >
//           <Text style={styles.primaryButtonText}>{t.continue}</Text>
//         </TouchableOpacity>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: '#FFF9F5' },
//   content: { padding: 18, gap: 16 },
//   hero: { alignItems: 'center', paddingVertical: 10, gap: 7 },
//   omCircle: {
//     width: 58,
//     height: 58,
//     borderRadius: 29,
//     backgroundColor: '#F5E0CC',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   om: { color: '#8B1A1A', fontSize: 32, fontWeight: '900' },
//   title: {
//     color: '#3D0C02',
//     fontSize: 27,
//     fontWeight: '900',
//     textAlign: 'center',
//   },
//   subtitle: {
//     color: '#80675B',
//     fontSize: 14,
//     textAlign: 'center',
//     lineHeight: 21,
//   },
//   card: {
//     backgroundColor: '#FFFBF7',
//     borderRadius: 18,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: 'rgba(61,12,2,0.12)',
//     gap: 14,
//   },
//   sectionTitle: { color: '#3D0C02', fontSize: 17, fontWeight: '900' },
//   dateList: { gap: 9, paddingVertical: 2 },
//   dateCard: {
//     width: 66,
//     paddingVertical: 11,
//     borderRadius: 13,
//     backgroundColor: '#FFF3E8',
//     borderWidth: 1,
//     borderColor: '#E8D8CE',
//     alignItems: 'center',
//     gap: 3,
//   },
//   dateCardActive: { backgroundColor: '#8B1A1A', borderColor: '#8B1A1A' },
//   dateDay: { color: '#80675B', fontSize: 11, fontWeight: '700' },
//   dateNumber: { color: '#3D0C02', fontSize: 21, fontWeight: '900' },
//   dateMonth: { color: '#80675B', fontSize: 11, fontWeight: '700' },
//   activeText: { color: '#FFFFFF' },
//   sectionHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   refresh: { color: '#8B1A1A', fontWeight: '800', fontSize: 13 },
//   loadingBox: {
//     minHeight: 110,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 10,
//   },
//   helper: { color: '#80675B', fontSize: 13, lineHeight: 19 },
//   emptyText: {
//     color: '#80675B',
//     fontSize: 14,
//     lineHeight: 21,
//     paddingVertical: 12,
//   },
//   slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
//   slotCard: {
//     width: '48%',
//     flexGrow: 1,
//     borderWidth: 1,
//     borderColor: '#E8D8CE',
//     borderRadius: 13,
//     padding: 12,
//     backgroundColor: '#FFFFFF',
//     gap: 6,
//   },
//   // Selected slot uses a soft grey background so all text remains readable.
//   slotCardActive: {
//     borderColor: '#8B1A1A',
//     backgroundColor: '#E7E7E7',
//     borderWidth: 1.7,
//   },
//   slotCardDisabled: { opacity: 0.45 },
//   slotTime: { color: '#3D0C02', fontSize: 13, fontWeight: '900' },
//   slotActiveText: { color: '#3D0C02' },
//   slotPrice: { color: '#8B1A1A', fontSize: 17, fontWeight: '900' },
//   slotActivePrice: { color: '#8B1A1A' },
//   perPerson: { color: '#80675B', fontSize: 10, fontWeight: '600' },
//   seats: { color: '#80675B', fontSize: 11, fontWeight: '700' },
//   soldOut: { color: '#B42318' },
//   selectedLabel: { color: '#8B1A1A', fontSize: 11, fontWeight: '900' },
//   counterRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     gap: 10,
//   },
//   counterHint: { color: '#80675B', fontSize: 13, flex: 1 },
//   counter: { flexDirection: 'row', alignItems: 'center', gap: 14 },
//   counterButton: {
//     width: 34,
//     height: 34,
//     borderRadius: 10,
//     backgroundColor: '#F5E0CC',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   counterButtonText: {
//     color: '#8B1A1A',
//     fontSize: 22,
//     fontWeight: '900',
//     lineHeight: 25,
//   },
//   counterValue: {
//     color: '#3D0C02',
//     fontSize: 18,
//     fontWeight: '900',
//     minWidth: 20,
//     textAlign: 'center',
//   },
//   input: {
//     minHeight: 50,
//     borderWidth: 1,
//     borderColor: '#E8D8CE',
//     borderRadius: 12,
//     paddingHorizontal: 13,
//     color: '#3D0C02',
//     backgroundColor: '#FFFFFF',
//     fontSize: 14,
//   },
//   guestNote: { color: '#80675B', fontSize: 12, lineHeight: 18 },
//   totalCard: {
//     backgroundColor: '#F5E0CC',
//     borderRadius: 16,
//     padding: 16,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   totalLabel: { color: '#3D0C02', fontSize: 15, fontWeight: '900' },
//   totalHint: { color: '#80675B', fontSize: 12, marginTop: 3 },
//   totalAmount: { color: '#8B1A1A', fontSize: 24, fontWeight: '900' },
//   primaryButton: {
//     minHeight: 55,
//     borderRadius: 14,
//     backgroundColor: '#8B1A1A',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   buttonDisabled: { opacity: 0.45 },
//   primaryButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '900' },
// });

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import AppHeader from '../../components/common/AppHeader';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import type { Language } from '../../types/auth.types';

type DarshanSlot = {
  id: number;
  slot_date: string;
  start_time: string;
  end_time: string;
  price: number | string;
  capacity: number;
  available_seats: number;
};

type Props = { language: Language };

const COPY = {
  en: {
    date: 'Select date',
    slots: 'Available time slots',
    devotees: 'Number of devotees',
    details: 'Booking details',
    name: 'Full name',
    phone: 'Mobile number',
    email: 'Email (optional)',
    total: 'Total amount',
    continue: 'Continue to payment',
    loading: 'Loading slots...',
    empty: 'No slots available for this date. Please choose another date.',
    chooseDate: 'Please select a date.',
    chooseSlot: 'Please select an available time slot.',
    enterName: 'Please enter your name.',
    enterPhone: 'Please enter a valid 10-digit mobile number.',
    failed: 'Unable to load Darshan slots.',
    seats: 'seats left',
    perPerson: 'per person',
    noCharge: 'Free',
    login:
      'You can browse slots as a guest. Login will be required at payment.',
  },
  hi: {
    date: 'तारीख चुनें',
    slots: 'उपलब्ध समय स्लॉट',
    devotees: 'भक्तों की संख्या',
    details: 'बुकिंग विवरण',
    name: 'पूरा नाम',
    phone: 'मोबाइल नंबर',
    email: 'ईमेल (वैकल्पिक)',
    total: 'कुल राशि',
    continue: 'पेमेंट के लिए आगे बढ़ें',
    loading: 'स्लॉट लोड हो रहे हैं...',
    empty: 'इस तारीख के लिए स्लॉट उपलब्ध नहीं हैं। दूसरी तारीख चुनें।',
    chooseDate: 'कृपया तारीख चुनें।',
    chooseSlot: 'कृपया उपलब्ध स्लॉट चुनें।',
    enterName: 'कृपया अपना नाम दर्ज करें।',
    enterPhone: 'कृपया 10 अंकों का मोबाइल नंबर दर्ज करें।',
    failed: 'दर्शन स्लॉट लोड नहीं हो सके।',
    seats: 'सीट बाकी',
    perPerson: 'प्रति व्यक्ति',
    noCharge: 'निःशुल्क',
    login:
      'आप गेस्ट के रूप में स्लॉट देख सकते हैं। पेमेंट के समय लॉगिन जरूरी होगा।',
  },
  mr: {
    date: 'तारीख निवडा',
    slots: 'उपलब्ध वेळ स्लॉट',
    devotees: 'भक्तांची संख्या',
    details: 'बुकिंग तपशील',
    name: 'पूर्ण नाव',
    phone: 'मोबाईल नंबर',
    email: 'ईमेल (पर्यायी)',
    total: 'एकूण रक्कम',
    continue: 'पेमेंटसाठी पुढे जा',
    loading: 'स्लॉट लोड होत आहेत...',
    empty: 'या तारखेसाठी स्लॉट उपलब्ध नाहीत. दुसरी तारीख निवडा.',
    chooseDate: 'कृपया तारीख निवडा.',
    chooseSlot: 'कृपया उपलब्ध स्लॉट निवडा.',
    enterName: 'कृपया तुमचे नाव टाका.',
    enterPhone: 'कृपया 10 अंकी मोबाईल नंबर टाका.',
    failed: 'दर्शन स्लॉट लोड करता आले नाहीत.',
    seats: 'जागा शिल्लक',
    perPerson: 'प्रति व्यक्ती',
    noCharge: 'मोफत',
    login:
      'तुम्ही गेस्ट म्हणून स्लॉट पाहू शकता. पेमेंटच्या वेळी लॉगिन आवश्यक असेल.',
  },
} as const;

const pad = (value: number) => String(value).padStart(2, '0');
const toISODate = (date: Date) =>
  `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;

const formatTime = (value: string) => {
  const [hourText, minuteText] = String(value).split(':');
  const hour = Number(hourText);
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minuteText || '00'} ${suffix}`;
};

export default function DarshanScreen({ language }: Props) {
  const navigation = useNavigation<any>();
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const t = COPY[language] ?? COPY.en;

  const dates = useMemo(
    () =>
      Array.from({ length: 10 }, (_, index) => {
        const date = new Date();
        date.setDate(date.getDate() + index);
        return date;
      }),
    [],
  );

  // Start from tomorrow so upcoming slots are visible immediately.
  // Users can still select today or any other date from the date strip.
  const [selectedDate, setSelectedDate] = useState(
    toISODate(dates[Math.min(1, dates.length - 1)]),
  );
  const [slots, setSlots] = useState<DarshanSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<DarshanSlot | null>(null);
  const [devotees, setDevotees] = useState(1);
  const [name, setName] = useState(String(user?.name || ''));
  const [phone, setPhone] = useState(String(user?.mobile_number || ''));
  const [email, setEmail] = useState(String(user?.email || ''));
  const [loading, setLoading] = useState(false);

  const loadSlots = useCallback(async () => {
    setLoading(true);
    setSelectedSlot(null);
    try {
      const response = await api.get('/darshan/slots', {
        params: { date: selectedDate },
      });
      const responseData = response?.data;

      // Support common API response formats:
      // { slots: [] }, { data: { slots: [] } }, { data: [] }, or a direct [].
      const rows: DarshanSlot[] = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.slots)
        ? responseData.slots
        : Array.isArray(responseData?.data?.slots)
        ? responseData.data.slots
        : Array.isArray(responseData?.data)
        ? responseData.data
        : Array.isArray(responseData?.rows)
        ? responseData.rows
        : Array.isArray(responseData?.results)
        ? responseData.results
        : [];

      console.log('[Darshan] selected date:', selectedDate);
      console.log('[Darshan] API response:', responseData);
      console.log('[Darshan] slots received:', rows.length);

      setSlots(rows);
    } catch (error: any) {
      setSlots([]);
      Alert.alert(
        t.failed,
        error?.response?.data?.message || error?.message || t.failed,
      );
    } finally {
      setLoading(false);
    }
  }, [selectedDate, t.failed]);

  useEffect(() => {
    loadSlots();
  }, [loadSlots]);

  useFocusEffect(
    useCallback(() => {
      if (user) {
        setName(String(user.name || ''));
        setPhone(String(user.mobile_number || ''));
        setEmail(String(user.email || ''));
      }
    }, [user]),
  );

  const selectedAmount = selectedSlot
    ? Number(selectedSlot.price || 0) * devotees
    : 0;

  const continueToPayment = () => {
    if (!selectedDate) return Alert.alert(t.chooseDate);
    if (!selectedSlot) return Alert.alert(t.chooseSlot);
    if (!name.trim()) return Alert.alert(t.enterName);
    if (!/^[6-9]\d{9}$/.test(phone.trim())) {
      return Alert.alert(t.enterPhone);
    }

    const bookingId = `DRS${Date.now()}`;
    const selectedPooja = {
      id: selectedSlot.id,
      name: 'Darshan',
      pooja_name: 'Darshan',
      price: Number(selectedSlot.price || 0),
      slot_price: Number(selectedSlot.price || 0),
      slot_id: selectedSlot.id,
      start_time: selectedSlot.start_time,
      end_time: selectedSlot.end_time,
      devotees,
    };

    const form = {
      name: name.trim(),
      phone: phone.trim(),
      email: email.trim(),
      devotees,
      slot_id: selectedSlot.id,
    };

    navigation.navigate('Payment', {
      selectedPooja,
      selectedPackage: null,
      selectedDate,
      form,
      devoteeDetails: [],
      addedItems: [],
      bookingId,
      bookingType: 'darshan',
      darshanSlot: selectedSlot,
    });
  };

  const locale =
    language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />
      <AppHeader
        isLoggedIn={!!user}
        showBackButton
        onBackPress={() => navigation.getParent()?.navigate('Home')}
        onMenuPress={() => navigation.getParent()?.navigate('Home')}
        onLoginPress={() => navigation.navigate('AuthLogin')}
        onProfilePress={() => navigation.getParent()?.navigate('Profile')}
        onBrandPress={() => navigation.getParent()?.navigate('Home')}
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 20) + 24 },
        ]}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.card}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>{t.slots}</Text>
            <TouchableOpacity onPress={loadSlots}>
              <Text style={styles.refresh}>Refresh</Text>
            </TouchableOpacity>
          </View>

          {loading ? (
            <View style={styles.loadingBox}>
              <ActivityIndicator color="#8B1A1A" size="large" />
              <Text style={styles.helper}>{t.loading}</Text>
            </View>
          ) : slots.length === 0 ? (
            <Text style={styles.emptyText}>{t.empty}</Text>
          ) : (
            <View style={styles.slotGrid}>
              {slots.map(slot => {
                const active = selectedSlot?.id === slot.id;
                const available = Number(slot.available_seats || 0);
                const disabled = available <= 0;
                return (
                  <TouchableOpacity
                    key={slot.id}
                    disabled={disabled}
                    onPress={() => {
                      setSelectedSlot(slot);
                      setDevotees(current =>
                        Math.min(current, Math.max(available, 1)),
                      );
                    }}
                    style={[
                      styles.slotCard,
                      active && styles.slotCardActive,
                      disabled && styles.slotCardDisabled,
                    ]}
                    activeOpacity={0.8}
                  >
                    <Text
                      style={[styles.slotTime, active && styles.slotActiveText]}
                    >
                      {formatTime(slot.start_time)} –{' '}
                      {formatTime(slot.end_time)}
                    </Text>
                    <Text
                      style={[
                        styles.slotPrice,
                        active && styles.slotActivePrice,
                      ]}
                    >
                      ₹{Number(slot.price).toLocaleString('en-IN')}{' '}
                      <Text style={styles.perPerson}>{t.perPerson}</Text>
                    </Text>
                    <Text style={[styles.seats, disabled && styles.soldOut]}>
                      {disabled ? 'Full' : `${available} ${t.seats}`}
                    </Text>
                    {active ? (
                      <Text style={styles.selectedLabel}>✓ Selected</Text>
                    ) : null}
                  </TouchableOpacity>
                );
              })}
            </View>
          )}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.date}</Text>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.dateList}
          >
            {dates.map(date => {
              const value = toISODate(date);
              const active = selectedDate === value;
              return (
                <TouchableOpacity
                  key={value}
                  style={[styles.dateCard, active && styles.dateCardActive]}
                  onPress={() => setSelectedDate(value)}
                  activeOpacity={0.8}
                >
                  <Text style={[styles.dateDay, active && styles.activeText]}>
                    {date.toLocaleDateString(locale, { weekday: 'short' })}
                  </Text>
                  <Text
                    style={[styles.dateNumber, active && styles.activeText]}
                  >
                    {date.getDate()}
                  </Text>
                  <Text style={[styles.dateMonth, active && styles.activeText]}>
                    {date.toLocaleDateString(locale, { month: 'short' })}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </ScrollView>
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.devotees}</Text>
          <View style={styles.counterRow}>
            <Text style={styles.counterHint}>Select total visitors</Text>
            <View style={styles.counter}>
              <TouchableOpacity
                style={styles.counterButton}
                onPress={() => setDevotees(value => Math.max(1, value - 1))}
              >
                <Text style={styles.counterButtonText}>−</Text>
              </TouchableOpacity>
              <Text style={styles.counterValue}>{devotees}</Text>
              <TouchableOpacity
                style={styles.counterButton}
                disabled={
                  !selectedSlot ||
                  devotees >= Number(selectedSlot.available_seats)
                }
                onPress={() => setDevotees(value => value + 1)}
              >
                <Text style={styles.counterButtonText}>+</Text>
              </TouchableOpacity>
            </View>
          </View>
          {selectedSlot ? (
            <Text style={styles.helper}>
              ₹{Number(selectedSlot.price).toLocaleString('en-IN')} × {devotees}{' '}
              = ₹{selectedAmount.toLocaleString('en-IN')}
            </Text>
          ) : null}
        </View>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.details}</Text>
          <TextInput
            value={name}
            onChangeText={setName}
            placeholder={t.name}
            placeholderTextColor="#A58D82"
            style={styles.input}
          />
          <TextInput
            value={phone}
            onChangeText={setPhone}
            placeholder={t.phone}
            placeholderTextColor="#A58D82"
            style={styles.input}
            keyboardType="phone-pad"
            maxLength={10}
          />
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder={t.email}
            placeholderTextColor="#A58D82"
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <Text style={styles.guestNote}>{t.login}</Text>
        </View>

        <View style={styles.totalCard}>
          <View>
            <Text style={styles.totalLabel}>{t.total}</Text>
            <Text style={styles.totalHint}>
              {selectedSlot ? `${devotees} devotee(s)` : 'Select a time slot'}
            </Text>
          </View>
          <Text style={styles.totalAmount}>
            ₹{selectedAmount.toLocaleString('en-IN')}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.primaryButton,
            (!selectedSlot || loading) && styles.buttonDisabled,
          ]}
          disabled={!selectedSlot || loading}
          onPress={continueToPayment}
          activeOpacity={0.85}
        >
          <Text style={styles.primaryButtonText}>{t.continue}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F5' },
  content: { padding: 18, gap: 16 },
  card: {
    backgroundColor: '#FFFBF7',
    borderRadius: 18,
    padding: 16,
    borderWidth: 1,
    borderColor: 'rgba(61,12,2,0.12)',
    gap: 14,
  },
  sectionTitle: { color: '#3D0C02', fontSize: 17, fontWeight: '900' },
  dateList: { gap: 7, paddingVertical: 1 },
  dateCard: {
    width: 54,
    paddingVertical: 7,
    borderRadius: 11,
    backgroundColor: '#FFF3E8',
    borderWidth: 1,
    borderColor: '#E8D8CE',
    alignItems: 'center',
    gap: 2,
  },
  dateCardActive: { backgroundColor: '#8B1A1A', borderColor: '#8B1A1A' },
  dateDay: { color: '#80675B', fontSize: 9, fontWeight: '700' },
  dateNumber: { color: '#3D0C02', fontSize: 17, fontWeight: '900' },
  dateMonth: { color: '#80675B', fontSize: 9, fontWeight: '700' },
  activeText: { color: '#FFFFFF' },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  refresh: { color: '#8B1A1A', fontWeight: '800', fontSize: 13 },
  loadingBox: {
    minHeight: 110,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  helper: { color: '#80675B', fontSize: 13, lineHeight: 19 },
  emptyText: {
    color: '#80675B',
    fontSize: 14,
    lineHeight: 21,
    paddingVertical: 12,
  },
  slotGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  slotCard: {
    width: '48%',
    flexGrow: 1,
    minHeight: 126,
    borderWidth: 1.2,
    borderColor: '#E8D8CE',
    borderRadius: 15,
    padding: 15,
    backgroundColor: '#FFFFFF',
    gap: 8,
  },
  // Clearly highlight the selected time slot.
  slotCardActive: {
    borderColor: '#8B1A1A',
    backgroundColor: '#FCE8E8',
    borderWidth: 2,
    elevation: 3,
    shadowColor: '#8B1A1A',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.14,
    shadowRadius: 5,
  },
  slotCardDisabled: { opacity: 0.45 },
  slotTime: {
    color: '#3D0C02',
    fontSize: 15,
    lineHeight: 21,
    fontWeight: '900',
  },
  slotActiveText: { color: '#3D0C02' },
  slotPrice: { color: '#8B1A1A', fontSize: 19, fontWeight: '900' },
  slotActivePrice: { color: '#8B1A1A' },
  perPerson: { color: '#80675B', fontSize: 10, fontWeight: '600' },
  seats: { color: '#80675B', fontSize: 12, fontWeight: '700' },
  soldOut: { color: '#B42318' },
  selectedLabel: {
    color: '#FFFFFF',
    backgroundColor: '#8B1A1A',
    overflow: 'hidden',
    alignSelf: 'flex-start',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    fontSize: 10,
    fontWeight: '900',
  },
  counterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  counterHint: { color: '#80675B', fontSize: 13, flex: 1 },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 14 },
  counterButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: '#F5E0CC',
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterButtonText: {
    color: '#8B1A1A',
    fontSize: 22,
    fontWeight: '900',
    lineHeight: 25,
  },
  counterValue: {
    color: '#3D0C02',
    fontSize: 18,
    fontWeight: '900',
    minWidth: 20,
    textAlign: 'center',
  },
  input: {
    minHeight: 50,
    borderWidth: 1,
    borderColor: '#E8D8CE',
    borderRadius: 12,
    paddingHorizontal: 13,
    color: '#3D0C02',
    backgroundColor: '#FFFFFF',
    fontSize: 14,
  },
  guestNote: { color: '#80675B', fontSize: 12, lineHeight: 18 },
  totalCard: {
    backgroundColor: '#F5E0CC',
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  totalLabel: { color: '#3D0C02', fontSize: 15, fontWeight: '900' },
  totalHint: { color: '#80675B', fontSize: 12, marginTop: 3 },
  totalAmount: { color: '#8B1A1A', fontSize: 24, fontWeight: '900' },
  primaryButton: {
    minHeight: 55,
    borderRadius: 14,
    backgroundColor: '#8B1A1A',
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonDisabled: { opacity: 0.45 },
  primaryButtonText: { color: '#FFFFFF', fontSize: 15, fontWeight: '900' },
});
