// import React, { useMemo, useState } from 'react';
// import {
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Switch,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';
// import type { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { ChevronLeft, ChevronRight, UserRound, Users } from 'lucide-react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { useAuth } from '../../context/AuthContext';
// import type { Language } from '../../types/auth.types';
// import type { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'DevoteeDetails'>;

// type Devotee = {
//   name: string;
//   rashi: string;
//   gotra: string;
// };

// const C = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   dark: '#3D0C02',
//   cream: '#FFF9F5',
//   white: '#FFFFFF',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.14)',
//   pale: '#F5E0CC',
// };

// const copy = {
//   en: {
//     title: 'Devotee Details',
//     subtitle: 'Enter the details for your pooja booking.',
//     contact: 'Contact Details',
//     fullName: 'Full name *',
//     phone: 'Mobile number *',
//     email: 'Email address',
//     gotra: 'Gotra',
//     devotees: 'Number of devotees',
//     devoteesInfo: 'Devotee Information',
//     devoteeName: 'Devotee name',
//     rashi: 'Rashi',
//     notes: 'Special instructions / notes',
//     whatsapp: 'WhatsApp Updates',
//     whatsappInfo: 'Send booking updates on WhatsApp',
//     alternate: 'Use a different WhatsApp number',
//     alternatePhone: 'Alternate WhatsApp number',
//     continue: 'Continue to Payment',
//     required: 'Please enter your name and a valid 10-digit mobile number.',
//     devoteeRequired: 'Please enter the name of every devotee.',
//     back: 'Back',
//   },
//   hi: {
//     title: 'भक्तों का विवरण',
//     subtitle: 'पूजा बुकिंग के लिए अपनी जानकारी भरें।',
//     contact: 'संपर्क विवरण',
//     fullName: 'पूरा नाम *',
//     phone: 'मोबाइल नंबर *',
//     email: 'ईमेल पता',
//     gotra: 'गोत्र',
//     devotees: 'भक्तों की संख्या',
//     devoteesInfo: 'भक्तों की जानकारी',
//     devoteeName: 'भक्त का नाम',
//     rashi: 'राशि',
//     notes: 'विशेष निर्देश / नोट्स',
//     whatsapp: 'व्हाट्सऐप अपडेट',
//     whatsappInfo: 'व्हाट्सऐप पर बुकिंग अपडेट भेजें',
//     alternate: 'दूसरा व्हाट्सऐप नंबर इस्तेमाल करें',
//     alternatePhone: 'वैकल्पिक व्हाट्सऐप नंबर',
//     continue: 'पेमेंट पर जाएं',
//     required: 'कृपया नाम और सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     devoteeRequired: 'कृपया हर भक्त का नाम दर्ज करें।',
//     back: 'वापस',
//   },
//   mr: {
//     title: 'भक्तांची माहिती',
//     subtitle: 'पूजा बुकिंगसाठी तुमची माहिती भरा.',
//     contact: 'संपर्क माहिती',
//     fullName: 'पूर्ण नाव *',
//     phone: 'मोबाईल नंबर *',
//     email: 'ईमेल पत्ता',
//     gotra: 'गोत्र',
//     devotees: 'भक्तांची संख्या',
//     devoteesInfo: 'भक्तांची माहिती',
//     devoteeName: 'भक्ताचे नाव',
//     rashi: 'रास',
//     notes: 'विशेष सूचना / नोंदी',
//     whatsapp: 'व्हॉट्सअॅप अपडेट',
//     whatsappInfo: 'व्हॉट्सअॅपवर बुकिंग अपडेट पाठवा',
//     alternate: 'वेगळा व्हॉट्सअॅप नंबर वापरा',
//     alternatePhone: 'पर्यायी व्हॉट्सअॅप नंबर',
//     continue: 'पेमेंटकडे जा',
//     required: 'कृपया नाव आणि योग्य 10 अंकी मोबाईल नंबर भरा.',
//     devoteeRequired: 'कृपया प्रत्येक भक्ताचे नाव भरा.',
//     back: 'मागे',
//   },
// };

// const RASHI_OPTIONS = [
//   'Mesh', 'Vrushabh', 'Mithun', 'Karka', 'Simha', 'Kanya',
//   'Tula', 'Vrushchik', 'Dhanu', 'Makar', 'Kumbh', 'Meen',
// ];

// function createBookingId() {
//   return `BK_${Date.now()}`;
// }

// export default function DevoteeDetailsScreen({
//   language,
//   route,
//   navigation,
// }: Props) {
//   const insets = useSafeAreaInsets();
//   const t = copy[language];
//   const { user } = useAuth();

//   const { selectedPooja, selectedPackage, selectedDate } = route.params;

//   const [name, setName] = useState(user?.name ?? '');
//   const [phone, setPhone] = useState(user?.mobile_number ?? '');
//   const [email, setEmail] = useState(user?.email ?? '');
//   const [gotra, setGotra] = useState('');
//   const [devoteeCount, setDevoteeCount] = useState('1');
//   const [notes, setNotes] = useState('');
//   const [whatsappUpdates, setWhatsappUpdates] = useState(true);
//   const [useAlternateWhatsapp, setUseAlternateWhatsapp] = useState(false);
//   const [alternateWhatsapp, setAlternateWhatsapp] = useState('');
//   const [devotees, setDevotees] = useState<Devotee[]>([
//     { name: user?.name ?? '', rashi: '', gotra: '' },
//   ]);

//   const count = useMemo(() => {
//     const parsed = Number.parseInt(devoteeCount, 10);
//     return Number.isFinite(parsed) ? Math.min(20, Math.max(1, parsed)) : 1;
//   }, [devoteeCount]);

//   const updateCount = (value: string) => {
//     const digits = value.replace(/\D/g, '').slice(0, 2);
//     setDevoteeCount(digits);

//     const nextCount = digits ? Math.min(20, Math.max(1, Number(digits))) : 1;
//     setDevotees(current => {
//       const next = current.slice(0, nextCount);
//       while (next.length < nextCount) {
//         next.push({ name: '', rashi: '', gotra: '' });
//       }
//       return next;
//     });
//   };

//   const updateDevotee = (index: number, key: keyof Devotee, value: string) => {
//     setDevotees(current =>
//       current.map((item, itemIndex) =>
//         itemIndex === index ? { ...item, [key]: value } : item,
//       ),
//     );
//   };

//   const handleContinue = () => {
//     const cleanPhone = phone.replace(/\D/g, '');
//     if (!name.trim() || cleanPhone.length !== 10) {
//       Alert.alert(t.title, t.required);
//       return;
//     }

//     if (devotees.slice(0, count).some(item => !item.name.trim())) {
//       Alert.alert(t.devoteesInfo, t.devoteeRequired);
//       return;
//     }

//     const alternateClean = alternateWhatsapp.replace(/\D/g, '');
//     if (useAlternateWhatsapp && alternateClean.length !== 10) {
//       Alert.alert(t.whatsapp, t.required);
//       return;
//     }

//     const normalizedDevotees = devotees.slice(0, count).map(item => ({
//       name: item.name.trim(),
//       rashi: item.rashi.trim(),
//       gotra: item.gotra.trim(),
//     }));

//     const form = {
//       name: name.trim(),
//       phone: cleanPhone,
//       email: email.trim(),
//       gotra: gotra.trim(),
//       devotees: count,
//       notes: notes.trim(),
//       whatsapp_updates: whatsappUpdates,
//       whatsapp_number: useAlternateWhatsapp ? alternateClean : cleanPhone,
//       alternate_whatsapp_number: useAlternateWhatsapp ? alternateClean : '',
//     };

//     navigation.navigate('Payment', {
//       selectedPooja,
//       selectedPackage,
//       selectedDate,
//       form,
//       devoteeDetails: normalizedDevotees,
//       addedItems: [],
//       bookingId: createBookingId(),
//     });
//   };

//   const renderInput = (
//     label: string,
//     value: string,
//     onChangeText: (value: string) => void,
//     options?: {
//       placeholder?: string;
//       keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'number-pad';
//       multiline?: boolean;
//       maxLength?: number;
//       autoCapitalize?: 'none' | 'sentences' | 'words';
//     },
//   ) => (
//     <View style={styles.field}>
//       <Text style={styles.label}>{label}</Text>
//       <TextInput
//         value={value}
//         onChangeText={onChangeText}
//         placeholder={options?.placeholder ?? label}
//         placeholderTextColor="#A18A7E"
//         keyboardType={options?.keyboardType ?? 'default'}
//         multiline={options?.multiline}
//         maxLength={options?.maxLength}
//         autoCapitalize={options?.autoCapitalize ?? 'words'}
//         style={[styles.input, options?.multiline && styles.multilineInput]}
//       />
//     </View>
//   );

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <View style={styles.header}>
//         <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
//           <ChevronLeft color={C.white} size={24} />
//         </Pressable>
//         <Text style={styles.headerTitle}>{t.title}</Text>
//         <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
//       </View>

//       <KeyboardAvoidingView
//         style={styles.flex}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       >
//         <ScrollView
//           contentContainerStyle={styles.content}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           <View style={styles.sectionCard}>
//             <View style={styles.sectionHeading}>
//               <UserRound color={C.orange} size={19} />
//               <Text style={styles.sectionTitle}>{t.contact}</Text>
//             </View>

//             {renderInput(t.fullName, name, setName, { maxLength: 100 })}
//             {renderInput(t.phone, phone, value => setPhone(value.replace(/\D/g, '').slice(0, 10)), {
//               keyboardType: 'phone-pad',
//               maxLength: 10,
//             })}
//             {renderInput(t.email, email, setEmail, {
//               keyboardType: 'email-address',
//               autoCapitalize: 'none',
//               maxLength: 150,
//             })}
//             {renderInput(t.gotra, gotra, setGotra, { maxLength: 80 })}
//             {renderInput(t.devotees, devoteeCount, updateCount, {
//               keyboardType: 'number-pad',
//               maxLength: 2,
//             })}
//             <Text style={styles.helperText}>1–20</Text>
//           </View>

//           <View style={styles.sectionCard}>
//             <View style={styles.sectionHeading}>
//               <Users color={C.orange} size={19} />
//               <Text style={styles.sectionTitle}>{t.devoteesInfo}</Text>
//             </View>

//             {devotees.slice(0, count).map((devotee, index) => (
//               <View key={`devotee-${index}`} style={styles.devoteeCard}>
//                 <Text style={styles.devoteeHeading}>
//                   {t.devoteeName} {index + 1}
//                 </Text>
//                 {renderInput(
//                   `${t.devoteeName} ${index + 1}`,
//                   devotee.name,
//                   value => updateDevotee(index, 'name', value),
//                   { maxLength: 100 },
//                 )}
//                 {renderInput(
//                   t.rashi,
//                   devotee.rashi,
//                   value => updateDevotee(index, 'rashi', value),
//                   { maxLength: 60 },
//                 )}
//                 {renderInput(
//                   t.gotra,
//                   devotee.gotra,
//                   value => updateDevotee(index, 'gotra', value),
//                   { maxLength: 80 },
//                 )}
//               </View>
//             ))}
//           </View>

//           <View style={styles.sectionCard}>
//             <Text style={styles.sectionTitle}>{t.whatsapp}</Text>
//             <View style={styles.switchRow}>
//               <Text style={styles.switchLabel}>{t.whatsappInfo}</Text>
//               <Switch
//                 value={whatsappUpdates}
//                 onValueChange={setWhatsappUpdates}
//                 trackColor={{ false: '#D8CBC4', true: '#E9B18E' }}
//                 thumbColor={whatsappUpdates ? C.orange : '#F4F3F4'}
//               />
//             </View>
//             <View style={styles.switchRow}>
//               <Text style={styles.switchLabel}>{t.alternate}</Text>
//               <Switch
//                 value={useAlternateWhatsapp}
//                 onValueChange={setUseAlternateWhatsapp}
//                 trackColor={{ false: '#D8CBC4', true: '#E9B18E' }}
//                 thumbColor={useAlternateWhatsapp ? C.orange : '#F4F3F4'}
//               />
//             </View>
//             {useAlternateWhatsapp
//               ? renderInput(
//                   t.alternatePhone,
//                   alternateWhatsapp,
//                   value => setAlternateWhatsapp(value.replace(/\D/g, '').slice(0, 10)),
//                   { keyboardType: 'phone-pad', maxLength: 10 },
//                 )
//               : null}
//           </View>

//           <View style={styles.sectionCard}>
//             {renderInput(t.notes, notes, setNotes, {
//               multiline: true,
//               maxLength: 1000,
//             })}
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>

//       <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) }]}>
//         <Pressable onPress={handleContinue} style={styles.continueButton}>
//           <Text style={styles.continueText}>{t.continue}</Text>
//           <ChevronRight color={C.white} size={20} />
//         </Pressable>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   flex: { flex: 1 },
//   screen: { flex: 1, backgroundColor: C.cream },
//   header: {
//     backgroundColor: C.primary,
//     paddingHorizontal: 20,
//     paddingTop: 12,
//     paddingBottom: 23,
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     justifyContent: 'center',
//     marginBottom: 9,
//   },
//   headerTitle: { color: C.white, fontSize: 24, fontWeight: '900' },
//   headerSubtitle: { color: '#F7DDD2', fontSize: 13, marginTop: 6 },
//   content: { padding: 16, paddingBottom: 25 },
//   sectionCard: {
//     backgroundColor: C.white,
//     borderRadius: 16,
//     padding: 16,
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: C.border,
//   },
//   sectionHeading: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//     marginBottom: 15,
//   },
//   sectionTitle: { color: C.dark, fontSize: 16, fontWeight: '900' },
//   field: { marginBottom: 13 },
//   label: { color: C.dark, fontSize: 12, fontWeight: '800', marginBottom: 7 },
//   input: {
//     minHeight: 47,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     color: C.dark,
//     backgroundColor: '#FFFCFA',
//     fontSize: 13,
//   },
//   multilineInput: { minHeight: 95, textAlignVertical: 'top' },
//   helperText: { color: C.muted, fontSize: 10, marginTop: -7 },
//   devoteeCard: {
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     paddingTop: 13,
//     marginTop: 4,
//   },
//   devoteeHeading: {
//     color: C.orange,
//     fontSize: 12,
//     fontWeight: '900',
//     marginBottom: 11,
//   },
//   switchRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     gap: 12,
//     paddingVertical: 9,
//   },
//   switchLabel: { color: C.muted, fontSize: 12, flex: 1, lineHeight: 18 },
//   footer: {
//     backgroundColor: C.white,
//     paddingHorizontal: 16,
//     paddingTop: 12,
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
//   continueText: { color: C.white, fontSize: 14, fontWeight: '900' },
// });

// import React, { useMemo, useState } from 'react';

// import {
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Switch,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';

// import type { NativeStackScreenProps } from '@react-navigation/native-stack';
// import {
//   ChevronLeft,
//   ChevronRight,
//   UserRound,
//   Users,
//   Gift,
// } from 'lucide-react-native';

// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { useAuth } from '../../context/AuthContext';
// import type { Language } from '../../types/auth.types';
// import type { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'DevoteeDetails'>;

// type Devotee = {
//   name: string;
//   rashi: string;
//   gotra: string;
// };

// type AddedItem = {
//   id: string;
//   name: string;
//   price: number;
//   quantity: number;
//   image?: string;
// };

// const C = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   dark: '#3D0C02',
//   cream: '#FFF9F5',
//   white: '#FFFFFF',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.14)',
//   pale: '#F5E0CC',
// };

// const copy = {
//   en: {
//     title: 'Devotee Details',
//     subtitle: 'Enter the details for your pooja booking.',
//     contact: 'Contact Details',
//     fullName: 'Full name *',
//     phone: 'Mobile number *',
//     email: 'Email address',
//     gotra: 'Gotra',
//     devotees: 'Number of devotees',
//     devoteesInfo: 'Devotee Information',
//     devoteeName: 'Devotee name',
//     rashi: 'Rashi',
//     notes: 'Special instructions / notes',
//     whatsapp: 'WhatsApp Updates',
//     whatsappInfo: 'Send booking updates on WhatsApp',
//     alternate: 'Use a different WhatsApp number',
//     alternatePhone: 'Alternate WhatsApp number',
//     continue: 'Continue to Payment',
//     required: 'Please enter your name and a valid 10-digit mobile number.',
//     devoteeRequired: 'Please enter the name of every devotee.',
//     back: 'Back',
//     chadhava: 'Selected Chadhava',
//     items: 'Items',
//     total: 'Chadhava Total',
//     empty: 'No chadhava selected',
//   },
//   hi: {
//     title: 'भक्तों का विवरण',
//     subtitle: 'पूजा बुकिंग के लिए अपनी जानकारी भरें।',
//     contact: 'संपर्क विवरण',
//     fullName: 'पूरा नाम *',
//     phone: 'मोबाइल नंबर *',
//     email: 'ईमेल पता',
//     gotra: 'गोत्र',
//     devotees: 'भक्तों की संख्या',
//     devoteesInfo: 'भक्तों की जानकारी',
//     devoteeName: 'भक्त का नाम',
//     rashi: 'राशि',
//     notes: 'विशेष निर्देश / नोट्स',
//     whatsapp: 'व्हाट्सऐप अपडेट',
//     whatsappInfo: 'व्हाट्सऐप पर बुकिंग अपडेट भेजें',
//     alternate: 'दूसरा व्हाट्सऐप नंबर इस्तेमाल करें',
//     alternatePhone: 'वैकल्पिक व्हाट्सऐप नंबर',
//     continue: 'पेमेंट पर जाएं',
//     required: 'कृपया नाम और सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     devoteeRequired: 'कृपया हर भक्त का नाम दर्ज करें।',
//     back: 'वापस',
//     chadhava: 'चुना गया चढ़ावा',
//     items: 'वस्तुएं',
//     total: 'चढ़ावे की कुल राशि',
//     empty: 'कोई चढ़ावा नहीं चुना गया',
//   },
//   mr: {
//     title: 'भक्तांची माहिती',
//     subtitle: 'पूजा बुकिंगसाठी तुमची माहिती भरा.',
//     contact: 'संपर्क माहिती',
//     fullName: 'पूर्ण नाव *',
//     phone: 'मोबाईल नंबर *',
//     email: 'ईमेल पत्ता',
//     gotra: 'गोत्र',
//     devotees: 'भक्तांची संख्या',
//     devoteesInfo: 'भक्तांची माहिती',
//     devoteeName: 'भक्ताचे नाव',
//     rashi: 'रास',
//     notes: 'विशेष सूचना / नोंदी',
//     whatsapp: 'व्हॉट्सअॅप अपडेट',
//     whatsappInfo: 'व्हॉट्सअॅपवर बुकिंग अपडेट पाठवा',
//     alternate: 'वेगळा व्हॉट्सअॅप नंबर वापरा',
//     alternatePhone: 'पर्यायी व्हॉट्सअॅप नंबर',
//     continue: 'पेमेंटकडे जा',
//     required: 'कृपया नाव आणि योग्य 10 अंकी मोबाईल नंबर भरा.',
//     devoteeRequired: 'कृपया प्रत्येक भक्ताचे नाव भरा.',
//     back: 'मागे',
//     chadhava: 'निवडलेला चढावा',
//     items: 'वस्तू',
//     total: 'चढाव्याची एकूण रक्कम',
//     empty: 'कोणताही चढावा निवडलेला नाही',
//   },
// };

// function createBookingId() {
//   return `BK_${Date.now()}`;
// }

// export default function DevoteeDetailsScreen({
//   language,
//   route,
//   navigation,
// }: Props) {
//   const insets = useSafeAreaInsets();
//   const t = copy[language];
//   const { user } = useAuth();

//   const {
//     selectedPooja,
//     selectedPackage,
//     selectedDate,
//     addedItems = [],
//   } = route.params;

//   const [name, setName] = useState(user?.name ?? '');
//   const [phone, setPhone] = useState(user?.mobile_number ?? '');
//   const [email, setEmail] = useState(user?.email ?? '');
//   const [gotra, setGotra] = useState('');
//   const [devoteeCount, setDevoteeCount] = useState('1');
//   const [notes, setNotes] = useState('');
//   const [whatsappUpdates, setWhatsappUpdates] = useState(true);
//   const [useAlternateWhatsapp, setUseAlternateWhatsapp] = useState(false);
//   const [alternateWhatsapp, setAlternateWhatsapp] = useState('');

//   const [devotees, setDevotees] = useState<Devotee[]>([
//     { name: user?.name ?? '', rashi: '', gotra: '' },
//   ]);

//   const count = useMemo(() => {
//     const parsed = Number.parseInt(devoteeCount, 10);
//     return Number.isFinite(parsed)
//       ? Math.min(20, Math.max(1, parsed))
//       : 1;
//   }, [devoteeCount]);

//   // Chadhava total calculation
//   const chadhavaTotal = useMemo(() => {
//     return addedItems.reduce(
//       (sum: number, item: AddedItem) =>
//         sum + Number(item.price || 0) * Number(item.quantity || 0),
//       0,
//     );
//   }, [addedItems]);

//   const totalChadhavaQuantity = useMemo(() => {
//     return addedItems.reduce(
//       (sum: number, item: AddedItem) =>
//         sum + Number(item.quantity || 0),
//       0,
//     );
//   }, [addedItems]);

//   const updateCount = (value: string) => {
//     const digits = value.replace(/\D/g, '').slice(0, 2);
//     setDevoteeCount(digits);

//     const nextCount = digits
//       ? Math.min(20, Math.max(1, Number(digits)))
//       : 1;

//     setDevotees(current => {
//       const next = current.slice(0, nextCount);

//       while (next.length < nextCount) {
//         next.push({ name: '', rashi: '', gotra: '' });
//       }

//       return next;
//     });
//   };

//   const updateDevotee = (
//     index: number,
//     key: keyof Devotee,
//     value: string,
//   ) => {
//     setDevotees(current =>
//       current.map((item, itemIndex) =>
//         itemIndex === index ? { ...item, [key]: value } : item,
//       ),
//     );
//   };

//   const handleContinue = () => {
//     const cleanPhone = phone.replace(/\D/g, '');

//     if (!name.trim() || cleanPhone.length !== 10) {
//       Alert.alert(t.title, t.required);
//       return;
//     }

//     if (devotees.slice(0, count).some(item => !item.name.trim())) {
//       Alert.alert(t.devoteesInfo, t.devoteeRequired);
//       return;
//     }

//     const alternateClean = alternateWhatsapp.replace(/\D/g, '');

//     if (useAlternateWhatsapp && alternateClean.length !== 10) {
//       Alert.alert(t.whatsapp, t.required);
//       return;
//     }

//     const normalizedDevotees = devotees.slice(0, count).map(item => ({
//       name: item.name.trim(),
//       rashi: item.rashi.trim(),
//       gotra: item.gotra.trim(),
//     }));

//     const form = {
//       name: name.trim(),
//       phone: cleanPhone,
//       email: email.trim(),
//       gotra: gotra.trim(),
//       devotees: count,
//       notes: notes.trim(),
//       whatsapp_updates: whatsappUpdates,
//       whatsapp_number: useAlternateWhatsapp
//         ? alternateClean
//         : cleanPhone,
//       alternate_whatsapp_number: useAlternateWhatsapp
//         ? alternateClean
//         : '',
//     };

//     // Pass selected chadhava items to Payment screen
//     navigation.navigate('Payment', {
//       selectedPooja,
//       selectedPackage,
//       selectedDate,
//       form,
//       devoteeDetails: normalizedDevotees,
//       addedItems: addedItems ?? [],
//       bookingId: createBookingId(),
//     });
//   };

//   const renderInput = (
//     label: string,
//     value: string,
//     onChangeText: (value: string) => void,
//     options?: {
//       placeholder?: string;
//       keyboardType?:
//         | 'default'
//         | 'email-address'
//         | 'phone-pad'
//         | 'number-pad';
//       multiline?: boolean;
//       maxLength?: number;
//       autoCapitalize?: 'none' | 'sentences' | 'words';
//     },
//   ) => (
//     <View style={styles.field}>
//       <Text style={styles.label}>{label}</Text>

//       <TextInput
//         value={value}
//         onChangeText={onChangeText}
//         placeholder={options?.placeholder ?? label}
//         placeholderTextColor="#A18A7E"
//         keyboardType={options?.keyboardType ?? 'default'}
//         multiline={options?.multiline}
//         maxLength={options?.maxLength}
//         autoCapitalize={options?.autoCapitalize ?? 'words'}
//         style={[
//           styles.input,
//           options?.multiline && styles.multilineInput,
//         ]}
//       />
//     </View>
//   );

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <View style={styles.header}>
//         <Pressable
//           onPress={() => navigation.goBack()}
//           style={styles.backButton}
//         >
//           <ChevronLeft color={C.white} size={24} />
//         </Pressable>

//         <Text style={styles.headerTitle}>{t.title}</Text>
//         <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
//       </View>

//       <KeyboardAvoidingView
//         style={styles.flex}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       >
//         <ScrollView
//           contentContainerStyle={styles.content}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           {/* Selected Chadhava Summary */}
//           <View style={styles.sectionCard}>
//             <View style={styles.sectionHeading}>
//               <Gift color={C.orange} size={19} />
//               <Text style={styles.sectionTitle}>{t.chadhava}</Text>
//             </View>

//             {addedItems.length === 0 ? (
//               <Text style={styles.emptyText}>{t.empty}</Text>
//             ) : (
//               <>
//                 {addedItems.map((item: AddedItem) => (
//                   <View key={item.id} style={styles.chadhavaRow}>
//                     <View style={styles.chadhavaDetails}>
//                       <Text style={styles.chadhavaName}>
//                         {item.name}
//                       </Text>

//                       <Text style={styles.chadhavaQuantity}>
//                         ₹{Number(item.price).toLocaleString('en-IN')} ×{' '}
//                         {item.quantity}
//                       </Text>
//                     </View>

//                     <Text style={styles.chadhavaPrice}>
//                       ₹
//                       {(
//                         Number(item.price) * Number(item.quantity)
//                       ).toLocaleString('en-IN')}
//                     </Text>
//                   </View>
//                 ))}

//                 <View style={styles.chadhavaTotalRow}>
//                   <View>
//                     <Text style={styles.chadhavaTotalLabel}>
//                       {t.items}: {totalChadhavaQuantity}
//                     </Text>
//                     <Text style={styles.chadhavaTotalLabel}>
//                       {t.total}
//                     </Text>
//                   </View>

//                   <Text style={styles.chadhavaTotalAmount}>
//                     ₹{chadhavaTotal.toLocaleString('en-IN')}
//                   </Text>
//                 </View>
//               </>
//             )}
//           </View>

//           {/* Contact Details */}
//           <View style={styles.sectionCard}>
//             <View style={styles.sectionHeading}>
//               <UserRound color={C.orange} size={19} />
//               <Text style={styles.sectionTitle}>{t.contact}</Text>
//             </View>

//             {renderInput(t.fullName, name, setName, {
//               maxLength: 100,
//             })}

//             {renderInput(
//               t.phone,
//               phone,
//               value => setPhone(value.replace(/\D/g, '').slice(0, 10)),
//               {
//                 keyboardType: 'phone-pad',
//                 maxLength: 10,
//               },
//             )}

//             {renderInput(t.email, email, setEmail, {
//               keyboardType: 'email-address',
//               autoCapitalize: 'none',
//               maxLength: 150,
//             })}

//             {renderInput(t.gotra, gotra, setGotra, {
//               maxLength: 80,
//             })}

//             {renderInput(t.devotees, devoteeCount, updateCount, {
//               keyboardType: 'number-pad',
//               maxLength: 2,
//             })}

//             <Text style={styles.helperText}>1–20</Text>
//           </View>

//           {/* Devotee Information */}
//           <View style={styles.sectionCard}>
//             <View style={styles.sectionHeading}>
//               <Users color={C.orange} size={19} />
//               <Text style={styles.sectionTitle}>{t.devoteesInfo}</Text>
//             </View>

//             {devotees.slice(0, count).map((devotee, index) => (
//               <View
//                 key={`devotee-${index}`}
//                 style={styles.devoteeCard}
//               >
//                 <Text style={styles.devoteeHeading}>
//                   {t.devoteeName} {index + 1}
//                 </Text>

//                 {renderInput(
//                   `${t.devoteeName} ${index + 1}`,
//                   devotee.name,
//                   value => updateDevotee(index, 'name', value),
//                   { maxLength: 100 },
//                 )}

//                 {renderInput(
//                   t.rashi,
//                   devotee.rashi,
//                   value => updateDevotee(index, 'rashi', value),
//                   { maxLength: 60 },
//                 )}

//                 {renderInput(
//                   t.gotra,
//                   devotee.gotra,
//                   value => updateDevotee(index, 'gotra', value),
//                   { maxLength: 80 },
//                 )}
//               </View>
//             ))}
//           </View>

//           {/* WhatsApp Updates */}
//           <View style={styles.sectionCard}>
//             <Text style={styles.sectionTitle}>{t.whatsapp}</Text>

//             <View style={styles.switchRow}>
//               <Text style={styles.switchLabel}>
//                 {t.whatsappInfo}
//               </Text>

//               <Switch
//                 value={whatsappUpdates}
//                 onValueChange={setWhatsappUpdates}
//                 trackColor={{
//                   false: '#D8CBC4',
//                   true: '#E9B18E',
//                 }}
//                 thumbColor={
//                   whatsappUpdates ? C.orange : '#F4F3F4'
//                 }
//               />
//             </View>

//             <View style={styles.switchRow}>
//               <Text style={styles.switchLabel}>
//                 {t.alternate}
//               </Text>

//               <Switch
//                 value={useAlternateWhatsapp}
//                 onValueChange={setUseAlternateWhatsapp}
//                 trackColor={{
//                   false: '#D8CBC4',
//                   true: '#E9B18E',
//                 }}
//                 thumbColor={
//                   useAlternateWhatsapp ? C.orange : '#F4F3F4'
//                 }
//               />
//             </View>

//             {useAlternateWhatsapp
//               ? renderInput(
//                   t.alternatePhone,
//                   alternateWhatsapp,
//                   value =>
//                     setAlternateWhatsapp(
//                       value.replace(/\D/g, '').slice(0, 10),
//                     ),
//                   {
//                     keyboardType: 'phone-pad',
//                     maxLength: 10,
//                   },
//                 )
//               : null}
//           </View>

//           {/* Notes */}
//           <View style={styles.sectionCard}>
//             {renderInput(t.notes, notes, setNotes, {
//               multiline: true,
//               maxLength: 1000,
//             })}
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>

//       <View
//         style={[
//           styles.footer,
//           { paddingBottom: Math.max(insets.bottom, 14) },
//         ]}
//       >
//         <Pressable
//           onPress={handleContinue}
//           style={styles.continueButton}
//         >
//           <Text style={styles.continueText}>{t.continue}</Text>
//           <ChevronRight color={C.white} size={20} />
//         </Pressable>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   flex: {
//     flex: 1,
//   },
//   screen: {
//     flex: 1,
//     backgroundColor: C.cream,
//   },
//   header: {
//     backgroundColor: C.primary,
//     paddingHorizontal: 20,
//     paddingTop: 12,
//     paddingBottom: 23,
//   },
//   backButton: {
//     width: 40,
//     height: 40,
//     justifyContent: 'center',
//     marginBottom: 9,
//   },
//   headerTitle: {
//     color: C.white,
//     fontSize: 24,
//     fontWeight: '900',
//   },
//   headerSubtitle: {
//     color: '#F7DDD2',
//     fontSize: 13,
//     marginTop: 6,
//   },
//   content: {
//     padding: 16,
//     paddingBottom: 25,
//   },
//   sectionCard: {
//     backgroundColor: C.white,
//     borderRadius: 16,
//     padding: 16,
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: C.border,
//   },
//   sectionHeading: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//     marginBottom: 15,
//   },
//   sectionTitle: {
//     color: C.dark,
//     fontSize: 16,
//     fontWeight: '900',
//   },
//   field: {
//     marginBottom: 13,
//   },
//   label: {
//     color: C.dark,
//     fontSize: 12,
//     fontWeight: '800',
//     marginBottom: 7,
//   },
//   input: {
//     minHeight: 47,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     color: C.dark,
//     backgroundColor: '#FFFCFA',
//     fontSize: 13,
//   },
//   multilineInput: {
//     minHeight: 95,
//     textAlignVertical: 'top',
//   },
//   helperText: {
//     color: C.muted,
//     fontSize: 10,
//     marginTop: -7,
//   },
//   devoteeCard: {
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     paddingTop: 13,
//     marginTop: 4,
//   },
//   devoteeHeading: {
//     color: C.orange,
//     fontSize: 12,
//     fontWeight: '900',
//     marginBottom: 11,
//   },
//   switchRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     gap: 12,
//     paddingVertical: 9,
//   },
//   switchLabel: {
//     color: C.muted,
//     fontSize: 12,
//     flex: 1,
//     lineHeight: 18,
//   },
//   footer: {
//     backgroundColor: C.white,
//     paddingHorizontal: 16,
//     paddingTop: 12,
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
//     fontSize: 14,
//     fontWeight: '900',
//   },

//   // Chadhava summary styles
//   chadhavaRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 11,
//     borderBottomWidth: 1,
//     borderBottomColor: C.border,
//     gap: 10,
//   },
//   chadhavaDetails: {
//     flex: 1,
//   },
//   chadhavaName: {
//     color: C.dark,
//     fontSize: 13,
//     fontWeight: '800',
//   },
//   chadhavaQuantity: {
//     color: C.muted,
//     fontSize: 11,
//     marginTop: 4,
//   },
//   chadhavaPrice: {
//     color: C.primary,
//     fontSize: 13,
//     fontWeight: '900',
//   },
//   chadhavaTotalRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingTop: 14,
//   },
//   chadhavaTotalLabel: {
//     color: C.muted,
//     fontSize: 11,
//     marginBottom: 3,
//   },
//   chadhavaTotalAmount: {
//     color: C.primary,
//     fontSize: 19,
//     fontWeight: '900',
//   },
//   emptyText: {
//     color: C.muted,
//     fontSize: 12,
//   },
// });

// import React, { useMemo, useState } from 'react';

// import {
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   StatusBar,
//   Switch,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';

// import type { NativeStackScreenProps } from '@react-navigation/native-stack';
// import { ChevronRight, UserRound, Users, Gift } from 'lucide-react-native';

// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { useAuth } from '../../context/AuthContext';
// import AppHeader from '../../components/common/AppHeader';
// import type { Language } from '../../types/auth.types';
// import type { BookingStackParamList } from '../../types/booking.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'DevoteeDetails'>;

// type Devotee = {
//   name: string;
//   rashi: string;
//   gotra: string;
// };

// type AddedItem = {
//   id: string;
//   name: string;
//   price: number;
//   quantity: number;
//   image?: string;
// };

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

// const copy = {
//   en: {
//     title: 'Devotee Details',
//     subtitle: 'Enter the details for your pooja booking.',
//     contact: 'Contact Details',
//     fullName: 'Full name *',
//     phone: 'Mobile number *',
//     email: 'Email address',
//     gotra: 'Gotra',
//     devotees: 'Number of devotees',
//     devoteesInfo: 'Devotee Information',
//     devoteeName: 'Devotee name',
//     rashi: 'Rashi',
//     notes: 'Special instructions / notes',
//     whatsapp: 'WhatsApp Updates',
//     whatsappInfo: 'Send booking updates on WhatsApp',
//     alternate: 'Use a different WhatsApp number',
//     alternatePhone: 'Alternate WhatsApp number',
//     continue: 'Continue to Payment',
//     required: 'Please enter your name and a valid 10-digit mobile number.',
//     devoteeRequired: 'Please enter the name of every devotee.',
//     back: 'Back',
//     chadhava: 'Selected Chadhava',
//     items: 'Items',
//     total: 'Chadhava Total',
//     empty: 'No chadhava selected',
//   },
//   hi: {
//     title: 'भक्तों का विवरण',
//     subtitle: 'पूजा बुकिंग के लिए अपनी जानकारी भरें।',
//     contact: 'संपर्क विवरण',
//     fullName: 'पूरा नाम *',
//     phone: 'मोबाइल नंबर *',
//     email: 'ईमेल पता',
//     gotra: 'गोत्र',
//     devotees: 'भक्तों की संख्या',
//     devoteesInfo: 'भक्तों की जानकारी',
//     devoteeName: 'भक्त का नाम',
//     rashi: 'राशि',
//     notes: 'विशेष निर्देश / नोट्स',
//     whatsapp: 'व्हाट्सऐप अपडेट',
//     whatsappInfo: 'व्हाट्सऐप पर बुकिंग अपडेट भेजें',
//     alternate: 'दूसरा व्हाट्सऐप नंबर इस्तेमाल करें',
//     alternatePhone: 'वैकल्पिक व्हाट्सऐप नंबर',
//     continue: 'पेमेंट पर जाएं',
//     required: 'कृपया नाम और सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     devoteeRequired: 'कृपया हर भक्त का नाम दर्ज करें।',
//     back: 'वापस',
//     chadhava: 'चुना गया चढ़ावा',
//     items: 'वस्तुएं',
//     total: 'चढ़ावे की कुल राशि',
//     empty: 'कोई चढ़ावा नहीं चुना गया',
//   },
//   mr: {
//     title: 'भक्तांची माहिती',
//     subtitle: 'पूजा बुकिंगसाठी तुमची माहिती भरा.',
//     contact: 'संपर्क माहिती',
//     fullName: 'पूर्ण नाव *',
//     phone: 'मोबाईल नंबर *',
//     email: 'ईमेल पत्ता',
//     gotra: 'गोत्र',
//     devotees: 'भक्तांची संख्या',
//     devoteesInfo: 'भक्तांची माहिती',
//     devoteeName: 'भक्ताचे नाव',
//     rashi: 'रास',
//     notes: 'विशेष सूचना / नोंदी',
//     whatsapp: 'व्हॉट्सअॅप अपडेट',
//     whatsappInfo: 'व्हॉट्सअॅपवर बुकिंग अपडेट पाठवा',
//     alternate: 'वेगळा व्हॉट्सअॅप नंबर वापरा',
//     alternatePhone: 'पर्यायी व्हॉट्सअॅप नंबर',
//     continue: 'पेमेंटकडे जा',
//     required: 'कृपया नाव आणि योग्य 10 अंकी मोबाईल नंबर भरा.',
//     devoteeRequired: 'कृपया प्रत्येक भक्ताचे नाव भरा.',
//     back: 'मागे',
//     chadhava: 'निवडलेला चढावा',
//     items: 'वस्तू',
//     total: 'चढाव्याची एकूण रक्कम',
//     empty: 'कोणताही चढावा निवडलेला नाही',
//   },
// };

// function createBookingId() {
//   return `BK_${Date.now()}`;
// }

// export default function DevoteeDetailsScreen({
//   language,
//   route,
//   navigation,
// }: Props) {
//   const insets = useSafeAreaInsets();
//   const t = copy[language];
//   const { user } = useAuth();

//   const openLogin = () => {
//     const rootNavigation: any =
//       navigation.getParent()?.getParent() ?? navigation.getParent();

//     if (rootNavigation?.navigate) {
//       rootNavigation.navigate('Auth', { screen: 'Login' });
//     } else {
//       (navigation as any).navigate('Auth', { screen: 'Login' });
//     }
//   };

//   const openProfile = () => {
//     const rootNavigation: any =
//       navigation.getParent()?.getParent() ?? navigation.getParent();
//     rootNavigation?.navigate?.('Profile');
//   };

//   const {
//     selectedPooja,
//     selectedPackage,
//     selectedDate,
//     addedItems = [],
//   } = route.params;

//   const [name, setName] = useState(user?.name ?? '');
//   const [phone, setPhone] = useState(user?.mobile_number ?? '');
//   const [email, setEmail] = useState(user?.email ?? '');
//   const [gotra, setGotra] = useState('');
//   const [devoteeCount, setDevoteeCount] = useState('1');
//   const [notes, setNotes] = useState('');
//   const [whatsappUpdates, setWhatsappUpdates] = useState(true);
//   const [useAlternateWhatsapp, setUseAlternateWhatsapp] = useState(false);
//   const [alternateWhatsapp, setAlternateWhatsapp] = useState('');

//   const [devotees, setDevotees] = useState<Devotee[]>([
//     { name: user?.name ?? '', rashi: '', gotra: '' },
//   ]);

//   const count = useMemo(() => {
//     const parsed = Number.parseInt(devoteeCount, 10);
//     return Number.isFinite(parsed) ? Math.min(20, Math.max(1, parsed)) : 1;
//   }, [devoteeCount]);

//   // Chadhava total calculation
//   const chadhavaTotal = useMemo(() => {
//     return addedItems.reduce(
//       (sum: number, item: AddedItem) =>
//         sum + Number(item.price || 0) * Number(item.quantity || 0),
//       0,
//     );
//   }, [addedItems]);

//   const totalChadhavaQuantity = useMemo(() => {
//     return addedItems.reduce(
//       (sum: number, item: AddedItem) => sum + Number(item.quantity || 0),
//       0,
//     );
//   }, [addedItems]);

//   const updateCount = (value: string) => {
//     const digits = value.replace(/\D/g, '').slice(0, 2);
//     setDevoteeCount(digits);

//     const nextCount = digits ? Math.min(20, Math.max(1, Number(digits))) : 1;

//     setDevotees(current => {
//       const next = current.slice(0, nextCount);

//       while (next.length < nextCount) {
//         next.push({ name: '', rashi: '', gotra: '' });
//       }

//       return next;
//     });
//   };

//   const updateDevotee = (index: number, key: keyof Devotee, value: string) => {
//     setDevotees(current =>
//       current.map((item, itemIndex) =>
//         itemIndex === index ? { ...item, [key]: value } : item,
//       ),
//     );
//   };

//   const handleContinue = () => {
//     const cleanPhone = phone.replace(/\D/g, '');

//     if (!name.trim() || cleanPhone.length !== 10) {
//       Alert.alert(t.title, t.required);
//       return;
//     }

//     if (devotees.slice(0, count).some(item => !item.name.trim())) {
//       Alert.alert(t.devoteesInfo, t.devoteeRequired);
//       return;
//     }

//     const alternateClean = alternateWhatsapp.replace(/\D/g, '');

//     if (useAlternateWhatsapp && alternateClean.length !== 10) {
//       Alert.alert(t.whatsapp, t.required);
//       return;
//     }

//     const normalizedDevotees = devotees.slice(0, count).map(item => ({
//       name: item.name.trim(),
//       rashi: item.rashi.trim(),
//       gotra: item.gotra.trim(),
//     }));

//     const form = {
//       name: name.trim(),
//       phone: cleanPhone,
//       email: email.trim(),
//       gotra: gotra.trim(),
//       devotees: count,
//       notes: notes.trim(),
//       whatsapp_updates: whatsappUpdates,
//       whatsapp_number: useAlternateWhatsapp ? alternateClean : cleanPhone,
//       alternate_whatsapp_number: useAlternateWhatsapp ? alternateClean : '',
//     };

//     // Pass selected chadhava items to Payment screen
//     navigation.navigate('Payment', {
//       selectedPooja,
//       selectedPackage,
//       selectedDate,
//       form,
//       devoteeDetails: normalizedDevotees,
//       addedItems: addedItems ?? [],
//       bookingId: createBookingId(),
//     });
//   };

//   const renderInput = (
//     label: string,
//     value: string,
//     onChangeText: (value: string) => void,
//     options?: {
//       placeholder?: string;
//       keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'number-pad';
//       multiline?: boolean;
//       maxLength?: number;
//       autoCapitalize?: 'none' | 'sentences' | 'words';
//     },
//   ) => (
//     <View style={styles.field}>
//       <Text style={styles.label}>{label}</Text>

//       <TextInput
//         value={value}
//         onChangeText={onChangeText}
//         placeholder={options?.placeholder ?? label}
//         placeholderTextColor="#A18A7E"
//         keyboardType={options?.keyboardType ?? 'default'}
//         multiline={options?.multiline}
//         maxLength={options?.maxLength}
//         autoCapitalize={options?.autoCapitalize ?? 'words'}
//         style={[styles.input, options?.multiline && styles.multilineInput]}
//       />
//     </View>
//   );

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
//         <Text style={styles.pageTitle}>{t.title}</Text>
//         <Text style={styles.pageSubtitle}>{t.subtitle}</Text>
//       </View>

//       <KeyboardAvoidingView
//         style={styles.flex}
//         behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//       >
//         <ScrollView
//           contentContainerStyle={styles.content}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           {/* Selected Chadhava Summary */}
//           <View style={styles.sectionCard}>
//             <View style={styles.sectionHeading}>
//               <Gift color={C.orange} size={19} />
//               <Text style={styles.sectionTitle}>{t.chadhava}</Text>
//             </View>

//             {addedItems.length === 0 ? (
//               <Text style={styles.emptyText}>{t.empty}</Text>
//             ) : (
//               <>
//                 {addedItems.map((item: AddedItem) => (
//                   <View key={item.id} style={styles.chadhavaRow}>
//                     <View style={styles.chadhavaDetails}>
//                       <Text style={styles.chadhavaName}>{item.name}</Text>

//                       <Text style={styles.chadhavaQuantity}>
//                         ₹{Number(item.price).toLocaleString('en-IN')} ×{' '}
//                         {item.quantity}
//                       </Text>
//                     </View>

//                     <Text style={styles.chadhavaPrice}>
//                       ₹
//                       {(
//                         Number(item.price) * Number(item.quantity)
//                       ).toLocaleString('en-IN')}
//                     </Text>
//                   </View>
//                 ))}

//                 <View style={styles.chadhavaTotalRow}>
//                   <View>
//                     <Text style={styles.chadhavaTotalLabel}>
//                       {t.items}: {totalChadhavaQuantity}
//                     </Text>
//                     <Text style={styles.chadhavaTotalLabel}>{t.total}</Text>
//                   </View>

//                   <Text style={styles.chadhavaTotalAmount}>
//                     ₹{chadhavaTotal.toLocaleString('en-IN')}
//                   </Text>
//                 </View>
//               </>
//             )}
//           </View>

//           {/* Contact Details */}
//           <View style={styles.sectionCard}>
//             <View style={styles.sectionHeading}>
//               <UserRound color={C.orange} size={19} />
//               <Text style={styles.sectionTitle}>{t.contact}</Text>
//             </View>

//             {renderInput(t.fullName, name, setName, {
//               maxLength: 100,
//             })}

//             {renderInput(
//               t.phone,
//               phone,
//               value => setPhone(value.replace(/\D/g, '').slice(0, 10)),
//               {
//                 keyboardType: 'phone-pad',
//                 maxLength: 10,
//               },
//             )}

//             {renderInput(t.email, email, setEmail, {
//               keyboardType: 'email-address',
//               autoCapitalize: 'none',
//               maxLength: 150,
//             })}

//             {renderInput(t.gotra, gotra, setGotra, {
//               maxLength: 80,
//             })}

//             {renderInput(t.devotees, devoteeCount, updateCount, {
//               keyboardType: 'number-pad',
//               maxLength: 2,
//             })}

//             <Text style={styles.helperText}>1–20</Text>
//           </View>

//           {/* Devotee Information */}
//           <View style={styles.sectionCard}>
//             <View style={styles.sectionHeading}>
//               <Users color={C.orange} size={19} />
//               <Text style={styles.sectionTitle}>{t.devoteesInfo}</Text>
//             </View>

//             {devotees.slice(0, count).map((devotee, index) => (
//               <View key={`devotee-${index}`} style={styles.devoteeCard}>
//                 <Text style={styles.devoteeHeading}>
//                   {t.devoteeName} {index + 1}
//                 </Text>

//                 {renderInput(
//                   `${t.devoteeName} ${index + 1}`,
//                   devotee.name,
//                   value => updateDevotee(index, 'name', value),
//                   { maxLength: 100 },
//                 )}

//                 {renderInput(
//                   t.rashi,
//                   devotee.rashi,
//                   value => updateDevotee(index, 'rashi', value),
//                   { maxLength: 60 },
//                 )}

//                 {renderInput(
//                   t.gotra,
//                   devotee.gotra,
//                   value => updateDevotee(index, 'gotra', value),
//                   { maxLength: 80 },
//                 )}
//               </View>
//             ))}
//           </View>

//           {/* WhatsApp Updates */}
//           <View style={styles.sectionCard}>
//             <Text style={styles.sectionTitle}>{t.whatsapp}</Text>

//             <View style={styles.switchRow}>
//               <Text style={styles.switchLabel}>{t.whatsappInfo}</Text>

//               <Switch
//                 value={whatsappUpdates}
//                 onValueChange={setWhatsappUpdates}
//                 trackColor={{
//                   false: '#D8CBC4',
//                   true: '#E9B18E',
//                 }}
//                 thumbColor={whatsappUpdates ? C.orange : '#F4F3F4'}
//               />
//             </View>

//             <View style={styles.switchRow}>
//               <Text style={styles.switchLabel}>{t.alternate}</Text>

//               <Switch
//                 value={useAlternateWhatsapp}
//                 onValueChange={setUseAlternateWhatsapp}
//                 trackColor={{
//                   false: '#D8CBC4',
//                   true: '#E9B18E',
//                 }}
//                 thumbColor={useAlternateWhatsapp ? C.orange : '#F4F3F4'}
//               />
//             </View>

//             {useAlternateWhatsapp
//               ? renderInput(
//                   t.alternatePhone,
//                   alternateWhatsapp,
//                   value =>
//                     setAlternateWhatsapp(value.replace(/\D/g, '').slice(0, 10)),
//                   {
//                     keyboardType: 'phone-pad',
//                     maxLength: 10,
//                   },
//                 )
//               : null}
//           </View>

//           {/* Notes */}
//           <View style={styles.sectionCard}>
//             {renderInput(t.notes, notes, setNotes, {
//               multiline: true,
//               maxLength: 1000,
//             })}
//           </View>
//         </ScrollView>
//       </KeyboardAvoidingView>

//       <View
//         style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) }]}
//       >
//         <Pressable onPress={handleContinue} style={styles.continueButton}>
//           <Text style={styles.continueText}>{t.continue}</Text>
//           <ChevronRight color={C.white} size={20} />
//         </Pressable>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   flex: {
//     flex: 1,
//   },
//   screen: {
//     flex: 1,
//     backgroundColor: C.cream,
//   },
//   pageIntro: {
//     backgroundColor: C.white,
//     paddingHorizontal: 22,
//     paddingTop: 17,
//     paddingBottom: 18,
//     alignItems: 'center',
//     borderBottomWidth: 1,
//     borderBottomColor: '#F3E6DE',
//   },
//   pageTitle: {
//     color: C.dark,
//     fontSize: 29,
//     lineHeight: 36,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.7,
//     textAlign: 'center',
//   },
//   pageSubtitle: {
//     color: C.muted,
//     fontSize: 15,
//     lineHeight: 23,
//     fontWeight: '500',
//     textAlign: 'center',
//     marginTop: 8,
//     maxWidth: 540,
//   },
//   content: {
//     padding: 16,
//     paddingBottom: 25,
//   },
//   sectionCard: {
//     backgroundColor: C.card,
//     borderRadius: 17,
//     padding: 16,
//     marginBottom: 15,
//     borderWidth: 1,
//     borderColor: C.border,
//     shadowColor: C.dark,
//     shadowOffset: { width: 0, height: 3 },
//     shadowOpacity: 0.035,
//     shadowRadius: 7,
//     elevation: 1,
//   },
//   sectionHeading: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//     marginBottom: 15,
//   },
//   sectionTitle: {
//     color: C.dark,
//     fontSize: 19,
//     lineHeight: 24,
//     fontWeight: '900',
//   },
//   field: {
//     marginBottom: 13,
//   },
//   label: {
//     color: C.dark,
//     fontSize: 13,
//     fontWeight: '700',
//     marginBottom: 7,
//   },
//   input: {
//     minHeight: 47,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 10,
//     paddingHorizontal: 12,
//     paddingVertical: 10,
//     color: C.dark,
//     backgroundColor: C.white,
//     fontSize: 15,
//     fontWeight: '500',
//   },
//   multilineInput: {
//     minHeight: 95,
//     textAlignVertical: 'top',
//   },
//   helperText: {
//     color: C.muted,
//     fontSize: 12,
//     marginTop: -7,
//   },
//   devoteeCard: {
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     paddingTop: 13,
//     marginTop: 4,
//   },
//   devoteeHeading: {
//     color: C.orange,
//     fontSize: 15,
//     fontWeight: '900',
//     marginBottom: 11,
//   },
//   switchRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     gap: 12,
//     paddingVertical: 9,
//   },
//   switchLabel: {
//     color: C.muted,
//     fontSize: 13,
//     flex: 1,
//     lineHeight: 20,
//   },
//   footer: {
//     backgroundColor: C.white,
//     paddingHorizontal: 16,
//     paddingTop: 12,
//     borderTopWidth: 1,
//     borderTopColor: '#F0E2D9',
//   },
//   continueButton: {
//     backgroundColor: C.primary,
//     minHeight: 49,
//     paddingHorizontal: 16,
//     paddingVertical: 14,
//     borderRadius: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 8,
//   },
//   continueText: {
//     color: C.white,
//     fontSize: 14,
//     fontWeight: '900',
//   },

//   // Chadhava summary styles
//   chadhavaRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingVertical: 11,
//     borderBottomWidth: 1,
//     borderBottomColor: C.border,
//     gap: 10,
//   },
//   chadhavaDetails: {
//     flex: 1,
//   },
//   chadhavaName: {
//     color: C.dark,
//     fontSize: 15,
//     fontWeight: '800',
//   },
//   chadhavaQuantity: {
//     color: C.muted,
//     fontSize: 12,
//     marginTop: 4,
//   },
//   chadhavaPrice: {
//     color: C.primary,
//     fontSize: 13,
//     fontWeight: '900',
//   },
//   chadhavaTotalRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     paddingTop: 14,
//   },
//   chadhavaTotalLabel: {
//     color: C.muted,
//     fontSize: 12,
//     marginBottom: 3,
//   },
//   chadhavaTotalAmount: {
//     color: C.primary,
//     fontSize: 19,
//     fontWeight: '900',
//   },
//   emptyText: {
//     color: C.muted,
//     fontSize: 13,
//   },
// });

import React, { useMemo, useState } from 'react';

import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  StatusBar,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';

import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ChevronRight, UserRound, Users, Gift } from 'lucide-react-native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useAuth } from '../../context/AuthContext';
import AppHeader from '../../components/common/AppHeader';
import type { Language } from '../../types/auth.types';
import type { BookingStackParamList } from '../../types/booking.types';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'DevoteeDetails'>;

type Devotee = {
  name: string;
  rashi: string;
  gotra: string;
};

type AddedItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
};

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

const copy = {
  en: {
    title: 'Devotee Details',
    subtitle: 'Enter the details for your pooja booking.',
    contact: 'Contact Details',
    fullName: 'Full name *',
    phone: 'Mobile number *',
    email: 'Email address',
    gotra: 'Gotra',
    devotees: 'Number of devotees',
    devoteesInfo: 'Devotee Information',
    devoteeName: 'Devotee name',
    rashi: 'Rashi',
    notes: 'Special instructions / notes',
    whatsapp: 'WhatsApp Updates',
    whatsappInfo: 'Send booking updates on WhatsApp',
    alternate: 'Use a different WhatsApp number',
    alternatePhone: 'Alternate WhatsApp number',
    continue: 'Continue to Payment',
    required: 'Please enter your name and a valid 10-digit mobile number.',
    devoteeRequired: 'Please enter the name of every devotee.',
    back: 'Back',
    chadhava: 'Selected Chadhava',
    items: 'Items',
    total: 'Chadhava Total',
    empty: 'No chadhava selected',
  },
  hi: {
    title: 'भक्तों का विवरण',
    subtitle: 'पूजा बुकिंग के लिए अपनी जानकारी भरें।',
    contact: 'संपर्क विवरण',
    fullName: 'पूरा नाम *',
    phone: 'मोबाइल नंबर *',
    email: 'ईमेल पता',
    gotra: 'गोत्र',
    devotees: 'भक्तों की संख्या',
    devoteesInfo: 'भक्तों की जानकारी',
    devoteeName: 'भक्त का नाम',
    rashi: 'राशि',
    notes: 'विशेष निर्देश / नोट्स',
    whatsapp: 'व्हाट्सऐप अपडेट',
    whatsappInfo: 'व्हाट्सऐप पर बुकिंग अपडेट भेजें',
    alternate: 'दूसरा व्हाट्सऐप नंबर इस्तेमाल करें',
    alternatePhone: 'वैकल्पिक व्हाट्सऐप नंबर',
    continue: 'पेमेंट पर जाएं',
    required: 'कृपया नाम और सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    devoteeRequired: 'कृपया हर भक्त का नाम दर्ज करें।',
    back: 'वापस',
    chadhava: 'चुना गया चढ़ावा',
    items: 'वस्तुएं',
    total: 'चढ़ावे की कुल राशि',
    empty: 'कोई चढ़ावा नहीं चुना गया',
  },
  mr: {
    title: 'भक्तांची माहिती',
    subtitle: 'पूजा बुकिंगसाठी तुमची माहिती भरा.',
    contact: 'संपर्क माहिती',
    fullName: 'पूर्ण नाव *',
    phone: 'मोबाईल नंबर *',
    email: 'ईमेल पत्ता',
    gotra: 'गोत्र',
    devotees: 'भक्तांची संख्या',
    devoteesInfo: 'भक्तांची माहिती',
    devoteeName: 'भक्ताचे नाव',
    rashi: 'रास',
    notes: 'विशेष सूचना / नोंदी',
    whatsapp: 'व्हॉट्सअॅप अपडेट',
    whatsappInfo: 'व्हॉट्सअॅपवर बुकिंग अपडेट पाठवा',
    alternate: 'वेगळा व्हॉट्सअॅप नंबर वापरा',
    alternatePhone: 'पर्यायी व्हॉट्सअॅप नंबर',
    continue: 'पेमेंटकडे जा',
    required: 'कृपया नाव आणि योग्य 10 अंकी मोबाईल नंबर भरा.',
    devoteeRequired: 'कृपया प्रत्येक भक्ताचे नाव भरा.',
    back: 'मागे',
    chadhava: 'निवडलेला चढावा',
    items: 'वस्तू',
    total: 'चढाव्याची एकूण रक्कम',
    empty: 'कोणताही चढावा निवडलेला नाही',
  },
};

function getPackageDevoteeCount(selectedPackage: any): number {
  const rawValue = selectedPackage?.devotees ?? 1;
  const match = String(rawValue).match(/\d+/);
  const parsed = match ? Number.parseInt(match[0], 10) : 1;
  return Math.min(20, Math.max(1, Number.isFinite(parsed) ? parsed : 1));
}

function createBookingId() {
  return `BK_${Date.now()}`;
}

export default function DevoteeDetailsScreen({
  language,
  route,
  navigation,
}: Props) {
  const insets = useSafeAreaInsets();
  const t = copy[language];
  const { user } = useAuth();

  const openLogin = () => {
    const rootNavigation: any =
      navigation.getParent()?.getParent() ?? navigation.getParent();

    if (rootNavigation?.navigate) {
      rootNavigation.navigate('Auth', { screen: 'Login' });
    } else {
      (navigation as any).navigate('Auth', { screen: 'Login' });
    }
  };

  const {
    selectedPooja,
    selectedPackage,
    selectedDate,
    addedItems = [],
  } = route.params;

  // The selected package decides how many devotee forms are required.
  const packageDevoteeCount = useMemo(
    () => getPackageDevoteeCount(selectedPackage),
    [selectedPackage],
  );

  const [name, setName] = useState(user?.name ?? '');
  const [phone, setPhone] = useState(user?.mobile_number ?? '');
  const [email, setEmail] = useState(user?.email ?? '');
  const [gotra, setGotra] = useState('');
  const [devoteeCount] = useState(String(packageDevoteeCount));
  const [notes, setNotes] = useState('');
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);
  const [useAlternateWhatsapp, setUseAlternateWhatsapp] = useState(false);
  const [alternateWhatsapp, setAlternateWhatsapp] = useState('');

  const [devotees, setDevotees] = useState<Devotee[]>(() =>
    Array.from({ length: packageDevoteeCount }, (_, index) => ({
      name: index === 0 ? user?.name ?? '' : '',
      rashi: '',
      gotra: '',
    })),
  );

  const count = useMemo(() => {
    const parsed = Number.parseInt(devoteeCount, 10);
    return Number.isFinite(parsed) ? Math.min(20, Math.max(1, parsed)) : 1;
  }, [devoteeCount]);

  // Chadhava total calculation
  const chadhavaTotal = useMemo(() => {
    return addedItems.reduce(
      (sum: number, item: AddedItem) =>
        sum + Number(item.price || 0) * Number(item.quantity || 0),
      0,
    );
  }, [addedItems]);

  const totalChadhavaQuantity = useMemo(() => {
    return addedItems.reduce(
      (sum: number, item: AddedItem) => sum + Number(item.quantity || 0),
      0,
    );
  }, [addedItems]);

  const updateDevotee = (index: number, key: keyof Devotee, value: string) => {
    setDevotees(current =>
      current.map((item, itemIndex) =>
        itemIndex === index ? { ...item, [key]: value } : item,
      ),
    );
  };

  const handleContinue = () => {
    const cleanPhone = phone.replace(/\D/g, '');

    if (!name.trim() || cleanPhone.length !== 10) {
      Alert.alert(t.title, t.required);
      return;
    }

    if (devotees.slice(0, count).some(item => !item.name.trim())) {
      Alert.alert(t.devoteesInfo, t.devoteeRequired);
      return;
    }

    const alternateClean = alternateWhatsapp.replace(/\D/g, '');

    if (useAlternateWhatsapp && alternateClean.length !== 10) {
      Alert.alert(t.whatsapp, t.required);
      return;
    }

    const normalizedDevotees = devotees.slice(0, count).map(item => ({
      name: item.name.trim(),
      rashi: item.rashi.trim(),
      gotra: item.gotra.trim(),
    }));

    const form = {
      name: name.trim(),
      phone: cleanPhone,
      email: email.trim(),
      gotra: gotra.trim(),
      devotees: count,
      notes: notes.trim(),
      whatsapp_updates: whatsappUpdates,
      whatsapp_number: useAlternateWhatsapp ? alternateClean : cleanPhone,
      alternate_whatsapp_number: useAlternateWhatsapp ? alternateClean : '',
    };

    // Pass selected chadhava items to Payment screen
    navigation.navigate('Payment', {
      selectedPooja,
      selectedPackage,
      selectedDate,
      form,
      devoteeDetails: normalizedDevotees,
      addedItems: addedItems ?? [],
      bookingId: createBookingId(),
    });
  };

  const renderInput = (
    label: string,
    value: string,
    onChangeText: (value: string) => void,
    options?: {
      placeholder?: string;
      keyboardType?: 'default' | 'email-address' | 'phone-pad' | 'number-pad';
      multiline?: boolean;
      maxLength?: number;
      autoCapitalize?: 'none' | 'sentences' | 'words';
      editable?: boolean;
    },
  ) => (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={options?.placeholder ?? label}
        placeholderTextColor="#A18A7E"
        keyboardType={options?.keyboardType ?? 'default'}
        multiline={options?.multiline}
        maxLength={options?.maxLength}
        autoCapitalize={options?.autoCapitalize ?? 'words'}
        editable={options?.editable ?? true}
        style={[
          styles.input,
          options?.multiline && styles.multilineInput,
          options?.editable === false && styles.readOnlyInput,
        ]}
      />
    </View>
  );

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
        <Text style={styles.pageTitle}>{t.title}</Text>
        <Text style={styles.pageSubtitle}>{t.subtitle}</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={styles.content}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* Selected Chadhava Summary */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeading}>
              <Gift color={C.orange} size={19} />
              <Text style={styles.sectionTitle}>{t.chadhava}</Text>
            </View>

            {addedItems.length === 0 ? (
              <Text style={styles.emptyText}>{t.empty}</Text>
            ) : (
              <>
                {addedItems.map((item: AddedItem) => (
                  <View key={item.id} style={styles.chadhavaRow}>
                    <View style={styles.chadhavaDetails}>
                      <Text style={styles.chadhavaName}>{item.name}</Text>

                      <Text style={styles.chadhavaQuantity}>
                        ₹{Number(item.price).toLocaleString('en-IN')} ×{' '}
                        {item.quantity}
                      </Text>
                    </View>

                    <Text style={styles.chadhavaPrice}>
                      ₹
                      {(
                        Number(item.price) * Number(item.quantity)
                      ).toLocaleString('en-IN')}
                    </Text>
                  </View>
                ))}

                <View style={styles.chadhavaTotalRow}>
                  <View>
                    <Text style={styles.chadhavaTotalLabel}>
                      {t.items}: {totalChadhavaQuantity}
                    </Text>
                    <Text style={styles.chadhavaTotalLabel}>{t.total}</Text>
                  </View>

                  <Text style={styles.chadhavaTotalAmount}>
                    ₹{chadhavaTotal.toLocaleString('en-IN')}
                  </Text>
                </View>
              </>
            )}
          </View>

          {/* Contact Details */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeading}>
              <UserRound color={C.orange} size={19} />
              <Text style={styles.sectionTitle}>{t.contact}</Text>
            </View>

            {renderInput(t.fullName, name, setName, {
              maxLength: 100,
            })}

            {renderInput(
              t.phone,
              phone,
              value => setPhone(value.replace(/\D/g, '').slice(0, 10)),
              {
                keyboardType: 'phone-pad',
                maxLength: 10,
              },
            )}

            {renderInput(t.email, email, setEmail, {
              keyboardType: 'email-address',
              autoCapitalize: 'none',
              maxLength: 150,
            })}

            {renderInput(t.gotra, gotra, setGotra, {
              maxLength: 80,
            })}

            {renderInput(t.devotees, devoteeCount, () => {}, {
              keyboardType: 'number-pad',
              maxLength: 2,
              editable: false,
            })}

            <Text style={styles.helperText}>
              {language === 'mr'
                ? `निवडलेल्या पॅकेजमध्ये ${count} भक्तांचा समावेश आहे.`
                : language === 'hi'
                ? `चुने गए पैकेज में ${count} भक्त शामिल हैं।`
                : `${count} devotee${
                    count === 1 ? '' : 's'
                  } included in the selected package.`}
            </Text>
          </View>

          {/* Devotee Information */}
          <View style={styles.sectionCard}>
            <View style={styles.sectionHeading}>
              <Users color={C.orange} size={19} />
              <Text style={styles.sectionTitle}>{t.devoteesInfo}</Text>
            </View>

            {devotees.slice(0, count).map((devotee, index) => (
              <View key={`devotee-${index}`} style={styles.devoteeCard}>
                <Text style={styles.devoteeHeading}>
                  {t.devoteeName} {index + 1}
                </Text>

                {renderInput(
                  `${t.devoteeName} ${index + 1}`,
                  devotee.name,
                  value => updateDevotee(index, 'name', value),
                  { maxLength: 100 },
                )}

                {renderInput(
                  t.rashi,
                  devotee.rashi,
                  value => updateDevotee(index, 'rashi', value),
                  { maxLength: 60 },
                )}

                {renderInput(
                  t.gotra,
                  devotee.gotra,
                  value => updateDevotee(index, 'gotra', value),
                  { maxLength: 80 },
                )}
              </View>
            ))}
          </View>

          {/* WhatsApp Updates */}
          <View style={styles.sectionCard}>
            <Text style={styles.sectionTitle}>{t.whatsapp}</Text>

            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>{t.whatsappInfo}</Text>

              <Switch
                value={whatsappUpdates}
                onValueChange={setWhatsappUpdates}
                trackColor={{
                  false: '#D8CBC4',
                  true: '#E9B18E',
                }}
                thumbColor={whatsappUpdates ? C.orange : '#F4F3F4'}
              />
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.switchLabel}>{t.alternate}</Text>

              <Switch
                value={useAlternateWhatsapp}
                onValueChange={setUseAlternateWhatsapp}
                trackColor={{
                  false: '#D8CBC4',
                  true: '#E9B18E',
                }}
                thumbColor={useAlternateWhatsapp ? C.orange : '#F4F3F4'}
              />
            </View>

            {useAlternateWhatsapp
              ? renderInput(
                  t.alternatePhone,
                  alternateWhatsapp,
                  value =>
                    setAlternateWhatsapp(value.replace(/\D/g, '').slice(0, 10)),
                  {
                    keyboardType: 'phone-pad',
                    maxLength: 10,
                  },
                )
              : null}
          </View>

          {/* Notes */}
          <View style={styles.sectionCard}>
            {renderInput(t.notes, notes, setNotes, {
              multiline: true,
              maxLength: 1000,
            })}
          </View>
        </ScrollView>
      </KeyboardAvoidingView>

      <View
        style={[styles.footer, { paddingBottom: Math.max(insets.bottom, 14) }]}
      >
        <Pressable onPress={handleContinue} style={styles.continueButton}>
          <Text style={styles.continueText}>{t.continue}</Text>
          <ChevronRight color={C.white} size={20} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  screen: {
    flex: 1,
    backgroundColor: C.cream,
  },
  pageIntro: {
    backgroundColor: C.white,
    paddingHorizontal: 22,
    paddingTop: 17,
    paddingBottom: 18,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#F3E6DE',
  },
  pageTitle: {
    color: C.dark,
    fontSize: 29,
    lineHeight: 36,
    fontWeight: '900',
    fontFamily: 'sans-serif',
    letterSpacing: -0.7,
    textAlign: 'center',
  },
  pageSubtitle: {
    color: C.muted,
    fontSize: 15,
    lineHeight: 23,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 8,
    maxWidth: 540,
  },
  content: {
    padding: 16,
    paddingBottom: 25,
  },
  sectionCard: {
    backgroundColor: C.card,
    borderRadius: 17,
    padding: 16,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: C.border,
    shadowColor: C.dark,
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.035,
    shadowRadius: 7,
    elevation: 1,
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginBottom: 15,
  },
  sectionTitle: {
    color: C.dark,
    fontSize: 19,
    lineHeight: 24,
    fontWeight: '900',
  },
  field: {
    marginBottom: 13,
  },
  label: {
    color: C.dark,
    fontSize: 13,
    fontWeight: '700',
    marginBottom: 7,
  },
  input: {
    minHeight: 47,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
    color: C.dark,
    backgroundColor: C.white,
    fontSize: 15,
    fontWeight: '500',
  },
  multilineInput: {
    minHeight: 95,
    textAlignVertical: 'top',
  },
  helperText: {
    color: C.muted,
    fontSize: 12,
    marginTop: -7,
  },
  readOnlyInput: {
    backgroundColor: '#F7EEE8',
    color: C.dark,
    opacity: 1,
  },
  devoteeCard: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 13,
    marginTop: 4,
  },
  devoteeHeading: {
    color: C.orange,
    fontSize: 15,
    fontWeight: '900',
    marginBottom: 11,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
    paddingVertical: 9,
  },
  switchLabel: {
    color: C.muted,
    fontSize: 13,
    flex: 1,
    lineHeight: 20,
  },
  footer: {
    backgroundColor: C.white,
    paddingHorizontal: 16,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#F0E2D9',
  },
  continueButton: {
    backgroundColor: C.primary,
    minHeight: 49,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  continueText: {
    color: C.white,
    fontSize: 14,
    fontWeight: '900',
  },

  // Chadhava summary styles
  chadhavaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
    gap: 10,
  },
  chadhavaDetails: {
    flex: 1,
  },
  chadhavaName: {
    color: C.dark,
    fontSize: 15,
    fontWeight: '800',
  },
  chadhavaQuantity: {
    color: C.muted,
    fontSize: 12,
    marginTop: 4,
  },
  chadhavaPrice: {
    color: C.primary,
    fontSize: 13,
    fontWeight: '900',
  },
  chadhavaTotalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 14,
  },
  chadhavaTotalLabel: {
    color: C.muted,
    fontSize: 12,
    marginBottom: 3,
  },
  chadhavaTotalAmount: {
    color: C.primary,
    fontSize: 19,
    fontWeight: '900',
  },
  emptyText: {
    color: C.muted,
    fontSize: 13,
  },
});
