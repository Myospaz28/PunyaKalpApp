// import React, { useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import {
//   launchImageLibrary,
//   ImagePickerResponse,
// } from 'react-native-image-picker';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useAuth } from '../../context/AuthContext';
// import api from '../../services/api';
// import { BookingStackParamList } from '../../types/booking.types';
// import { Language } from '../../types/auth.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'Payment'>;

// type PaymentMethod = 'Bank Transfer' | 'Card' | 'Net Banking' | 'Wallet';

// const COPY = {
//   en: {
//     title: 'Complete your booking',
//     subtitle: 'Review the amount and submit your payment proof.',
//     summary: 'Booking summary',
//     pooja: 'Pooja',
//     package: 'Package',
//     date: 'Date',
//     amount: 'Total amount',
//     method: 'Payment method',
//     bank: 'Bank transfer details',
//     bankName: 'Bank',
//     accountName: 'Account name',
//     account: 'Account number',
//     ifsc: 'IFSC',
//     screenshot: 'Payment screenshot',
//     choose: 'Choose image',
//     change: 'Change image',
//     noImage: 'No screenshot selected',
//     note: 'Upload a clear payment screenshot (image only, maximum 5 MB).',
//     reference: 'Payment reference / transaction ID (optional)',
//     referencePlaceholder: 'Enter transaction ID',
//     confirm:
//       'I have completed the payment and the details provided are correct.',
//     submit: 'Submit booking',
//     submitting: 'Submitting...',
//     required: 'Please select a payment screenshot.',
//     confirmRequired: 'Please confirm the payment declaration.',
//     login: 'Please login again to continue.',
//     imageError: 'Please select an image smaller than 5 MB.',
//     pickError: 'Unable to select image. Please try again.',
//     success: 'Booking submitted',
//     successMsg:
//       'Your booking and payment proof have been submitted. The team will verify them; your booking is currently pending.',
//     failed: 'Unable to submit booking',
//     ok: 'OK',
//     paymentMethod: 'Payment method',
//     amountPrefix: '₹',
//   },
//   hi: {
//     title: 'बुकिंग पूरी करें',
//     subtitle: 'राशि जांचें और भुगतान का प्रमाण जमा करें।',
//     summary: 'बुकिंग विवरण',
//     pooja: 'पूजा',
//     package: 'पैकेज',
//     date: 'तारीख',
//     amount: 'कुल राशि',
//     method: 'भुगतान का तरीका',
//     bank: 'बैंक ट्रांसफर विवरण',
//     bankName: 'बैंक',
//     accountName: 'खाताधारक का नाम',
//     account: 'खाता नंबर',
//     ifsc: 'IFSC',
//     screenshot: 'भुगतान का स्क्रीनशॉट',
//     choose: 'इमेज चुनें',
//     change: 'इमेज बदलें',
//     noImage: 'कोई स्क्रीनशॉट नहीं चुना',
//     note: 'स्पष्ट भुगतान स्क्रीनशॉट अपलोड करें (केवल इमेज, अधिकतम 5 MB)।',
//     reference: 'ट्रांजैक्शन ID (वैकल्पिक)',
//     referencePlaceholder: 'ट्रांजैक्शन ID दर्ज करें',
//     confirm: 'मैंने भुगतान कर दिया है और दी गई जानकारी सही है।',
//     submit: 'बुकिंग जमा करें',
//     submitting: 'जमा हो रहा है...',
//     required: 'कृपया भुगतान का स्क्रीनशॉट चुनें।',
//     confirmRequired: 'कृपया घोषणा की पुष्टि करें।',
//     login: 'जारी रखने के लिए दोबारा लॉगिन करें।',
//     imageError: '5 MB से छोटी इमेज चुनें।',
//     pickError: 'इमेज चुनने में समस्या हुई। दोबारा प्रयास करें।',
//     success: 'बुकिंग जमा हुई',
//     successMsg:
//       'आपकी बुकिंग और भुगतान का प्रमाण जमा हो गया है। टीम इसकी जांच करेगी; फिलहाल बुकिंग Pending है।',
//     failed: 'बुकिंग जमा नहीं हो सकी',
//     ok: 'ठीक है',
//     paymentMethod: 'भुगतान का तरीका',
//     amountPrefix: '₹',
//   },
//   mr: {
//     title: 'बुकिंग पूर्ण करा',
//     subtitle: 'रक्कम तपासा आणि पेमेंटचा पुरावा सबमिट करा.',
//     summary: 'बुकिंगचा तपशील',
//     pooja: 'पूजा',
//     package: 'पॅकेज',
//     date: 'तारीख',
//     amount: 'एकूण रक्कम',
//     method: 'पेमेंट पद्धत',
//     bank: 'बँक ट्रान्सफर तपशील',
//     bankName: 'बँक',
//     accountName: 'खातेदाराचे नाव',
//     account: 'खाते क्रमांक',
//     ifsc: 'IFSC',
//     screenshot: 'पेमेंट स्क्रीनशॉट',
//     choose: 'इमेज निवडा',
//     change: 'इमेज बदला',
//     noImage: 'स्क्रीनशॉट निवडलेला नाही',
//     note: 'स्पष्ट पेमेंट स्क्रीनशॉट अपलोड करा (फक्त इमेज, जास्तीत जास्त 5 MB).',
//     reference: 'ट्रान्झॅक्शन ID (पर्यायी)',
//     referencePlaceholder: 'ट्रान्झॅक्शन ID टाका',
//     confirm: 'मी पेमेंट केले आहे आणि दिलेली माहिती योग्य आहे.',
//     submit: 'बुकिंग सबमिट करा',
//     submitting: 'सबमिट होत आहे...',
//     required: 'कृपया पेमेंट स्क्रीनशॉट निवडा.',
//     confirmRequired: 'कृपया घोषणेची पुष्टी करा.',
//     login: 'पुढे जाण्यासाठी पुन्हा लॉगिन करा.',
//     imageError: '5 MB पेक्षा लहान इमेज निवडा.',
//     pickError: 'इमेज निवडता आली नाही. पुन्हा प्रयत्न करा.',
//     success: 'बुकिंग सबमिट झाली',
//     successMsg:
//       'तुमची बुकिंग आणि पेमेंटचा पुरावा सबमिट झाला आहे. टीम तपासणी करेल; सध्या बुकिंग Pending आहे.',
//     failed: 'बुकिंग सबमिट करता आली नाही',
//     ok: 'ठीक आहे',
//     paymentMethod: 'पेमेंट पद्धत',
//     amountPrefix: '₹',
//   },
// } as const;

// const METHODS: PaymentMethod[] = [
//   'Bank Transfer',
//   'Card',
//   'Net Banking',
//   'Wallet',
// ];
// const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

// export default function PaymentScreen({ language, route, navigation }: Props) {
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth();
//   const t = COPY[language] ?? COPY.en;
//   const {
//     selectedPooja,
//     selectedPackage,
//     selectedDate,
//     form,
//     devoteeDetails,
//     addedItems = [],
//     bookingId,
//   } = route.params;

//   const [method, setMethod] = useState<PaymentMethod>('Bank Transfer');
//   const [imageBase64, setImageBase64] = useState('');
//   const [imageUri, setImageUri] = useState('');
//   const [reference, setReference] = useState('');
//   const [confirmed, setConfirmed] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const amount = useMemo(() => {
//     const packageAmount = Number(
//       selectedPackage?.offer_price ??
//         selectedPackage?.price ??
//         selectedPackage?.actual_price ??
//         selectedPooja?.offer_price ??
//         selectedPooja?.price ??
//         0,
//     );
//     const addOnAmount = (Array.isArray(addedItems) ? addedItems : []).reduce(
//       (sum: number, item: any) =>
//         sum + Number(item?.total_price ?? item?.price ?? 0),
//       0,
//     );
//     return Math.max(0, packageAmount + addOnAmount);
//   }, [selectedPackage, selectedPooja, addedItems]);

//   const formatDate = (value: string) => {
//     if (!value) return '-';
//     const date = new Date(`${value.slice(0, 10)}T00:00:00`);
//     return Number.isNaN(date.getTime())
//       ? value
//       : date.toLocaleDateString(
//           language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
//         );
//   };

//   const pickScreenshot = async () => {
//     try {
//       const result: ImagePickerResponse = await launchImageLibrary({
//         mediaType: 'photo',
//         selectionLimit: 1,
//         includeBase64: true,
//         quality: 0.8,
//       });
//       if (result.didCancel) return;
//       if (result.errorCode) {
//         Alert.alert(t.pickError, result.errorMessage || '');
//         return;
//       }
//       const asset = result.assets?.[0];
//       if (!asset?.base64 || !asset.uri) {
//         Alert.alert(t.pickError);
//         return;
//       }
//       if (asset.fileSize && asset.fileSize > MAX_IMAGE_BYTES) {
//         Alert.alert(t.imageError);
//         return;
//       }
//       const mime = asset.type || 'image/jpeg';
//       setImageBase64(`data:${mime};base64,${asset.base64}`);
//       setImageUri(asset.uri);
//     } catch {
//       Alert.alert(t.pickError);
//     }
//   };

//   const submitBooking = async () => {
//     if (!user?.id) {
//       Alert.alert(t.login);
//       return;
//     }
//     if (!imageBase64) {
//       Alert.alert(t.required);
//       return;
//     }
//     if (!confirmed) {
//       Alert.alert(t.confirmRequired);
//       return;
//     }

//     setLoading(true);
//     try {
//       const isVip = Boolean(
//         selectedPooja?.isVip ||
//           selectedPooja?.is_vip ||
//           selectedPooja?.type === 'VIP',
//       );
//       const commonPayload = {
//         booking_id: bookingId,
//         user_id: user.id,
//         name: form?.name || user.name || '',
//         phone: form?.phone || user.mobile_number || '',
//         email: form?.email || user.email || null,
//         package_id: selectedPackage?.package_id ?? null,
//         package_name: selectedPackage?.package_name ?? null,
//         devotees: Number(form?.devotees || devoteeDetails?.length || 1),
//         amount,
//         added_items: addedItems,
//         payment_id: reference.trim() || `PAY_${Date.now()}`,
//         payment_method: method,
//         payment_screenshot: imageBase64,
//         status: 'Pending',
//         form,
//         devotee_details: devoteeDetails,
//       };

//       const payload = isVip
//         ? {
//             ...commonPayload,
//             vip_pooja_id:
//               selectedPooja?.vip_pooja_id ??
//               selectedPooja?.pooja_id ??
//               selectedPooja?.id,
//             vip_pooja_name:
//               selectedPooja?.name ?? selectedPooja?.pooja_name ?? '',
//             pooja_date: selectedDate,
//           }
//         : {
//             ...commonPayload,
//             pooja_id: selectedPooja?.pooja_id ?? selectedPooja?.id,
//             pooja_name: selectedPooja?.name ?? selectedPooja?.pooja_name ?? '',
//             pooja_date: selectedDate,
//           };

//       await api.post(isVip ? '/vip-bookings' : '/bookings', payload);
//       Alert.alert(t.success, t.successMsg, [
//         {
//           text: t.ok,
//           onPress: () =>
//             navigation.replace('BookingSuccess', {
//               bookingId,
//               paymentId: commonPayload.payment_id,
//               amount,
//               selectedPooja,
//               selectedDate,
//               form,
//             }),
//         },
//       ]);
//     } catch (error: any) {
//       const message =
//         error?.response?.data?.message ||
//         error?.response?.data?.error ||
//         error?.message ||
//         t.failed;
//       Alert.alert(t.failed, String(message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const displayPooja =
//     selectedPooja?.name ||
//     selectedPooja?.pooja_name ||
//     selectedPooja?.title ||
//     '-';
//   const displayPackage =
//     selectedPackage?.package_name || selectedPackage?.name || '-';

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <ScrollView
//         contentContainerStyle={[
//           styles.content,
//           { paddingBottom: Math.max(insets.bottom, 20) + 24 },
//         ]}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//       >
//         <Text style={styles.title}>{t.title}</Text>
//         <Text style={styles.subtitle}>{t.subtitle}</Text>

//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>{t.summary}</Text>
//           <InfoRow label={t.pooja} value={displayPooja} />
//           <InfoRow label={t.package} value={displayPackage} />
//           <InfoRow label={t.date} value={formatDate(selectedDate)} />
//           <View style={styles.totalRow}>
//             <Text style={styles.totalLabel}>{t.amount}</Text>
//             <Text style={styles.totalValue}>
//               {t.amountPrefix}
//               {amount.toLocaleString('en-IN')}
//             </Text>
//           </View>
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>{t.method}</Text>
//           <View style={styles.methods}>
//             {METHODS.map(item => (
//               <TouchableOpacity
//                 key={item}
//                 style={[
//                   styles.methodButton,
//                   method === item && styles.methodSelected,
//                 ]}
//                 onPress={() => setMethod(item)}
//                 activeOpacity={0.8}
//               >
//                 <View
//                   style={[
//                     styles.radio,
//                     method === item && styles.radioSelected,
//                   ]}
//                 >
//                   {method === item ? <View style={styles.radioDot} /> : null}
//                 </View>
//                 <Text
//                   style={[
//                     styles.methodText,
//                     method === item && styles.methodTextSelected,
//                   ]}
//                 >
//                   {item}
//                 </Text>
//               </TouchableOpacity>
//             ))}
//           </View>

//           {method === 'Bank Transfer' ? (
//             <View style={styles.bankBox}>
//               <Text style={styles.bankTitle}>{t.bank}</Text>
//               <InfoRow label={t.bankName} value="State Bank of India" />
//               <InfoRow label={t.accountName} value="PUNYAKALP" />
//               <InfoRow label={t.account} value="45445998315" />
//               <InfoRow label={t.ifsc} value="SBIN0015152" />
//             </View>
//           ) : (
//             <Text style={styles.helper}>
//               {language === 'mr'
//                 ? 'या पद्धतीने पेमेंट पूर्ण करा आणि त्याचा स्क्रीनशॉट अपलोड करा.'
//                 : language === 'hi'
//                 ? 'इस तरीके से भुगतान पूरा करें और उसका स्क्रीनशॉट अपलोड करें।'
//                 : 'Complete the payment using this method, then upload its screenshot.'}
//             </Text>
//           )}
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>{t.screenshot} *</Text>
//           <Text style={styles.helper}>{t.note}</Text>
//           {imageUri ? (
//             <Image
//               source={{ uri: imageUri }}
//               style={styles.preview}
//               resizeMode="contain"
//             />
//           ) : (
//             <View style={styles.emptyImage}>
//               <Text style={styles.emptyImageText}>{t.noImage}</Text>
//             </View>
//           )}
//           <TouchableOpacity
//             style={styles.secondaryButton}
//             onPress={pickScreenshot}
//             activeOpacity={0.8}
//           >
//             <Text style={styles.secondaryButtonText}>
//               {imageUri ? t.change : t.choose}
//             </Text>
//           </TouchableOpacity>

//           <Text style={styles.inputLabel}>{t.reference}</Text>
//           <TextInput
//             value={reference}
//             onChangeText={setReference}
//             placeholder={t.referencePlaceholder}
//             placeholderTextColor="#94A3B8"
//             style={styles.input}
//             autoCapitalize="characters"
//           />

//           <TouchableOpacity
//             style={styles.confirmRow}
//             onPress={() => setConfirmed(value => !value)}
//             activeOpacity={0.8}
//           >
//             <View
//               style={[styles.checkbox, confirmed && styles.checkboxChecked]}
//             >
//               {confirmed ? <Text style={styles.checkmark}>✓</Text> : null}
//             </View>
//             <Text style={styles.confirmText}>{t.confirm}</Text>
//           </TouchableOpacity>
//         </View>

//         <TouchableOpacity
//           style={[styles.submitButton, loading && styles.submitDisabled]}
//           onPress={submitBooking}
//           disabled={loading}
//           activeOpacity={0.85}
//         >
//           {loading ? (
//             <ActivityIndicator color="#FFFFFF" />
//           ) : (
//             <Text style={styles.submitText}>{t.submit}</Text>
//           )}
//         </TouchableOpacity>
//         <Text style={styles.pendingNote}>{t.successMsg}</Text>
//       </ScrollView>
//     </View>
//   );
// }

// function InfoRow({ label, value }: { label: string; value: string }) {
//   return (
//     <View style={styles.infoRow}>
//       <Text style={styles.infoLabel}>{label}</Text>
//       <Text style={styles.infoValue}>{String(value || '-')}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: '#F8FAFC' },
//   content: { padding: 20, gap: 16 },
//   title: { fontSize: 25, fontWeight: '800', color: '#172554' },
//   subtitle: { fontSize: 14, color: '#64748B', lineHeight: 21, marginTop: -8 },
//   card: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 18,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//     gap: 12,
//   },
//   sectionTitle: { fontSize: 17, fontWeight: '800', color: '#1E293B' },
//   infoRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     gap: 12,
//   },
//   infoLabel: { color: '#64748B', fontSize: 13, flex: 1 },
//   infoValue: {
//     color: '#1E293B',
//     fontSize: 13,
//     fontWeight: '700',
//     flex: 1.3,
//     textAlign: 'right',
//   },
//   totalRow: {
//     borderTopWidth: 1,
//     borderTopColor: '#E2E8F0',
//     paddingTop: 13,
//     marginTop: 3,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   totalLabel: { color: '#334155', fontSize: 15, fontWeight: '700' },
//   totalValue: { color: '#B45309', fontSize: 22, fontWeight: '900' },
//   methods: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
//   methodButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     borderWidth: 1,
//     borderColor: '#CBD5E1',
//     borderRadius: 12,
//     paddingVertical: 11,
//     paddingHorizontal: 12,
//   },
//   methodSelected: { borderColor: '#B45309', backgroundColor: '#FFFBEB' },
//   radio: {
//     width: 17,
//     height: 17,
//     borderRadius: 9,
//     borderWidth: 1.5,
//     borderColor: '#94A3B8',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   radioSelected: { borderColor: '#B45309' },
//   radioDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#B45309',
//   },
//   methodText: { color: '#475569', fontSize: 12, fontWeight: '600' },
//   methodTextSelected: { color: '#92400E' },
//   bankBox: {
//     backgroundColor: '#FFFBEB',
//     borderRadius: 13,
//     padding: 13,
//     gap: 10,
//     borderWidth: 1,
//     borderColor: '#FDE68A',
//   },
//   bankTitle: {
//     color: '#92400E',
//     fontWeight: '800',
//     fontSize: 14,
//     marginBottom: 2,
//   },
//   helper: { color: '#64748B', fontSize: 12, lineHeight: 18 },
//   emptyImage: {
//     height: 145,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderStyle: 'dashed',
//     borderColor: '#CBD5E1',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#F8FAFC',
//   },
//   emptyImageText: { color: '#94A3B8', fontSize: 13 },
//   preview: {
//     width: '100%',
//     height: 190,
//     borderRadius: 12,
//     backgroundColor: '#F1F5F9',
//   },
//   secondaryButton: {
//     borderWidth: 1,
//     borderColor: '#B45309',
//     borderRadius: 12,
//     padding: 13,
//     alignItems: 'center',
//   },
//   secondaryButtonText: { color: '#92400E', fontWeight: '800', fontSize: 14 },
//   inputLabel: {
//     color: '#334155',
//     fontSize: 13,
//     fontWeight: '700',
//     marginTop: 3,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#CBD5E1',
//     borderRadius: 12,
//     paddingHorizontal: 13,
//     paddingVertical: 12,
//     color: '#0F172A',
//     fontSize: 14,
//   },
//   confirmRow: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     gap: 10,
//     marginTop: 4,
//   },
//   checkbox: {
//     width: 21,
//     height: 21,
//     borderRadius: 6,
//     borderWidth: 1.5,
//     borderColor: '#94A3B8',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   checkboxChecked: { backgroundColor: '#B45309', borderColor: '#B45309' },
//   checkmark: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '900',
//     lineHeight: 17,
//   },
//   confirmText: { color: '#475569', fontSize: 13, lineHeight: 19, flex: 1 },
//   submitButton: {
//     backgroundColor: '#B45309',
//     borderRadius: 14,
//     minHeight: 52,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   submitDisabled: { opacity: 0.65 },
//   submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
//   pendingNote: {
//     color: '#64748B',
//     fontSize: 11,
//     lineHeight: 17,
//     textAlign: 'center',
//     marginTop: -5,
//   },
// });

// import React, { useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import {
//   launchImageLibrary,
//   ImagePickerResponse,
// } from 'react-native-image-picker';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useAuth } from '../../context/AuthContext';
// import api from '../../services/api';
// import { BookingStackParamList } from '../../types/booking.types';
// import { Language } from '../../types/auth.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'Payment'>;

// type PaymentMethod = 'Bank Transfer' | 'Card' | 'Net Banking' | 'Wallet';

// const COPY = {
//   en: {
//     title: 'Complete your booking',
//     subtitle: 'Review the amount and submit your payment proof.',
//     summary: 'Booking summary',
//     pooja: 'Pooja',
//     package: 'Package',
//     date: 'Date',
//     amount: 'Total amount',
//     method: 'Payment method',
//     bank: 'Bank transfer details',
//     bankName: 'Bank',
//     accountName: 'Account name',
//     account: 'Account number',
//     ifsc: 'IFSC',
//     screenshot: 'Payment screenshot',
//     choose: 'Choose image',
//     change: 'Change image',
//     noImage: 'No screenshot selected',
//     note: 'Upload a clear payment screenshot (image only, maximum 5 MB).',
//     reference: 'Payment reference / transaction ID (optional)',
//     referencePlaceholder: 'Enter transaction ID',
//     confirm:
//       'I have completed the payment and the details provided are correct.',
//     submit: 'Submit booking',
//     submitting: 'Submitting...',
//     required: 'Please select a payment screenshot.',
//     confirmRequired: 'Please confirm the payment declaration.',
//     login: 'Please login again to continue.',
//     imageError: 'Please select an image smaller than 5 MB.',
//     pickError: 'Unable to select image. Please try again.',
//     success: 'Booking submitted',
//     successMsg:
//       'Your booking and payment proof have been submitted. The team will verify them; your booking is currently pending.',
//     failed: 'Unable to submit booking',
//     ok: 'OK',
//     paymentMethod: 'Payment method',
//     amountPrefix: '₹',
//   },
//   hi: {
//     title: 'बुकिंग पूरी करें',
//     subtitle: 'राशि जांचें और भुगतान का प्रमाण जमा करें।',
//     summary: 'बुकिंग विवरण',
//     pooja: 'पूजा',
//     package: 'पैकेज',
//     date: 'तारीख',
//     amount: 'कुल राशि',
//     method: 'भुगतान का तरीका',
//     bank: 'बैंक ट्रांसफर विवरण',
//     bankName: 'बैंक',
//     accountName: 'खाताधारक का नाम',
//     account: 'खाता नंबर',
//     ifsc: 'IFSC',
//     screenshot: 'भुगतान का स्क्रीनशॉट',
//     choose: 'इमेज चुनें',
//     change: 'इमेज बदलें',
//     noImage: 'कोई स्क्रीनशॉट नहीं चुना',
//     note: 'स्पष्ट भुगतान स्क्रीनशॉट अपलोड करें (केवल इमेज, अधिकतम 5 MB)।',
//     reference: 'ट्रांजैक्शन ID (वैकल्पिक)',
//     referencePlaceholder: 'ट्रांजैक्शन ID दर्ज करें',
//     confirm: 'मैंने भुगतान कर दिया है और दी गई जानकारी सही है।',
//     submit: 'बुकिंग जमा करें',
//     submitting: 'जमा हो रहा है...',
//     required: 'कृपया भुगतान का स्क्रीनशॉट चुनें।',
//     confirmRequired: 'कृपया घोषणा की पुष्टि करें।',
//     login: 'जारी रखने के लिए दोबारा लॉगिन करें।',
//     imageError: '5 MB से छोटी इमेज चुनें।',
//     pickError: 'इमेज चुनने में समस्या हुई। दोबारा प्रयास करें।',
//     success: 'बुकिंग जमा हुई',
//     successMsg:
//       'आपकी बुकिंग और भुगतान का प्रमाण जमा हो गया है। टीम इसकी जांच करेगी; फिलहाल बुकिंग Pending है।',
//     failed: 'बुकिंग जमा नहीं हो सकी',
//     ok: 'ठीक है',
//     paymentMethod: 'भुगतान का तरीका',
//     amountPrefix: '₹',
//   },
//   mr: {
//     title: 'बुकिंग पूर्ण करा',
//     subtitle: 'रक्कम तपासा आणि पेमेंटचा पुरावा सबमिट करा.',
//     summary: 'बुकिंगचा तपशील',
//     pooja: 'पूजा',
//     package: 'पॅकेज',
//     date: 'तारीख',
//     amount: 'एकूण रक्कम',
//     method: 'पेमेंट पद्धत',
//     bank: 'बँक ट्रान्सफर तपशील',
//     bankName: 'बँक',
//     accountName: 'खातेदाराचे नाव',
//     account: 'खाते क्रमांक',
//     ifsc: 'IFSC',
//     screenshot: 'पेमेंट स्क्रीनशॉट',
//     choose: 'इमेज निवडा',
//     change: 'इमेज बदला',
//     noImage: 'स्क्रीनशॉट निवडलेला नाही',
//     note: 'स्पष्ट पेमेंट स्क्रीनशॉट अपलोड करा (फक्त इमेज, जास्तीत जास्त 5 MB).',
//     reference: 'ट्रान्झॅक्शन ID (पर्यायी)',
//     referencePlaceholder: 'ट्रान्झॅक्शन ID टाका',
//     confirm: 'मी पेमेंट केले आहे आणि दिलेली माहिती योग्य आहे.',
//     submit: 'बुकिंग सबमिट करा',
//     submitting: 'सबमिट होत आहे...',
//     required: 'कृपया पेमेंट स्क्रीनशॉट निवडा.',
//     confirmRequired: 'कृपया घोषणेची पुष्टी करा.',
//     login: 'पुढे जाण्यासाठी पुन्हा लॉगिन करा.',
//     imageError: '5 MB पेक्षा लहान इमेज निवडा.',
//     pickError: 'इमेज निवडता आली नाही. पुन्हा प्रयत्न करा.',
//     success: 'बुकिंग सबमिट झाली',
//     successMsg:
//       'तुमची बुकिंग आणि पेमेंटचा पुरावा सबमिट झाला आहे. टीम तपासणी करेल; सध्या बुकिंग Pending आहे.',
//     failed: 'बुकिंग सबमिट करता आली नाही',
//     ok: 'ठीक आहे',
//     paymentMethod: 'पेमेंट पद्धत',
//     amountPrefix: '₹',
//   },
// } as const;

// const METHODS: PaymentMethod[] = [
//   'Bank Transfer',
//   'Card',
//   'Net Banking',
//   'Wallet',
// ];
// const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

// export default function PaymentScreen({ language, route, navigation }: Props) {
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth();
//   const t = COPY[language] ?? COPY.en;
//   const {
//     selectedPooja,
//     selectedPackage,
//     selectedDate,
//     form,
//     devoteeDetails,
//     addedItems = [],
//     bookingId,
//   } = route.params;

//   const [method, setMethod] = useState<PaymentMethod>('Bank Transfer');
//   const [imageBase64, setImageBase64] = useState('');
//   const [imageUri, setImageUri] = useState('');
//   const [reference, setReference] = useState('');
//   const [confirmed, setConfirmed] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const amount = useMemo(() => {
//     const packageAmount = Number(
//       selectedPackage?.offer_price ??
//         selectedPackage?.price ??
//         selectedPackage?.actual_price ??
//         selectedPooja?.offer_price ??
//         selectedPooja?.price ??
//         0,
//     );
//     const addOnAmount = (Array.isArray(addedItems) ? addedItems : []).reduce(
//       (sum: number, item: any) =>
//         sum + Number(item?.total_price ?? item?.price ?? 0),
//       0,
//     );
//     return Math.max(0, packageAmount + addOnAmount);
//   }, [selectedPackage, selectedPooja, addedItems]);

//   const formatDate = (value: string) => {
//     if (!value) return '-';
//     const date = new Date(`${value.slice(0, 10)}T00:00:00`);
//     return Number.isNaN(date.getTime())
//       ? value
//       : date.toLocaleDateString(
//           language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
//         );
//   };

//   const pickScreenshot = async () => {
//     try {
//       const result: ImagePickerResponse = await launchImageLibrary({
//         mediaType: 'photo',
//         selectionLimit: 1,
//         includeBase64: true,
//         quality: 0.8,
//       });
//       if (result.didCancel) return;
//       if (result.errorCode) {
//         Alert.alert(t.pickError, result.errorMessage || '');
//         return;
//       }
//       const asset = result.assets?.[0];
//       if (!asset?.base64 || !asset.uri) {
//         Alert.alert(t.pickError);
//         return;
//       }
//       if (asset.fileSize && asset.fileSize > MAX_IMAGE_BYTES) {
//         Alert.alert(t.imageError);
//         return;
//       }
//       const mime = asset.type || 'image/jpeg';
//       setImageBase64(`data:${mime};base64,${asset.base64}`);
//       setImageUri(asset.uri);
//     } catch {
//       Alert.alert(t.pickError);
//     }
//   };

//   const submitBooking = async () => {
//     if (!user?.id) {
//       Alert.alert(t.login);
//       return;
//     }
//     if (!imageBase64) {
//       Alert.alert(t.required);
//       return;
//     }
//     if (!confirmed) {
//       Alert.alert(t.confirmRequired);
//       return;
//     }

//     setLoading(true);
//     try {
//       const isVip = Boolean(
//         selectedPooja?.isVip ||
//           selectedPooja?.is_vip ||
//           selectedPooja?.type === 'VIP',
//       );
//       const commonPayload = {
//         booking_id: bookingId,
//         user_id: user.id,
//         name: form?.name || user.name || '',
//         phone: form?.phone || user.mobile_number || '',
//         email: form?.email || user.email || null,
//         package_id: selectedPackage?.package_id ?? null,
//         package_name: selectedPackage?.package_name ?? null,
//         devotees: Number(form?.devotees || devoteeDetails?.length || 1),
//         amount,
//         added_items: addedItems,
//         payment_id: reference.trim() || `PAY_${Date.now()}`,
//         payment_method: method,
//         payment_screenshot: imageBase64,
//         status: 'Pending',
//         form,
//         devotee_details: devoteeDetails,
//       };

//       const payload = isVip
//         ? {
//             ...commonPayload,
//             vip_pooja_id:
//               selectedPooja?.vip_pooja_id ??
//               selectedPooja?.pooja_id ??
//               selectedPooja?.id,
//             vip_pooja_name:
//               selectedPooja?.name ?? selectedPooja?.pooja_name ?? '',
//             pooja_date: selectedDate,
//           }
//         : {
//             ...commonPayload,
//             pooja_id: selectedPooja?.pooja_id ?? selectedPooja?.id,
//             pooja_name: selectedPooja?.name ?? selectedPooja?.pooja_name ?? '',
//             pooja_date: selectedDate,
//           };

//       await api.post(isVip ? '/vip-bookings' : '/bookings', payload);
//       Alert.alert(t.success, t.successMsg, [
//         {
//           text: t.ok,
//           onPress: () =>
//             navigation.replace('BookingSuccess', {
//               bookingId,
//               paymentId: commonPayload.payment_id,
//               amount,
//               selectedPooja,
//               selectedDate,
//               form,
//             }),
//         },
//       ]);
//     } catch (error: any) {
//       const message =
//         error?.response?.data?.message ||
//         error?.response?.data?.error ||
//         error?.message ||
//         t.failed;
//       Alert.alert(t.failed, String(message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const displayPooja =
//     selectedPooja?.name ||
//     selectedPooja?.pooja_name ||
//     selectedPooja?.title ||
//     '-';
//   const displayPackage =
//     selectedPackage?.package_name || selectedPackage?.name || '-';

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <ScrollView
//         contentContainerStyle={[
//           styles.content,
//           { paddingBottom: Math.max(insets.bottom, 20) + 24 },
//         ]}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//       >
//         <Text style={styles.title}>{t.title}</Text>
//         <Text style={styles.subtitle}>{t.subtitle}</Text>

//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>{t.summary}</Text>
//           <InfoRow label={t.pooja} value={displayPooja} />
//           <InfoRow label={t.package} value={displayPackage} />
//           <InfoRow label={t.date} value={formatDate(selectedDate)} />
//           <View style={styles.totalRow}>
//             <Text style={styles.totalLabel}>{t.amount}</Text>
//             <Text style={styles.totalValue}>
//               {t.amountPrefix}
//               {amount.toLocaleString('en-IN')}
//             </Text>
//           </View>
//         </View>

//         {user?.id ? (
//           <>
//             <View style={styles.card}>
//               <Text style={styles.sectionTitle}>{t.method}</Text>
//               <View style={styles.methods}>
//                 {METHODS.map(item => (
//                   <TouchableOpacity
//                     key={item}
//                     style={[
//                       styles.methodButton,
//                       method === item && styles.methodSelected,
//                     ]}
//                     onPress={() => setMethod(item)}
//                     activeOpacity={0.8}
//                   >
//                     <View
//                       style={[
//                         styles.radio,
//                         method === item && styles.radioSelected,
//                       ]}
//                     >
//                       {method === item ? (
//                         <View style={styles.radioDot} />
//                       ) : null}
//                     </View>
//                     <Text
//                       style={[
//                         styles.methodText,
//                         method === item && styles.methodTextSelected,
//                       ]}
//                     >
//                       {item}
//                     </Text>
//                   </TouchableOpacity>
//                 ))}
//               </View>

//               {method === 'Bank Transfer' ? (
//                 <View style={styles.bankBox}>
//                   <Text style={styles.bankTitle}>{t.bank}</Text>
//                   <InfoRow label={t.bankName} value="State Bank of India" />
//                   <InfoRow label={t.accountName} value="PUNYAKALP" />
//                   <InfoRow label={t.account} value="45445998315" />
//                   <InfoRow label={t.ifsc} value="SBIN0015152" />
//                 </View>
//               ) : (
//                 <Text style={styles.helper}>
//                   {language === 'mr'
//                     ? 'या पद्धतीने पेमेंट पूर्ण करा आणि त्याचा स्क्रीनशॉट अपलोड करा.'
//                     : language === 'hi'
//                     ? 'इस तरीके से भुगतान पूरा करें और उसका स्क्रीनशॉट अपलोड करें।'
//                     : 'Complete the payment using this method, then upload its screenshot.'}
//                 </Text>
//               )}
//             </View>

//             <View style={styles.card}>
//               <Text style={styles.sectionTitle}>{t.screenshot} *</Text>
//               <Text style={styles.helper}>{t.note}</Text>
//               {imageUri ? (
//                 <Image
//                   source={{ uri: imageUri }}
//                   style={styles.preview}
//                   resizeMode="contain"
//                 />
//               ) : (
//                 <View style={styles.emptyImage}>
//                   <Text style={styles.emptyImageText}>{t.noImage}</Text>
//                 </View>
//               )}
//               <TouchableOpacity
//                 style={styles.secondaryButton}
//                 onPress={pickScreenshot}
//                 activeOpacity={0.8}
//               >
//                 <Text style={styles.secondaryButtonText}>
//                   {imageUri ? t.change : t.choose}
//                 </Text>
//               </TouchableOpacity>

//               <Text style={styles.inputLabel}>{t.reference}</Text>
//               <TextInput
//                 value={reference}
//                 onChangeText={setReference}
//                 placeholder={t.referencePlaceholder}
//                 placeholderTextColor="#94A3B8"
//                 style={styles.input}
//                 autoCapitalize="characters"
//               />

//               <TouchableOpacity
//                 style={styles.confirmRow}
//                 onPress={() => setConfirmed(value => !value)}
//                 activeOpacity={0.8}
//               >
//                 <View
//                   style={[styles.checkbox, confirmed && styles.checkboxChecked]}
//                 >
//                   {confirmed ? <Text style={styles.checkmark}>✓</Text> : null}
//                 </View>
//                 <Text style={styles.confirmText}>{t.confirm}</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity
//               style={[styles.submitButton, loading && styles.submitDisabled]}
//               onPress={submitBooking}
//               disabled={loading}
//               activeOpacity={0.85}
//             >
//               {loading ? (
//                 <ActivityIndicator color="#FFFFFF" />
//               ) : (
//                 <Text style={styles.submitText}>{t.submit}</Text>
//               )}
//             </TouchableOpacity>
//             <Text style={styles.pendingNote}>{t.successMsg}</Text>
//           </>
//         ) : (
//           <View style={styles.loginGateCard}>
//             <Text style={styles.loginGateIcon}>ॐ</Text>
//             <Text style={styles.loginGateTitle}>
//               {language === 'mr'
//                 ? 'बुकिंग सुरू ठेवण्यासाठी लॉगिन करा'
//                 : language === 'hi'
//                 ? 'बुकिंग जारी रखने के लिए लॉगिन करें'
//                 : 'Login required to continue'}
//             </Text>
//             <Text style={styles.loginGateText}>
//               {language === 'mr'
//                 ? 'तुमची पूजा, पॅकेज, तारीख आणि भक्तांची माहिती सुरक्षित आहे. लॉगिन किंवा नवीन खाते तयार केल्यानंतर तुम्ही याच पेमेंट स्क्रीनवर परत याल.'
//                 : language === 'hi'
//                 ? 'आपकी पूजा, पैकेज, तारीख और भक्तों की जानकारी सुरक्षित है। लॉगिन या नया अकाउंट बनाने के बाद आप इसी पेमेंट स्क्रीन पर वापस आएंगे।'
//                 : 'Your pooja, package, date and devotee details are saved on this screen. Login or create an account to continue; you will return here after login.'}
//             </Text>
//             <TouchableOpacity
//               style={styles.loginGateButton}
//               onPress={() => navigation.navigate('AuthLogin' as never)}
//               activeOpacity={0.85}
//             >
//               <Text style={styles.loginGateButtonText}>
//                 {language === 'mr'
//                   ? 'लॉगिन / नोंदणी करा'
//                   : language === 'hi'
//                   ? 'लॉगिन / रजिस्टर करें'
//                   : 'Login / Register'}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       </ScrollView>
//     </View>
//   );
// }

// function InfoRow({ label, value }: { label: string; value: string }) {
//   return (
//     <View style={styles.infoRow}>
//       <Text style={styles.infoLabel}>{label}</Text>
//       <Text style={styles.infoValue}>{String(value || '-')}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: '#F8FAFC' },
//   content: { padding: 20, gap: 16 },
//   title: { fontSize: 25, fontWeight: '800', color: '#172554' },
//   subtitle: { fontSize: 14, color: '#64748B', lineHeight: 21, marginTop: -8 },
//   card: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 18,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: '#E2E8F0',
//     gap: 12,
//   },
//   sectionTitle: { fontSize: 17, fontWeight: '800', color: '#1E293B' },
//   infoRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     gap: 12,
//   },
//   infoLabel: { color: '#64748B', fontSize: 13, flex: 1 },
//   infoValue: {
//     color: '#1E293B',
//     fontSize: 13,
//     fontWeight: '700',
//     flex: 1.3,
//     textAlign: 'right',
//   },
//   totalRow: {
//     borderTopWidth: 1,
//     borderTopColor: '#E2E8F0',
//     paddingTop: 13,
//     marginTop: 3,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   totalLabel: { color: '#334155', fontSize: 15, fontWeight: '700' },
//   totalValue: { color: '#B45309', fontSize: 22, fontWeight: '900' },
//   methods: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
//   methodButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     borderWidth: 1,
//     borderColor: '#CBD5E1',
//     borderRadius: 12,
//     paddingVertical: 11,
//     paddingHorizontal: 12,
//   },
//   methodSelected: { borderColor: '#B45309', backgroundColor: '#FFFBEB' },
//   radio: {
//     width: 17,
//     height: 17,
//     borderRadius: 9,
//     borderWidth: 1.5,
//     borderColor: '#94A3B8',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   radioSelected: { borderColor: '#B45309' },
//   radioDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#B45309',
//   },
//   methodText: { color: '#475569', fontSize: 12, fontWeight: '600' },
//   methodTextSelected: { color: '#92400E' },
//   bankBox: {
//     backgroundColor: '#FFFBEB',
//     borderRadius: 13,
//     padding: 13,
//     gap: 10,
//     borderWidth: 1,
//     borderColor: '#FDE68A',
//   },
//   bankTitle: {
//     color: '#92400E',
//     fontWeight: '800',
//     fontSize: 14,
//     marginBottom: 2,
//   },
//   helper: { color: '#64748B', fontSize: 12, lineHeight: 18 },
//   emptyImage: {
//     height: 145,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderStyle: 'dashed',
//     borderColor: '#CBD5E1',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#F8FAFC',
//   },
//   emptyImageText: { color: '#94A3B8', fontSize: 13 },
//   preview: {
//     width: '100%',
//     height: 190,
//     borderRadius: 12,
//     backgroundColor: '#F1F5F9',
//   },
//   secondaryButton: {
//     borderWidth: 1,
//     borderColor: '#B45309',
//     borderRadius: 12,
//     padding: 13,
//     alignItems: 'center',
//   },
//   secondaryButtonText: { color: '#92400E', fontWeight: '800', fontSize: 14 },
//   inputLabel: {
//     color: '#334155',
//     fontSize: 13,
//     fontWeight: '700',
//     marginTop: 3,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#CBD5E1',
//     borderRadius: 12,
//     paddingHorizontal: 13,
//     paddingVertical: 12,
//     color: '#0F172A',
//     fontSize: 14,
//   },
//   confirmRow: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     gap: 10,
//     marginTop: 4,
//   },
//   checkbox: {
//     width: 21,
//     height: 21,
//     borderRadius: 6,
//     borderWidth: 1.5,
//     borderColor: '#94A3B8',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   checkboxChecked: { backgroundColor: '#B45309', borderColor: '#B45309' },
//   checkmark: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '900',
//     lineHeight: 17,
//   },
//   confirmText: { color: '#475569', fontSize: 13, lineHeight: 19, flex: 1 },
//   submitButton: {
//     backgroundColor: '#B45309',
//     borderRadius: 14,
//     minHeight: 52,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   submitDisabled: { opacity: 0.65 },
//   submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '800' },
//   pendingNote: {
//     color: '#64748B',
//     fontSize: 11,
//     lineHeight: 17,
//     textAlign: 'center',
//     marginTop: -5,
//   },
//   loginGateCard: {
//     backgroundColor: '#FFFBF7',
//     borderRadius: 18,
//     padding: 22,
//     borderWidth: 1,
//     borderColor: '#E9CDBB',
//     alignItems: 'center',
//     gap: 12,
//   },
//   loginGateIcon: {
//     color: '#C8960C',
//     fontSize: 38,
//     fontWeight: '800',
//   },
//   loginGateTitle: {
//     color: '#3D0C02',
//     fontSize: 19,
//     fontWeight: '900',
//     textAlign: 'center',
//   },
//   loginGateText: {
//     color: '#80675B',
//     fontSize: 13,
//     lineHeight: 20,
//     textAlign: 'center',
//   },
//   loginGateButton: {
//     width: '100%',
//     minHeight: 50,
//     backgroundColor: '#8B1A1A',
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 5,
//   },
//   loginGateButtonText: {
//     color: '#FFFFFF',
//     fontSize: 15,
//     fontWeight: '800',
//   },
// });

// import React, { useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   Image,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   View,
// } from 'react-native';
// import { NativeStackScreenProps } from '@react-navigation/native-stack';
// import {
//   launchImageLibrary,
//   ImagePickerResponse,
// } from 'react-native-image-picker';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useAuth } from '../../context/AuthContext';
// import AppHeader from '../../components/common/AppHeader';
// import api from '../../services/api';
// import { BookingStackParamList } from '../../types/booking.types';
// import { Language } from '../../types/auth.types';

// type Props = {
//   language: Language;
// } & NativeStackScreenProps<BookingStackParamList, 'Payment'>;

// type PaymentMethod = 'Bank Transfer' | 'Card' | 'Net Banking' | 'Wallet';

// const COPY = {
//   en: {
//     title: 'Complete your booking',
//     subtitle: 'Review the amount and submit your payment proof.',
//     summary: 'Booking summary',
//     pooja: 'Pooja',
//     package: 'Package',
//     date: 'Date',
//     amount: 'Total amount',
//     method: 'Payment method',
//     bank: 'Bank transfer details',
//     bankName: 'Bank',
//     accountName: 'Account name',
//     account: 'Account number',
//     ifsc: 'IFSC',
//     screenshot: 'Payment screenshot',
//     choose: 'Choose image',
//     change: 'Change image',
//     noImage: 'No screenshot selected',
//     note: 'Upload a clear payment screenshot (image only, maximum 5 MB).',
//     reference: 'Payment reference / transaction ID (optional)',
//     referencePlaceholder: 'Enter transaction ID',
//     confirm:
//       'I have completed the payment and the details provided are correct.',
//     submit: 'Submit booking',
//     submitting: 'Submitting...',
//     required: 'Please select a payment screenshot.',
//     confirmRequired: 'Please confirm the payment declaration.',
//     login: 'Please login again to continue.',
//     imageError: 'Please select an image smaller than 5 MB.',
//     pickError: 'Unable to select image. Please try again.',
//     success: 'Booking submitted',
//     successMsg:
//       'Your booking and payment proof have been submitted. The team will verify them; your booking is currently pending.',
//     failed: 'Unable to submit booking',
//     ok: 'OK',
//     paymentMethod: 'Payment method',
//     amountPrefix: '₹',
//   },
//   hi: {
//     title: 'बुकिंग पूरी करें',
//     subtitle: 'राशि जांचें और भुगतान का प्रमाण जमा करें।',
//     summary: 'बुकिंग विवरण',
//     pooja: 'पूजा',
//     package: 'पैकेज',
//     date: 'तारीख',
//     amount: 'कुल राशि',
//     method: 'भुगतान का तरीका',
//     bank: 'बैंक ट्रांसफर विवरण',
//     bankName: 'बैंक',
//     accountName: 'खाताधारक का नाम',
//     account: 'खाता नंबर',
//     ifsc: 'IFSC',
//     screenshot: 'भुगतान का स्क्रीनशॉट',
//     choose: 'इमेज चुनें',
//     change: 'इमेज बदलें',
//     noImage: 'कोई स्क्रीनशॉट नहीं चुना',
//     note: 'स्पष्ट भुगतान स्क्रीनशॉट अपलोड करें (केवल इमेज, अधिकतम 5 MB)।',
//     reference: 'ट्रांजैक्शन ID (वैकल्पिक)',
//     referencePlaceholder: 'ट्रांजैक्शन ID दर्ज करें',
//     confirm: 'मैंने भुगतान कर दिया है और दी गई जानकारी सही है।',
//     submit: 'बुकिंग जमा करें',
//     submitting: 'जमा हो रहा है...',
//     required: 'कृपया भुगतान का स्क्रीनशॉट चुनें।',
//     confirmRequired: 'कृपया घोषणा की पुष्टि करें।',
//     login: 'जारी रखने के लिए दोबारा लॉगिन करें।',
//     imageError: '5 MB से छोटी इमेज चुनें।',
//     pickError: 'इमेज चुनने में समस्या हुई। दोबारा प्रयास करें।',
//     success: 'बुकिंग जमा हुई',
//     successMsg:
//       'आपकी बुकिंग और भुगतान का प्रमाण जमा हो गया है। टीम इसकी जांच करेगी; फिलहाल बुकिंग Pending है।',
//     failed: 'बुकिंग जमा नहीं हो सकी',
//     ok: 'ठीक है',
//     paymentMethod: 'भुगतान का तरीका',
//     amountPrefix: '₹',
//   },
//   mr: {
//     title: 'बुकिंग पूर्ण करा',
//     subtitle: 'रक्कम तपासा आणि पेमेंटचा पुरावा सबमिट करा.',
//     summary: 'बुकिंगचा तपशील',
//     pooja: 'पूजा',
//     package: 'पॅकेज',
//     date: 'तारीख',
//     amount: 'एकूण रक्कम',
//     method: 'पेमेंट पद्धत',
//     bank: 'बँक ट्रान्सफर तपशील',
//     bankName: 'बँक',
//     accountName: 'खातेदाराचे नाव',
//     account: 'खाते क्रमांक',
//     ifsc: 'IFSC',
//     screenshot: 'पेमेंट स्क्रीनशॉट',
//     choose: 'इमेज निवडा',
//     change: 'इमेज बदला',
//     noImage: 'स्क्रीनशॉट निवडलेला नाही',
//     note: 'स्पष्ट पेमेंट स्क्रीनशॉट अपलोड करा (फक्त इमेज, जास्तीत जास्त 5 MB).',
//     reference: 'ट्रान्झॅक्शन ID (पर्यायी)',
//     referencePlaceholder: 'ट्रान्झॅक्शन ID टाका',
//     confirm: 'मी पेमेंट केले आहे आणि दिलेली माहिती योग्य आहे.',
//     submit: 'बुकिंग सबमिट करा',
//     submitting: 'सबमिट होत आहे...',
//     required: 'कृपया पेमेंट स्क्रीनशॉट निवडा.',
//     confirmRequired: 'कृपया घोषणेची पुष्टी करा.',
//     login: 'पुढे जाण्यासाठी पुन्हा लॉगिन करा.',
//     imageError: '5 MB पेक्षा लहान इमेज निवडा.',
//     pickError: 'इमेज निवडता आली नाही. पुन्हा प्रयत्न करा.',
//     success: 'बुकिंग सबमिट झाली',
//     successMsg:
//       'तुमची बुकिंग आणि पेमेंटचा पुरावा सबमिट झाला आहे. टीम तपासणी करेल; सध्या बुकिंग Pending आहे.',
//     failed: 'बुकिंग सबमिट करता आली नाही',
//     ok: 'ठीक आहे',
//     paymentMethod: 'पेमेंट पद्धत',
//     amountPrefix: '₹',
//   },
// } as const;

// const METHODS: PaymentMethod[] = [
//   'Bank Transfer',
//   'Card',
//   'Net Banking',
//   'Wallet',
// ];
// const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

// export default function PaymentScreen({ language, route, navigation }: Props) {
//   const insets = useSafeAreaInsets();
//   const { user } = useAuth();
//   const t = COPY[language] ?? COPY.en;

//   // Open the root auth flow without removing the current booking stack.
//   // After login, closing Auth returns the user to this same Payment screen.
//   const openLogin = () => {
//     const rootNavigation: any =
//       navigation.getParent()?.getParent() ?? navigation.getParent();

//     if (rootNavigation?.navigate) {
//       rootNavigation.navigate('Auth', {
//         screen: 'Login',
//         params: { returnTo: 'Payment' },
//       });
//       return;
//     }

//     (navigation as any).navigate('Auth', {
//       screen: 'Login',
//       params: { returnTo: 'Payment' },
//     });
//   };
//   const {
//     selectedPooja,
//     selectedPackage,
//     selectedDate,
//     form,
//     devoteeDetails,
//     addedItems = [],
//     bookingId,
//   } = route.params;

//   const [method, setMethod] = useState<PaymentMethod>('Bank Transfer');
//   const [imageBase64, setImageBase64] = useState('');
//   const [imageUri, setImageUri] = useState('');
//   const [reference, setReference] = useState('');
//   const [confirmed, setConfirmed] = useState(false);
//   const [loading, setLoading] = useState(false);

//   const amount = useMemo(() => {
//     const packageAmount = Number(
//       selectedPackage?.offer_price ??
//         selectedPackage?.price ??
//         selectedPackage?.actual_price ??
//         selectedPooja?.offer_price ??
//         selectedPooja?.price ??
//         0,
//     );
//     const addOnAmount = (Array.isArray(addedItems) ? addedItems : []).reduce(
//       (sum: number, item: any) =>
//         sum + Number(item?.total_price ?? item?.price ?? 0),
//       0,
//     );
//     return Math.max(0, packageAmount + addOnAmount);
//   }, [selectedPackage, selectedPooja, addedItems]);

//   const formatDate = (value: string) => {
//     if (!value) return '-';
//     const date = new Date(`${value.slice(0, 10)}T00:00:00`);
//     return Number.isNaN(date.getTime())
//       ? value
//       : date.toLocaleDateString(
//           language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
//         );
//   };

//   const pickScreenshot = async () => {
//     try {
//       const result: ImagePickerResponse = await launchImageLibrary({
//         mediaType: 'photo',
//         selectionLimit: 1,
//         includeBase64: true,
//         quality: 0.8,
//       });
//       if (result.didCancel) return;
//       if (result.errorCode) {
//         Alert.alert(t.pickError, result.errorMessage || '');
//         return;
//       }
//       const asset = result.assets?.[0];
//       if (!asset?.base64 || !asset.uri) {
//         Alert.alert(t.pickError);
//         return;
//       }
//       if (asset.fileSize && asset.fileSize > MAX_IMAGE_BYTES) {
//         Alert.alert(t.imageError);
//         return;
//       }
//       const mime = asset.type || 'image/jpeg';
//       setImageBase64(`data:${mime};base64,${asset.base64}`);
//       setImageUri(asset.uri);
//     } catch {
//       Alert.alert(t.pickError);
//     }
//   };

//   const submitBooking = async () => {
//     if (!user?.id) {
//       Alert.alert(t.login);
//       return;
//     }
//     if (!imageBase64) {
//       Alert.alert(t.required);
//       return;
//     }
//     if (!confirmed) {
//       Alert.alert(t.confirmRequired);
//       return;
//     }

//     setLoading(true);
//     try {
//       const isVip = Boolean(
//         selectedPooja?.isVip ||
//           selectedPooja?.is_vip ||
//           selectedPooja?.type === 'VIP',
//       );
//       const commonPayload = {
//         booking_id: bookingId,
//         user_id: user.id,
//         name: form?.name || user.name || '',
//         phone: form?.phone || user.mobile_number || '',
//         email: form?.email || user.email || null,
//         package_id: selectedPackage?.package_id ?? null,
//         package_name: selectedPackage?.package_name ?? null,
//         devotees: Number(form?.devotees || devoteeDetails?.length || 1),
//         amount,
//         added_items: addedItems,
//         payment_id: reference.trim() || `PAY_${Date.now()}`,
//         payment_method: method,
//         payment_screenshot: imageBase64,
//         status: 'Pending',
//         form,
//         devotee_details: devoteeDetails,
//       };

//       const payload = isVip
//         ? {
//             ...commonPayload,
//             vip_pooja_id:
//               selectedPooja?.vip_pooja_id ??
//               selectedPooja?.pooja_id ??
//               selectedPooja?.id,
//             vip_pooja_name:
//               selectedPooja?.name ?? selectedPooja?.pooja_name ?? '',
//             pooja_date: selectedDate,
//           }
//         : {
//             ...commonPayload,
//             pooja_id: selectedPooja?.pooja_id ?? selectedPooja?.id,
//             pooja_name: selectedPooja?.name ?? selectedPooja?.pooja_name ?? '',
//             pooja_date: selectedDate,
//           };

//       await api.post(isVip ? '/vip-bookings' : '/bookings', payload);
//       Alert.alert(t.success, t.successMsg, [
//         {
//           text: t.ok,
//           onPress: () =>
//             navigation.replace('BookingSuccess', {
//               bookingId,
//               paymentId: commonPayload.payment_id,
//               amount,
//               selectedPooja,
//               selectedDate,
//               form,
//             }),
//         },
//       ]);
//     } catch (error: any) {
//       const message =
//         error?.response?.data?.message ||
//         error?.response?.data?.error ||
//         error?.message ||
//         t.failed;
//       Alert.alert(t.failed, String(message));
//     } finally {
//       setLoading(false);
//     }
//   };

//   const displayPooja =
//     selectedPooja?.name ||
//     selectedPooja?.pooja_name ||
//     selectedPooja?.title ||
//     '-';
//   const displayPackage =
//     selectedPackage?.package_name || selectedPackage?.name || '-';

//   return (
//     <View style={[styles.screen, { paddingTop: insets.top }]}>
//       <StatusBar barStyle="dark-content" />
//       <AppHeader
//         isLoggedIn={!!user}
//         onMenuPress={() => navigation.goBack()}
//         showBackButton
//         onBackPress={() => navigation.goBack()}
//         onLoginPress={openLogin}
//         onProfilePress={() => navigation.navigate('Profile' as never)}
//         onBrandPress={() => navigation.popToTop()}
//       />
//       <ScrollView
//         contentContainerStyle={[
//           styles.content,
//           { paddingBottom: Math.max(insets.bottom, 20) + 24 },
//         ]}
//         keyboardShouldPersistTaps="handled"
//         showsVerticalScrollIndicator={false}
//       >
//         <Text style={styles.title}>{t.title}</Text>
//         <Text style={styles.subtitle}>{t.subtitle}</Text>

//         <View style={styles.card}>
//           <Text style={styles.sectionTitle}>{t.summary}</Text>
//           <InfoRow label={t.pooja} value={displayPooja} />
//           <InfoRow label={t.package} value={displayPackage} />
//           <InfoRow label={t.date} value={formatDate(selectedDate)} />
//           <View style={styles.totalRow}>
//             <Text style={styles.totalLabel}>{t.amount}</Text>
//             <Text style={styles.totalValue}>
//               {t.amountPrefix}
//               {amount.toLocaleString('en-IN')}
//             </Text>
//           </View>
//         </View>

//         {user?.id ? (
//           <>
//             <View style={styles.card}>
//               <Text style={styles.sectionTitle}>{t.method}</Text>
//               <View style={styles.methods}>
//                 {METHODS.map(item => (
//                   <TouchableOpacity
//                     key={item}
//                     style={[
//                       styles.methodButton,
//                       method === item && styles.methodSelected,
//                     ]}
//                     onPress={() => setMethod(item)}
//                     activeOpacity={0.8}
//                   >
//                     <View
//                       style={[
//                         styles.radio,
//                         method === item && styles.radioSelected,
//                       ]}
//                     >
//                       {method === item ? (
//                         <View style={styles.radioDot} />
//                       ) : null}
//                     </View>
//                     <Text
//                       style={[
//                         styles.methodText,
//                         method === item && styles.methodTextSelected,
//                       ]}
//                     >
//                       {item}
//                     </Text>
//                   </TouchableOpacity>
//                 ))}
//               </View>

//               {method === 'Bank Transfer' ? (
//                 <View style={styles.bankBox}>
//                   <Text style={styles.bankTitle}>{t.bank}</Text>
//                   <InfoRow label={t.bankName} value="State Bank of India" />
//                   <InfoRow label={t.accountName} value="PUNYAKALP" />
//                   <InfoRow label={t.account} value="45445998315" />
//                   <InfoRow label={t.ifsc} value="SBIN0015152" />
//                 </View>
//               ) : (
//                 <Text style={styles.helper}>
//                   {language === 'mr'
//                     ? 'या पद्धतीने पेमेंट पूर्ण करा आणि त्याचा स्क्रीनशॉट अपलोड करा.'
//                     : language === 'hi'
//                     ? 'इस तरीके से भुगतान पूरा करें और उसका स्क्रीनशॉट अपलोड करें।'
//                     : 'Complete the payment using this method, then upload its screenshot.'}
//                 </Text>
//               )}
//             </View>

//             <View style={styles.card}>
//               <Text style={styles.sectionTitle}>{t.screenshot} *</Text>
//               <Text style={styles.helper}>{t.note}</Text>
//               {imageUri ? (
//                 <Image
//                   source={{ uri: imageUri }}
//                   style={styles.preview}
//                   resizeMode="contain"
//                 />
//               ) : (
//                 <View style={styles.emptyImage}>
//                   <Text style={styles.emptyImageText}>{t.noImage}</Text>
//                 </View>
//               )}
//               <TouchableOpacity
//                 style={styles.secondaryButton}
//                 onPress={pickScreenshot}
//                 activeOpacity={0.8}
//               >
//                 <Text style={styles.secondaryButtonText}>
//                   {imageUri ? t.change : t.choose}
//                 </Text>
//               </TouchableOpacity>

//               <Text style={styles.inputLabel}>{t.reference}</Text>
//               <TextInput
//                 value={reference}
//                 onChangeText={setReference}
//                 placeholder={t.referencePlaceholder}
//                 placeholderTextColor="#A58D82"
//                 style={styles.input}
//                 autoCapitalize="characters"
//               />

//               <TouchableOpacity
//                 style={styles.confirmRow}
//                 onPress={() => setConfirmed(value => !value)}
//                 activeOpacity={0.8}
//               >
//                 <View
//                   style={[styles.checkbox, confirmed && styles.checkboxChecked]}
//                 >
//                   {confirmed ? <Text style={styles.checkmark}>✓</Text> : null}
//                 </View>
//                 <Text style={styles.confirmText}>{t.confirm}</Text>
//               </TouchableOpacity>
//             </View>

//             <TouchableOpacity
//               style={[styles.submitButton, loading && styles.submitDisabled]}
//               onPress={submitBooking}
//               disabled={loading}
//               activeOpacity={0.85}
//             >
//               {loading ? (
//                 <ActivityIndicator color="#FFFFFF" />
//               ) : (
//                 <Text style={styles.submitText}>{t.submit}</Text>
//               )}
//             </TouchableOpacity>
//             <Text style={styles.pendingNote}>{t.successMsg}</Text>
//           </>
//         ) : (
//           <View style={styles.loginGateCard}>
//             <Text style={styles.loginGateIcon}>ॐ</Text>
//             <Text style={styles.loginGateTitle}>
//               {language === 'mr'
//                 ? 'बुकिंग सुरू ठेवण्यासाठी लॉगिन करा'
//                 : language === 'hi'
//                 ? 'बुकिंग जारी रखने के लिए लॉगिन करें'
//                 : 'Login required to continue'}
//             </Text>
//             <Text style={styles.loginGateText}>
//               {language === 'mr'
//                 ? 'तुमची पूजा, पॅकेज, तारीख आणि भक्तांची माहिती सुरक्षित आहे. लॉगिन किंवा नवीन खाते तयार केल्यानंतर तुम्ही याच पेमेंट स्क्रीनवर परत याल.'
//                 : language === 'hi'
//                 ? 'आपकी पूजा, पैकेज, तारीख और भक्तों की जानकारी सुरक्षित है। लॉगिन या नया अकाउंट बनाने के बाद आप इसी पेमेंट स्क्रीन पर वापस आएंगे।'
//                 : 'Your pooja, package, date and devotee details are saved on this screen. Login or create an account to continue; you will return here after login.'}
//             </Text>
//             <TouchableOpacity
//               style={styles.loginGateButton}
//               onPress={openLogin}
//               activeOpacity={0.85}
//             >
//               <Text style={styles.loginGateButtonText}>
//                 {language === 'mr'
//                   ? 'लॉगिन / नोंदणी करा'
//                   : language === 'hi'
//                   ? 'लॉगिन / रजिस्टर करें'
//                   : 'Login / Register'}
//               </Text>
//             </TouchableOpacity>
//           </View>
//         )}
//       </ScrollView>
//     </View>
//   );
// }

// function InfoRow({ label, value }: { label: string; value: string }) {
//   return (
//     <View style={styles.infoRow}>
//       <Text style={styles.infoLabel}>{label}</Text>
//       <Text style={styles.infoValue}>{String(value || '-')}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   screen: { flex: 1, backgroundColor: '#FFF9F5' },
//   content: {
//     paddingHorizontal: 20,
//     paddingTop: 22,
//     paddingBottom: 24,
//     gap: 18,
//   },
//   title: {
//     fontSize: 29,
//     lineHeight: 36,
//     fontWeight: '900',
//     color: '#3D0C02',
//     textAlign: 'center',
//     letterSpacing: -0.5,
//   },
//   subtitle: {
//     fontSize: 15,
//     color: '#80675B',
//     lineHeight: 23,
//     marginTop: -10,
//     textAlign: 'center',
//     paddingHorizontal: 8,
//   },
//   card: {
//     backgroundColor: '#FFFFFF',
//     borderRadius: 18,
//     padding: 18,
//     borderWidth: 1,
//     borderColor: 'rgba(61,12,2,0.12)',
//     gap: 14,
//     shadowColor: '#3D0C02',
//     shadowOpacity: 0.045,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//     elevation: 2,
//   },
//   sectionTitle: { fontSize: 19, fontWeight: '900', color: '#3D0C02' },
//   infoRow: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'flex-start',
//     gap: 12,
//   },
//   infoLabel: { color: '#80675B', fontSize: 14, flex: 1 },
//   infoValue: {
//     color: '#3D0C02',
//     fontSize: 14,
//     fontWeight: '800',
//     flex: 1.3,
//     textAlign: 'right',
//   },
//   totalRow: {
//     borderTopWidth: 1,
//     borderTopColor: 'rgba(61,12,2,0.12)',
//     paddingTop: 13,
//     marginTop: 3,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   totalLabel: { color: '#5D4037', fontSize: 15, fontWeight: '700' },
//   totalValue: { color: '#8B1A1A', fontSize: 22, fontWeight: '900' },
//   methods: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
//   methodButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     borderWidth: 1,
//     borderColor: '#E8D8CE',
//     borderRadius: 12,
//     paddingVertical: 11,
//     paddingHorizontal: 12,
//   },
//   methodSelected: { borderColor: '#8B1A1A', backgroundColor: '#FFF3E8' },
//   radio: {
//     width: 17,
//     height: 17,
//     borderRadius: 9,
//     borderWidth: 1.5,
//     borderColor: '#A58D82',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   radioSelected: { borderColor: '#8B1A1A' },
//   radioDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#8B1A1A',
//   },
//   methodText: { color: '#80675B', fontSize: 14, fontWeight: '700' },
//   methodTextSelected: { color: '#8B1A1A' },
//   bankBox: {
//     backgroundColor: '#FFF3E8',
//     borderRadius: 13,
//     padding: 13,
//     gap: 10,
//     borderWidth: 1,
//     borderColor: '#E8C98B',
//   },
//   bankTitle: {
//     color: '#8B1A1A',
//     fontWeight: '800',
//     fontSize: 14,
//     marginBottom: 2,
//   },
//   helper: { color: '#80675B', fontSize: 14, lineHeight: 21 },
//   emptyImage: {
//     height: 145,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderStyle: 'dashed',
//     borderColor: '#E8D8CE',
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: '#FFF9F5',
//   },
//   emptyImageText: { color: '#A58D82', fontSize: 14, fontWeight: '600' },
//   preview: {
//     width: '100%',
//     height: 190,
//     borderRadius: 12,
//     backgroundColor: '#F5E0CC',
//   },
//   secondaryButton: {
//     borderWidth: 1,
//     borderColor: '#8B1A1A',
//     borderRadius: 12,
//     padding: 13,
//     alignItems: 'center',
//   },
//   secondaryButtonText: { color: '#8B1A1A', fontWeight: '800', fontSize: 14 },
//   inputLabel: {
//     color: '#5D4037',
//     fontSize: 14,
//     fontWeight: '800',
//     marginTop: 5,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#E8D8CE',
//     borderRadius: 12,
//     paddingHorizontal: 13,
//     paddingVertical: 12,
//     color: '#3D0C02',
//     fontSize: 16,
//     minHeight: 52,
//     backgroundColor: '#FFFFFF',
//   },
//   confirmRow: {
//     flexDirection: 'row',
//     alignItems: 'flex-start',
//     gap: 10,
//     marginTop: 4,
//   },
//   checkbox: {
//     width: 21,
//     height: 21,
//     borderRadius: 6,
//     borderWidth: 1.5,
//     borderColor: '#A58D82',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   checkboxChecked: { backgroundColor: '#8B1A1A', borderColor: '#8B1A1A' },
//   checkmark: {
//     color: '#FFFFFF',
//     fontSize: 14,
//     fontWeight: '900',
//     lineHeight: 17,
//   },
//   confirmText: { color: '#5D4037', fontSize: 14, lineHeight: 21, flex: 1 },
//   submitButton: {
//     backgroundColor: '#8B1A1A',
//     borderRadius: 14,
//     minHeight: 56,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   submitDisabled: { opacity: 0.65 },
//   submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
//   pendingNote: {
//     color: '#80675B',
//     fontSize: 13,
//     lineHeight: 20,
//     textAlign: 'center',
//     marginTop: -5,
//   },
//   loginGateCard: {
//     backgroundColor: '#FFFBF7',
//     borderRadius: 18,
//     padding: 22,
//     borderWidth: 1,
//     borderColor: '#E9CDBB',
//     alignItems: 'center',
//     gap: 12,
//   },
//   loginGateIcon: {
//     color: '#C8960C',
//     fontSize: 38,
//     fontWeight: '800',
//   },
//   loginGateTitle: {
//     color: '#3D0C02',
//     fontSize: 19,
//     fontWeight: '900',
//     textAlign: 'center',
//   },
//   loginGateText: {
//     color: '#80675B',
//     fontSize: 13,
//     lineHeight: 20,
//     textAlign: 'center',
//   },
//   loginGateButton: {
//     width: '100%',
//     minHeight: 50,
//     backgroundColor: '#8B1A1A',
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 5,
//   },
//   loginGateButtonText: {
//     color: '#FFFFFF',
//     fontSize: 15,
//     fontWeight: '800',
//   },
// });

import React, { useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import {
  launchImageLibrary,
  ImagePickerResponse,
} from 'react-native-image-picker';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useAuth } from '../../context/AuthContext';
import AppHeader from '../../components/common/AppHeader';
import api from '../../services/api';
import { BookingStackParamList } from '../../types/booking.types';
import { Language } from '../../types/auth.types';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'Payment'>;

type PaymentMethod = 'Bank Transfer' | 'Card' | 'Net Banking' | 'Wallet';

const COPY = {
  en: {
    title: 'Complete your booking',
    subtitle: 'Review the amount and submit your payment proof.',
    summary: 'Booking summary',
    pooja: 'Pooja',
    package: 'Package',
    date: 'Date',
    amount: 'Total amount',
    method: 'Payment method',
    bank: 'Bank transfer details',
    bankName: 'Bank',
    accountName: 'Account name',
    account: 'Account number',
    ifsc: 'IFSC',
    screenshot: 'Payment screenshot',
    choose: 'Choose image',
    change: 'Change image',
    noImage: 'No screenshot selected',
    note: 'Upload a clear payment screenshot (image only, maximum 5 MB).',
    reference: 'Payment reference / transaction ID (optional)',
    referencePlaceholder: 'Enter transaction ID',
    confirm:
      'I have completed the payment and the details provided are correct.',
    submit: 'Submit booking',
    submitting: 'Submitting...',
    required: 'Please select a payment screenshot.',
    confirmRequired: 'Please confirm the payment declaration.',
    login: 'Please login again to continue.',
    imageError: 'Please select an image smaller than 5 MB.',
    pickError: 'Unable to select image. Please try again.',
    success: 'Booking submitted',
    successMsg:
      'Your booking and payment proof have been submitted. The team will verify them; your booking is currently pending.',
    failed: 'Unable to submit booking',
    ok: 'OK',
    paymentMethod: 'Payment method',
    amountPrefix: '₹',
  },
  hi: {
    title: 'बुकिंग पूरी करें',
    subtitle: 'राशि जांचें और भुगतान का प्रमाण जमा करें।',
    summary: 'बुकिंग विवरण',
    pooja: 'पूजा',
    package: 'पैकेज',
    date: 'तारीख',
    amount: 'कुल राशि',
    method: 'भुगतान का तरीका',
    bank: 'बैंक ट्रांसफर विवरण',
    bankName: 'बैंक',
    accountName: 'खाताधारक का नाम',
    account: 'खाता नंबर',
    ifsc: 'IFSC',
    screenshot: 'भुगतान का स्क्रीनशॉट',
    choose: 'इमेज चुनें',
    change: 'इमेज बदलें',
    noImage: 'कोई स्क्रीनशॉट नहीं चुना',
    note: 'स्पष्ट भुगतान स्क्रीनशॉट अपलोड करें (केवल इमेज, अधिकतम 5 MB)।',
    reference: 'ट्रांजैक्शन ID (वैकल्पिक)',
    referencePlaceholder: 'ट्रांजैक्शन ID दर्ज करें',
    confirm: 'मैंने भुगतान कर दिया है और दी गई जानकारी सही है।',
    submit: 'बुकिंग जमा करें',
    submitting: 'जमा हो रहा है...',
    required: 'कृपया भुगतान का स्क्रीनशॉट चुनें।',
    confirmRequired: 'कृपया घोषणा की पुष्टि करें।',
    login: 'जारी रखने के लिए दोबारा लॉगिन करें।',
    imageError: '5 MB से छोटी इमेज चुनें।',
    pickError: 'इमेज चुनने में समस्या हुई। दोबारा प्रयास करें।',
    success: 'बुकिंग जमा हुई',
    successMsg:
      'आपकी बुकिंग और भुगतान का प्रमाण जमा हो गया है। टीम इसकी जांच करेगी; फिलहाल बुकिंग Pending है।',
    failed: 'बुकिंग जमा नहीं हो सकी',
    ok: 'ठीक है',
    paymentMethod: 'भुगतान का तरीका',
    amountPrefix: '₹',
  },
  mr: {
    title: 'बुकिंग पूर्ण करा',
    subtitle: 'रक्कम तपासा आणि पेमेंटचा पुरावा सबमिट करा.',
    summary: 'बुकिंगचा तपशील',
    pooja: 'पूजा',
    package: 'पॅकेज',
    date: 'तारीख',
    amount: 'एकूण रक्कम',
    method: 'पेमेंट पद्धत',
    bank: 'बँक ट्रान्सफर तपशील',
    bankName: 'बँक',
    accountName: 'खातेदाराचे नाव',
    account: 'खाते क्रमांक',
    ifsc: 'IFSC',
    screenshot: 'पेमेंट स्क्रीनशॉट',
    choose: 'इमेज निवडा',
    change: 'इमेज बदला',
    noImage: 'स्क्रीनशॉट निवडलेला नाही',
    note: 'स्पष्ट पेमेंट स्क्रीनशॉट अपलोड करा (फक्त इमेज, जास्तीत जास्त 5 MB).',
    reference: 'ट्रान्झॅक्शन ID (पर्यायी)',
    referencePlaceholder: 'ट्रान्झॅक्शन ID टाका',
    confirm: 'मी पेमेंट केले आहे आणि दिलेली माहिती योग्य आहे.',
    submit: 'बुकिंग सबमिट करा',
    submitting: 'सबमिट होत आहे...',
    required: 'कृपया पेमेंट स्क्रीनशॉट निवडा.',
    confirmRequired: 'कृपया घोषणेची पुष्टी करा.',
    login: 'पुढे जाण्यासाठी पुन्हा लॉगिन करा.',
    imageError: '5 MB पेक्षा लहान इमेज निवडा.',
    pickError: 'इमेज निवडता आली नाही. पुन्हा प्रयत्न करा.',
    success: 'बुकिंग सबमिट झाली',
    successMsg:
      'तुमची बुकिंग आणि पेमेंटचा पुरावा सबमिट झाला आहे. टीम तपासणी करेल; सध्या बुकिंग Pending आहे.',
    failed: 'बुकिंग सबमिट करता आली नाही',
    ok: 'ठीक आहे',
    paymentMethod: 'पेमेंट पद्धत',
    amountPrefix: '₹',
  },
} as const;

const METHODS: PaymentMethod[] = [
  'Bank Transfer',
  'Card',
  'Net Banking',
  'Wallet',
];
const MAX_IMAGE_BYTES = 5 * 1024 * 1024;

export default function PaymentScreen({ language, route, navigation }: Props) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const t = COPY[language] ?? COPY.en;

  // Open the root auth flow without removing the current booking stack.
  // After login, closing Auth returns the user to this same Payment screen.
  const openLogin = () => {
    const rootNavigation: any =
      navigation.getParent()?.getParent() ?? navigation.getParent();

    if (rootNavigation?.navigate) {
      rootNavigation.navigate('Auth', {
        screen: 'Login',
        params: { returnTo: 'Payment' },
      });
      return;
    }

    (navigation as any).navigate('Auth', {
      screen: 'Login',
      params: { returnTo: 'Payment' },
    });
  };
  const {
    selectedPooja,
    selectedPackage,
    selectedDate,
    form,
    devoteeDetails,
    addedItems = [],
    bookingId,
  } = route.params;

  // Pass bookingType: 'chadhava' from ChadhavaDevoteeDetailsScreen.
  // Existing Pooja/VIP navigation remains compatible when bookingType is omitted.
  const bookingType = (route.params as any)?.bookingType ?? 'pooja';
  const isChadhava = bookingType === 'chadhava';

  const [method, setMethod] = useState<PaymentMethod>('Bank Transfer');
  const [imageBase64, setImageBase64] = useState('');
  const [imageUri, setImageUri] = useState('');
  const [reference, setReference] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [loading, setLoading] = useState(false);

  const amount = useMemo(() => {
    const packageAmount = isChadhava
      ? 0
      : Number(
          selectedPackage?.offer_price ??
            selectedPackage?.price ??
            selectedPackage?.actual_price ??
            selectedPooja?.offer_price ??
            selectedPooja?.price ??
            0,
        );

    const addOnAmount = (Array.isArray(addedItems) ? addedItems : []).reduce(
      (sum: number, item: any) => {
        const itemTotal =
          item?.total_price != null
            ? Number(item.total_price)
            : Number(item?.price || 0) * Number(item?.quantity || 1);
        return sum + itemTotal;
      },
      0,
    );

    return Math.max(0, packageAmount + addOnAmount);
  }, [isChadhava, selectedPackage, selectedPooja, addedItems]);

  const formatDate = (value: string) => {
    if (!value) return '-';
    const date = new Date(`${value.slice(0, 10)}T00:00:00`);
    return Number.isNaN(date.getTime())
      ? value
      : date.toLocaleDateString(
          language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
        );
  };

  const pickScreenshot = async () => {
    try {
      const result: ImagePickerResponse = await launchImageLibrary({
        mediaType: 'photo',
        selectionLimit: 1,
        includeBase64: true,
        quality: 0.8,
      });
      if (result.didCancel) return;
      if (result.errorCode) {
        Alert.alert(t.pickError, result.errorMessage || '');
        return;
      }
      const asset = result.assets?.[0];
      if (!asset?.base64 || !asset.uri) {
        Alert.alert(t.pickError);
        return;
      }
      if (asset.fileSize && asset.fileSize > MAX_IMAGE_BYTES) {
        Alert.alert(t.imageError);
        return;
      }
      const mime = asset.type || 'image/jpeg';
      setImageBase64(`data:${mime};base64,${asset.base64}`);
      setImageUri(asset.uri);
    } catch {
      Alert.alert(t.pickError);
    }
  };

  const submitBooking = async () => {
    if (!user?.id) {
      Alert.alert(t.login);
      return;
    }
    if (!imageBase64) {
      Alert.alert(t.required);
      return;
    }
    if (!confirmed) {
      Alert.alert(t.confirmRequired);
      return;
    }

    setLoading(true);
    try {
      const isVip =
        !isChadhava &&
        Boolean(
          selectedPooja?.isVip ||
            selectedPooja?.is_vip ||
            selectedPooja?.type === 'VIP',
        );

      const paymentId = reference.trim() || `PAY_${Date.now()}`;

      const commonPayload = {
        booking_id: bookingId,
        user_id: user.id,
        name: form?.name || user.name || '',
        phone: form?.phone || user.mobile_number || '',
        email: form?.email || user.email || null,
        package_id: isChadhava ? null : selectedPackage?.package_id ?? null,
        package_name: isChadhava ? null : selectedPackage?.package_name ?? null,
        devotees: Number(form?.devotees || devoteeDetails?.length || 1),
        amount,
        added_items: addedItems,
        payment_id: paymentId,
        payment_method: method,
        payment_screenshot: imageBase64,
        status: 'Pending',
        form,
        devotee_details: devoteeDetails,
        booking_type: bookingType,
      };

      // Chadhava is stored separately from normal and VIP Pooja bookings.
      const chadhavaItems = Array.isArray(addedItems) ? addedItems : [];
      const chadhavaItemNames = chadhavaItems
        .map((item: any) => item?.offer_name || item?.name || item?.item_name)
        .filter(Boolean);

      const chadhavaPayload = {
        ...commonPayload,

        // These field names match addChadhavaBooking controller.
        offer_id:
          chadhavaItems[0]?.offer_id ??
          chadhavaItems[0]?.item_id ??
          chadhavaItems[0]?.id ??
          selectedPooja?.offer_id ??
          null,

        offer_name:
          chadhavaItemNames.join(', ') ||
          selectedPooja?.offer_name ||
          selectedPooja?.name ||
          '',

        pooja_name:
          selectedPooja?.pooja_name ??
          selectedPooja?.name ??
          selectedPooja?.title ??
          '',

        quantity:
          chadhavaItems.reduce(
            (total: number, item: any) =>
              total + Math.max(1, Number(item?.quantity) || 1),
            0,
          ) || 1,
      };

      const poojaPayload = isVip
        ? {
            ...commonPayload,
            vip_pooja_id:
              selectedPooja?.vip_pooja_id ??
              selectedPooja?.pooja_id ??
              selectedPooja?.id,
            vip_pooja_name:
              selectedPooja?.name ?? selectedPooja?.pooja_name ?? '',
            pooja_date: selectedDate,
          }
        : {
            ...commonPayload,
            pooja_id: selectedPooja?.pooja_id ?? selectedPooja?.id,
            pooja_name: selectedPooja?.name ?? selectedPooja?.pooja_name ?? '',
            pooja_date: selectedDate,
          };

      // Backend: app.use('/api/chadhava', chadhavaRoutes)
      // Router: router.post('/', addChadhavaBooking)
      // Axios baseURL is expected to already include /api.
      const endpoint = isChadhava
        ? '/chadhava'
        : isVip
        ? '/vip-bookings'
        : '/bookings';

      const response = await api.post(
        endpoint,
        isChadhava ? chadhavaPayload : poojaPayload,
      );

      if (response?.data?.success === false) {
        throw new Error(
          response?.data?.message ||
            response?.data?.error ||
            'Booking could not be saved.',
        );
      }

      Alert.alert(t.success, t.successMsg, [
        {
          text: t.ok,
          onPress: () => {
            if (isChadhava) {
              (navigation as any).replace('ChadhavaBookingSuccess', {
                bookingId,
                paymentId,
                amount,
                selectedPooja,
                selectedDate,
                form,
              });
              return;
            }

            navigation.replace('BookingSuccess', {
              bookingId,
              paymentId,
              amount,
              selectedPooja,
              selectedDate,
              form,
            });
          },
        },
      ]);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        t.failed;
      Alert.alert(t.failed, String(message));
    } finally {
      setLoading(false);
    }
  };

  const displayPooja =
    selectedPooja?.name ||
    selectedPooja?.pooja_name ||
    selectedPooja?.title ||
    '-';
  const displayPackage = isChadhava
    ? (Array.isArray(addedItems)
        ? addedItems
            .map((item: any) => item?.name || item?.item_name)
            .filter(Boolean)
            .join(', ')
        : '') || '-'
    : selectedPackage?.package_name || selectedPackage?.name || '-';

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
          { paddingBottom: Math.max(insets.bottom, 20) + 24 },
        ]}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>{t.subtitle}</Text>

        <View style={styles.card}>
          <Text style={styles.sectionTitle}>{t.summary}</Text>
          <InfoRow label={t.pooja} value={displayPooja} />
          <InfoRow label={t.package} value={displayPackage} />
          <InfoRow label={t.date} value={formatDate(selectedDate)} />
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>{t.amount}</Text>
            <Text style={styles.totalValue}>
              {t.amountPrefix}
              {amount.toLocaleString('en-IN')}
            </Text>
          </View>
        </View>

        {user?.id ? (
          <>
            <View style={styles.card}>
              <Text style={styles.sectionTitle}>{t.method}</Text>
              <View style={styles.methods}>
                {METHODS.map(item => (
                  <TouchableOpacity
                    key={item}
                    style={[
                      styles.methodButton,
                      method === item && styles.methodSelected,
                    ]}
                    onPress={() => setMethod(item)}
                    activeOpacity={0.8}
                  >
                    <View
                      style={[
                        styles.radio,
                        method === item && styles.radioSelected,
                      ]}
                    >
                      {method === item ? (
                        <View style={styles.radioDot} />
                      ) : null}
                    </View>
                    <Text
                      style={[
                        styles.methodText,
                        method === item && styles.methodTextSelected,
                      ]}
                    >
                      {item}
                    </Text>
                  </TouchableOpacity>
                ))}
              </View>

              {method === 'Bank Transfer' ? (
                <View style={styles.bankBox}>
                  <Text style={styles.bankTitle}>{t.bank}</Text>
                  <InfoRow label={t.bankName} value="State Bank of India" />
                  <InfoRow label={t.accountName} value="PUNYAKALP" />
                  <InfoRow label={t.account} value="45445998315" />
                  <InfoRow label={t.ifsc} value="SBIN0015152" />
                </View>
              ) : (
                <Text style={styles.helper}>
                  {language === 'mr'
                    ? 'या पद्धतीने पेमेंट पूर्ण करा आणि त्याचा स्क्रीनशॉट अपलोड करा.'
                    : language === 'hi'
                    ? 'इस तरीके से भुगतान पूरा करें और उसका स्क्रीनशॉट अपलोड करें।'
                    : 'Complete the payment using this method, then upload its screenshot.'}
                </Text>
              )}
            </View>

            <View style={styles.card}>
              <Text style={styles.sectionTitle}>{t.screenshot} *</Text>
              <Text style={styles.helper}>{t.note}</Text>
              {imageUri ? (
                <Image
                  source={{ uri: imageUri }}
                  style={styles.preview}
                  resizeMode="contain"
                />
              ) : (
                <View style={styles.emptyImage}>
                  <Text style={styles.emptyImageText}>{t.noImage}</Text>
                </View>
              )}
              <TouchableOpacity
                style={styles.secondaryButton}
                onPress={pickScreenshot}
                activeOpacity={0.8}
              >
                <Text style={styles.secondaryButtonText}>
                  {imageUri ? t.change : t.choose}
                </Text>
              </TouchableOpacity>

              <Text style={styles.inputLabel}>{t.reference}</Text>
              <TextInput
                value={reference}
                onChangeText={setReference}
                placeholder={t.referencePlaceholder}
                placeholderTextColor="#A58D82"
                style={styles.input}
                autoCapitalize="characters"
              />

              <TouchableOpacity
                style={styles.confirmRow}
                onPress={() => setConfirmed(value => !value)}
                activeOpacity={0.8}
              >
                <View
                  style={[styles.checkbox, confirmed && styles.checkboxChecked]}
                >
                  {confirmed ? <Text style={styles.checkmark}>✓</Text> : null}
                </View>
                <Text style={styles.confirmText}>{t.confirm}</Text>
              </TouchableOpacity>
            </View>

            <TouchableOpacity
              style={[styles.submitButton, loading && styles.submitDisabled]}
              onPress={submitBooking}
              disabled={loading}
              activeOpacity={0.85}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.submitText}>{t.submit}</Text>
              )}
            </TouchableOpacity>
            <Text style={styles.pendingNote}>{t.successMsg}</Text>
          </>
        ) : (
          <View style={styles.loginGateCard}>
            <Text style={styles.loginGateIcon}>ॐ</Text>
            <Text style={styles.loginGateTitle}>
              {language === 'mr'
                ? 'बुकिंग सुरू ठेवण्यासाठी लॉगिन करा'
                : language === 'hi'
                ? 'बुकिंग जारी रखने के लिए लॉगिन करें'
                : 'Login required to continue'}
            </Text>
            <Text style={styles.loginGateText}>
              {language === 'mr'
                ? 'तुमची पूजा, पॅकेज, तारीख आणि भक्तांची माहिती सुरक्षित आहे. लॉगिन किंवा नवीन खाते तयार केल्यानंतर तुम्ही याच पेमेंट स्क्रीनवर परत याल.'
                : language === 'hi'
                ? 'आपकी पूजा, पैकेज, तारीख और भक्तों की जानकारी सुरक्षित है। लॉगिन या नया अकाउंट बनाने के बाद आप इसी पेमेंट स्क्रीन पर वापस आएंगे।'
                : 'Your pooja, package, date and devotee details are saved on this screen. Login or create an account to continue; you will return here after login.'}
            </Text>
            <TouchableOpacity
              style={styles.loginGateButton}
              onPress={openLogin}
              activeOpacity={0.85}
            >
              <Text style={styles.loginGateButtonText}>
                {language === 'mr'
                  ? 'लॉगिन / नोंदणी करा'
                  : language === 'hi'
                  ? 'लॉगिन / रजिस्टर करें'
                  : 'Login / Register'}
              </Text>
            </TouchableOpacity>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}</Text>
      <Text style={styles.infoValue}>{String(value || '-')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#FFF9F5' },
  content: {
    paddingHorizontal: 20,
    paddingTop: 22,
    paddingBottom: 24,
    gap: 18,
  },
  title: {
    fontSize: 29,
    lineHeight: 36,
    fontWeight: '900',
    color: '#3D0C02',
    textAlign: 'center',
    letterSpacing: -0.5,
  },
  subtitle: {
    fontSize: 15,
    color: '#80675B',
    lineHeight: 23,
    marginTop: -10,
    textAlign: 'center',
    paddingHorizontal: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 18,
    borderWidth: 1,
    borderColor: 'rgba(61,12,2,0.12)',
    gap: 14,
    shadowColor: '#3D0C02',
    shadowOpacity: 0.045,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
    elevation: 2,
  },
  sectionTitle: { fontSize: 19, fontWeight: '900', color: '#3D0C02' },
  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    gap: 12,
  },
  infoLabel: { color: '#80675B', fontSize: 14, flex: 1 },
  infoValue: {
    color: '#3D0C02',
    fontSize: 14,
    fontWeight: '800',
    flex: 1.3,
    textAlign: 'right',
  },
  totalRow: {
    borderTopWidth: 1,
    borderTopColor: 'rgba(61,12,2,0.12)',
    paddingTop: 13,
    marginTop: 3,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  totalLabel: { color: '#5D4037', fontSize: 15, fontWeight: '700' },
  totalValue: { color: '#8B1A1A', fontSize: 22, fontWeight: '900' },
  methods: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  methodButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderWidth: 1,
    borderColor: '#E8D8CE',
    borderRadius: 12,
    paddingVertical: 11,
    paddingHorizontal: 12,
  },
  methodSelected: { borderColor: '#8B1A1A', backgroundColor: '#FFF3E8' },
  radio: {
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 1.5,
    borderColor: '#A58D82',
    alignItems: 'center',
    justifyContent: 'center',
  },
  radioSelected: { borderColor: '#8B1A1A' },
  radioDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#8B1A1A',
  },
  methodText: { color: '#80675B', fontSize: 14, fontWeight: '700' },
  methodTextSelected: { color: '#8B1A1A' },
  bankBox: {
    backgroundColor: '#FFF3E8',
    borderRadius: 13,
    padding: 13,
    gap: 10,
    borderWidth: 1,
    borderColor: '#E8C98B',
  },
  bankTitle: {
    color: '#8B1A1A',
    fontWeight: '800',
    fontSize: 14,
    marginBottom: 2,
  },
  helper: { color: '#80675B', fontSize: 14, lineHeight: 21 },
  emptyImage: {
    height: 145,
    borderRadius: 12,
    borderWidth: 1,
    borderStyle: 'dashed',
    borderColor: '#E8D8CE',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#FFF9F5',
  },
  emptyImageText: { color: '#A58D82', fontSize: 14, fontWeight: '600' },
  preview: {
    width: '100%',
    height: 190,
    borderRadius: 12,
    backgroundColor: '#F5E0CC',
  },
  secondaryButton: {
    borderWidth: 1,
    borderColor: '#8B1A1A',
    borderRadius: 12,
    padding: 13,
    alignItems: 'center',
  },
  secondaryButtonText: { color: '#8B1A1A', fontWeight: '800', fontSize: 14 },
  inputLabel: {
    color: '#5D4037',
    fontSize: 14,
    fontWeight: '800',
    marginTop: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: '#E8D8CE',
    borderRadius: 12,
    paddingHorizontal: 13,
    paddingVertical: 12,
    color: '#3D0C02',
    fontSize: 16,
    minHeight: 52,
    backgroundColor: '#FFFFFF',
  },
  confirmRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginTop: 4,
  },
  checkbox: {
    width: 21,
    height: 21,
    borderRadius: 6,
    borderWidth: 1.5,
    borderColor: '#A58D82',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxChecked: { backgroundColor: '#8B1A1A', borderColor: '#8B1A1A' },
  checkmark: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '900',
    lineHeight: 17,
  },
  confirmText: { color: '#5D4037', fontSize: 14, lineHeight: 21, flex: 1 },
  submitButton: {
    backgroundColor: '#8B1A1A',
    borderRadius: 14,
    minHeight: 56,
    alignItems: 'center',
    justifyContent: 'center',
  },
  submitDisabled: { opacity: 0.65 },
  submitText: { color: '#FFFFFF', fontSize: 16, fontWeight: '900' },
  pendingNote: {
    color: '#80675B',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
    marginTop: -5,
  },
  loginGateCard: {
    backgroundColor: '#FFFBF7',
    borderRadius: 18,
    padding: 22,
    borderWidth: 1,
    borderColor: '#E9CDBB',
    alignItems: 'center',
    gap: 12,
  },
  loginGateIcon: {
    color: '#C8960C',
    fontSize: 38,
    fontWeight: '800',
  },
  loginGateTitle: {
    color: '#3D0C02',
    fontSize: 19,
    fontWeight: '900',
    textAlign: 'center',
  },
  loginGateText: {
    color: '#80675B',
    fontSize: 13,
    lineHeight: 20,
    textAlign: 'center',
  },
  loginGateButton: {
    width: '100%',
    minHeight: 50,
    backgroundColor: '#8B1A1A',
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 5,
  },
  loginGateButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: '800',
  },
});
