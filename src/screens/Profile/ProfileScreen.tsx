/* eslint-disable @typescript-eslint/no-unused-vars */
// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   Pressable,
//   ScrollView,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useAuth } from '../../context/AuthContext';
// import api from '../../services/api';

// type Language = 'en' | 'mr' | 'hi';

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const COPY = {
//   en: {
//     title: 'My Profile',
//     subtitle: 'Manage your personal information',
//     personal: 'Personal information',
//     fullName: 'Full name',
//     username: 'Username',
//     mobile: 'Mobile number',
//     email: 'Email address',
//     save: 'Save changes',
//     saving: 'Saving changes...',
//     change: 'Change language',
//     account: 'Account details',
//     memberSince: 'Member since',
//     accountStatus: 'Account status',
//     verified: 'Verified',
//     notVerified: 'Not verified',
//     active: 'Active',
//     inactive: 'Inactive',
//     logout: 'Log out',
//     confirmLogout: 'Are you sure you want to log out?',
//     cancel: 'Cancel',
//     yes: 'Log out',
//     required: 'Please enter your full name and mobile number.',
//     invalidMobile: 'Please enter a valid 10-digit mobile number.',
//     invalidEmail: 'Please enter a valid email address.',
//     saved: 'Profile updated',
//     savedMessage: 'Your profile details have been updated.',
//     failed: 'Unable to update profile',
//     retry: 'Please try again.',
//     noChanges: 'No changes to save.',
//     customer: 'Customer',
//     language: 'App language',
//   },
//   mr: {
//     title: 'माझे प्रोफाइल',
//     subtitle: 'तुमची वैयक्तिक माहिती व्यवस्थापित करा',
//     personal: 'वैयक्तिक माहिती',
//     fullName: 'पूर्ण नाव',
//     username: 'युजरनेम',
//     mobile: 'मोबाईल नंबर',
//     email: 'ईमेल पत्ता',
//     save: 'बदल सेव्ह करा',
//     saving: 'बदल सेव्ह होत आहेत...',
//     change: 'भाषा बदला',
//     account: 'खाते तपशील',
//     memberSince: 'सदस्य झाल्याची तारीख',
//     accountStatus: 'खात्याची स्थिती',
//     verified: 'सत्यापित',
//     notVerified: 'सत्यापित नाही',
//     active: 'सक्रिय',
//     inactive: 'निष्क्रिय',
//     logout: 'लॉग आउट',
//     confirmLogout: 'तुम्हाला लॉग आउट करायचे आहे का?',
//     cancel: 'रद्द करा',
//     yes: 'लॉग आउट',
//     required: 'कृपया पूर्ण नाव आणि मोबाईल नंबर टाका.',
//     invalidMobile: 'कृपया योग्य 10 अंकी मोबाईल नंबर टाका.',
//     invalidEmail: 'कृपया योग्य ईमेल पत्ता टाका.',
//     saved: 'प्रोफाइल अपडेट झाले',
//     savedMessage: 'तुमची प्रोफाइल माहिती अपडेट झाली आहे.',
//     failed: 'प्रोफाइल अपडेट करता आले नाही',
//     retry: 'कृपया पुन्हा प्रयत्न करा.',
//     noChanges: 'सेव्ह करण्यासाठी बदल नाहीत.',
//     customer: 'ग्राहक',
//     language: 'अॅपची भाषा',
//   },
//   hi: {
//     title: 'मेरी प्रोफाइल',
//     subtitle: 'अपनी व्यक्तिगत जानकारी प्रबंधित करें',
//     personal: 'व्यक्तिगत जानकारी',
//     fullName: 'पूरा नाम',
//     username: 'यूज़रनेम',
//     mobile: 'मोबाइल नंबर',
//     email: 'ईमेल पता',
//     save: 'बदलाव सेव करें',
//     saving: 'सेव हो रहा है...',
//     change: 'भाषा बदलें',
//     account: 'अकाउंट विवरण',
//     memberSince: 'सदस्य बनने की तारीख',
//     accountStatus: 'अकाउंट स्थिति',
//     verified: 'वेरिफाइड',
//     notVerified: 'वेरिफाइड नहीं',
//     active: 'सक्रिय',
//     inactive: 'निष्क्रिय',
//     logout: 'लॉग आउट',
//     confirmLogout: 'क्या आप लॉग आउट करना चाहते हैं?',
//     cancel: 'रद्द करें',
//     yes: 'लॉग आउट',
//     required: 'कृपया पूरा नाम और मोबाइल नंबर दर्ज करें।',
//     invalidMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     invalidEmail: 'कृपया सही ईमेल पता दर्ज करें।',
//     saved: 'प्रोफाइल अपडेट हुई',
//     savedMessage: 'आपकी प्रोफाइल जानकारी अपडेट हो गई है।',
//     failed: 'प्रोफाइल अपडेट नहीं हो सकी',
//     retry: 'कृपया दोबारा प्रयास करें।',
//     noChanges: 'सेव करने के लिए कोई बदलाव नहीं है।',
//     customer: 'ग्राहक',
//     language: 'ऐप की भाषा',
//   },
// } as const;

// function formatMemberSince(value?: string | null, language: Language = 'en') {
//   if (!value) return '—';
//   const date = new Date(value);
//   if (Number.isNaN(date.getTime())) return '—';
//   const locale = language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
//   return date.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
// }

// export default function ProfileScreen({ language, onChangeLanguage }: Props) {
//   const insets = useSafeAreaInsets();
//   const { user, logout, refreshProfile } = useAuth();
//   const t = COPY[language] ?? COPY.en;

//   const [name, setName] = useState('');
//   const [username, setUsername] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [email, setEmail] = useState('');
//   const [saving, setSaving] = useState(false);

//   useEffect(() => {
//     setName(user?.name || '');
//     setUsername(user?.username || '');
//     setMobile(user?.mobile_number || '');
//     setEmail(user?.email || '');
//   }, [user]);

//   const initials = useMemo(() => {
//     const words = (name || t.customer).trim().split(/\s+/).filter(Boolean);
//     return words.slice(0, 2).map(word => word[0]?.toUpperCase()).join('') || 'C';
//   }, [name, t.customer]);

//   const hasChanges =
//     name.trim() !== (user?.name || '') ||
//     username.trim() !== (user?.username || '') ||
//     mobile.trim() !== (user?.mobile_number || '') ||
//     email.trim() !== (user?.email || '');

//   const handleSave = async () => {
//     const cleanName = name.trim();
//     const cleanMobile = mobile.replace(/\D/g, '');
//     const cleanEmail = email.trim();
//     const cleanUsername = username.trim();

//     if (!cleanName || !cleanMobile) {
//       Alert.alert(t.title, t.required);
//       return;
//     }
//     if (!/^\d{10}$/.test(cleanMobile)) {
//       Alert.alert(t.title, t.invalidMobile);
//       return;
//     }
//     if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
//       Alert.alert(t.title, t.invalidEmail);
//       return;
//     }
//     if (!hasChanges) {
//       Alert.alert(t.title, t.noChanges);
//       return;
//     }

//     setSaving(true);
//     try {
//       // Expected customer endpoint. If your backend route differs, update this URL only.
//       await api.put('/user/profile', {
//         name: cleanName,
//         username: cleanUsername,
//         mobile_number: cleanMobile,
//         email: cleanEmail || null,
//       });
//       await refreshProfile();
//       Alert.alert(t.saved, t.savedMessage);
//     } catch (error: any) {
//       const message =
//         error?.response?.data?.message ||
//         error?.response?.data?.error ||
//         error?.message ||
//         t.retry;
//       Alert.alert(t.failed, String(message));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleLogout = () => {
//     Alert.alert(t.logout, t.confirmLogout, [
//       { text: t.cancel, style: 'cancel' },
//       {
//         text: t.yes,
//         style: 'destructive',
//         onPress: async () => {
//           await logout();
//         },
//       },
//     ]);
//   };

//   const accountActive = String(user?.status || '').toLowerCase() === 'active';

//   return (
//     <KeyboardAvoidingView
//       style={styles.flex}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <View style={[styles.screen, { paddingTop: insets.top }]}>
//         <ScrollView
//           contentContainerStyle={[
//             styles.content,
//             { paddingBottom: Math.max(insets.bottom, 20) + 28 },
//           ]}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           <View style={styles.header}>
//             <Text style={styles.eyebrow}>PUNYAKALP</Text>
//             <Text style={styles.title}>{t.title}</Text>
//             <Text style={styles.subtitle}>{t.subtitle}</Text>
//           </View>

//           <View style={styles.profileCard}>
//             <View style={styles.avatar}>
//               <Text style={styles.avatarText}>{initials}</Text>
//             </View>
//             <View style={styles.profileIdentity}>
//               <Text style={styles.profileName}>{name || t.customer}</Text>
//               <Text style={styles.profileUsername}>
//                 {username ? `@${username}` : t.customer}
//               </Text>
//               <View style={styles.rolePill}>
//                 <Text style={styles.roleText}>{user?.role || 'Customer'}</Text>
//               </View>
//             </View>
//           </View>

//           <View style={styles.card}>
//             <Text style={styles.sectionTitle}>{t.personal}</Text>

//             <Field
//               label={t.fullName}
//               value={name}
//               onChangeText={setName}
//               placeholder={t.fullName}
//               autoCapitalize="words"
//             />
//             <Field
//               label={t.username}
//               value={username}
//               onChangeText={setUsername}
//               placeholder={t.username}
//               autoCapitalize="none"
//             />
//             <Field
//               label={t.mobile}
//               value={mobile}
//               onChangeText={value => setMobile(value.replace(/\D/g, '').slice(0, 10))}
//               placeholder="10-digit mobile number"
//               keyboardType="phone-pad"
//               maxLength={10}
//             />
//             <Field
//               label={t.email}
//               value={email}
//               onChangeText={setEmail}
//               placeholder="name@example.com"
//               keyboardType="email-address"
//               autoCapitalize="none"
//             />

//             <Pressable
//               onPress={handleSave}
//               disabled={saving || !hasChanges}
//               style={({ pressed }) => [
//                 styles.saveButton,
//                 (!hasChanges || saving) && styles.saveButtonDisabled,
//                 pressed && !saving ? styles.pressed : null,
//               ]}
//             >
//               {saving ? (
//                 <ActivityIndicator color="#FFFFFF" />
//               ) : (
//                 <Text style={styles.saveButtonText}>{t.save}</Text>
//               )}
//             </Pressable>
//           </View>

//           <View style={styles.card}>
//             <Text style={styles.sectionTitle}>{t.account}</Text>
//             <AccountRow
//               label={t.memberSince}
//               value={formatMemberSince(user?.created_at, language)}
//             />
//             <AccountRow
//               label={t.accountStatus}
//               value={user?.status
//                 ? accountActive ? t.active : user.status
//                 : '—'}
//             />
//             <AccountRow
//               label={t.language}
//               value={language.toUpperCase()}
//             />
//           </View>

//           <Pressable
//             onPress={onChangeLanguage}
//             style={({ pressed }) => [styles.actionButton, pressed && styles.pressed]}
//           >
//             <View style={styles.actionIcon}>
//               <Text style={styles.actionIconText}>文</Text>
//             </View>
//             <View style={styles.actionCopy}>
//               <Text style={styles.actionTitle}>{t.change}</Text>
//               <Text style={styles.actionSubtitle}>{t.language}: {language.toUpperCase()}</Text>
//             </View>
//             <Text style={styles.chevron}>›</Text>
//           </Pressable>

//           <Pressable
//             onPress={handleLogout}
//             style={({ pressed }) => [
//               styles.logoutButton,
//               pressed && styles.pressed,
//             ]}
//           >
//             <Text style={styles.logoutText}>{t.logout}</Text>
//           </Pressable>
//         </ScrollView>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// type FieldProps = {
//   label: string;
//   value: string;
//   onChangeText: (value: string) => void;
//   placeholder: string;
//   keyboardType?: 'default' | 'email-address' | 'phone-pad';
//   autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
//   maxLength?: number;
// };

// function Field({
//   label,
//   value,
//   onChangeText,
//   placeholder,
//   keyboardType = 'default',
//   autoCapitalize = 'sentences',
//   maxLength,
// }: FieldProps) {
//   return (
//     <View style={styles.field}>
//       <Text style={styles.fieldLabel}>{label}</Text>
//       <TextInput
//         value={value}
//         onChangeText={onChangeText}
//         placeholder={placeholder}
//         placeholderTextColor="#A89489"
//         style={styles.input}
//         keyboardType={keyboardType}
//         autoCapitalize={autoCapitalize}
//         maxLength={maxLength}
//         selectionColor="#8B1E10"
//       />
//     </View>
//   );
// }

// function AccountRow({ label, value }: { label: string; value: string }) {
//   return (
//     <View style={styles.accountRow}>
//       <Text style={styles.accountLabel}>{label}</Text>
//       <Text style={styles.accountValue}>{value}</Text>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   flex: { flex: 1 },
//   screen: { flex: 1, backgroundColor: '#FFF9F3' },
//   content: { padding: 18, gap: 16 },
//   header: { paddingTop: 7, paddingBottom: 2 },
//   eyebrow: { color: '#A35B36', fontSize: 11, fontWeight: '900', letterSpacing: 2.2 },
//   title: { color: '#5A170C', fontSize: 28, fontWeight: '900', marginTop: 5 },
//   subtitle: { color: '#80695E', fontSize: 13, marginTop: 4 },
//   profileCard: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 14,
//     backgroundColor: '#8B1E10',
//     borderRadius: 19,
//     padding: 18,
//   },
//   avatar: {
//     width: 66,
//     height: 66,
//     borderRadius: 33,
//     backgroundColor: '#FFF1E7',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 2,
//     borderColor: '#F4C9A9',
//   },
//   avatarText: { color: '#8B1E10', fontSize: 23, fontWeight: '900' },
//   profileIdentity: { flex: 1, gap: 4 },
//   profileName: { color: '#FFFFFF', fontSize: 19, fontWeight: '900' },
//   profileUsername: { color: '#F9DCCB', fontSize: 12 },
//   rolePill: { alignSelf: 'flex-start', backgroundColor: '#A9432D', paddingHorizontal: 10, paddingVertical: 4, borderRadius: 12, marginTop: 3 },
//   roleText: { color: '#FFFFFF', fontSize: 10, fontWeight: '800', textTransform: 'capitalize' },
//   card: {
//     backgroundColor: '#FFFDFB',
//     borderRadius: 18,
//     padding: 16,
//     borderWidth: 1,
//     borderColor: '#F0DED3',
//     gap: 13,
//   },
//   sectionTitle: { color: '#5A170C', fontSize: 16, fontWeight: '900', marginBottom: 1 },
//   field: { gap: 6 },
//   fieldLabel: { color: '#68483B', fontSize: 12, fontWeight: '800' },
//   input: {
//     minHeight: 47,
//     borderWidth: 1,
//     borderColor: '#EAD8CC',
//     borderRadius: 11,
//     backgroundColor: '#FFFEFD',
//     paddingHorizontal: 13,
//     paddingVertical: 10,
//     color: '#3D2017',
//     fontSize: 14,
//   },
//   saveButton: {
//     minHeight: 49,
//     borderRadius: 12,
//     backgroundColor: '#8B1E10',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 3,
//   },
//   saveButtonDisabled: { backgroundColor: '#C9A69A' },
//   saveButtonText: { color: '#FFFFFF', fontSize: 14, fontWeight: '900' },
//   pressed: { opacity: 0.78 },
//   accountRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
//   accountLabel: { color: '#8A7166', fontSize: 12, flex: 1 },
//   accountValue: { color: '#4D2A1A', fontSize: 12, fontWeight: '800', textAlign: 'right', flex: 1 },
//   actionButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: '#FFFDFB',
//     borderWidth: 1,
//     borderColor: '#F0DED3',
//     borderRadius: 15,
//     padding: 14,
//     gap: 12,
//   },
//   actionIcon: { width: 38, height: 38, borderRadius: 12, backgroundColor: '#FCE9DE', alignItems: 'center', justifyContent: 'center' },
//   actionIconText: { color: '#8B1E10', fontSize: 17, fontWeight: '900' },
//   actionCopy: { flex: 1, gap: 3 },
//   actionTitle: { color: '#5A170C', fontSize: 13, fontWeight: '900' },
//   actionSubtitle: { color: '#8A7166', fontSize: 11 },
//   chevron: { color: '#A35B36', fontSize: 25, fontWeight: '400' },
//   logoutButton: {
//     minHeight: 49,
//     borderRadius: 12,
//     borderWidth: 1,
//     borderColor: '#E7B7B2',
//     backgroundColor: '#FFF5F4',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   logoutText: { color: '#B42318', fontSize: 14, fontWeight: '900' },
// });

// import React, { useEffect, useMemo, useState } from 'react';
// import {
//   ActivityIndicator,
//   Alert,
//   KeyboardAvoidingView,
//   Platform,
//   Pressable,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { useNavigation } from '@react-navigation/native';
// import {
//   AtSign,
//   CalendarDays,
//   Check,
//   ChevronRight,
//   Languages,
//   LogOut,
//   Mail,
//   Pencil,
//   Phone,
//   ShieldCheck,
//   UserRound,
//   X,
// } from 'lucide-react-native';
// import { useAuth } from '../../context/AuthContext';
// import api from '../../services/api';

// type Language = 'en' | 'mr' | 'hi';

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   card: '#FFFBF7',
//   pale: '#F5E0CC',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.14)',
//   white: '#FFFFFF',
//   danger: '#B42318',
// };

// const COPY = {
//   en: {
//     title: 'My Profile',
//     subtitle: 'Manage your personal information',
//     personal: 'Personal information',
//     fullName: 'Full name',
//     username: 'Username',
//     mobile: 'Mobile number',
//     email: 'Email address',
//     save: 'Save changes',
//     edit: 'Edit',
//     cancel: 'Cancel',
//     change: 'Change language',
//     memberSince: 'Member since',
//     accountStatus: 'Status',
//     active: 'Active',
//     settings: 'Settings',
//     logout: 'Log out',
//     confirmLogout: 'Are you sure you want to log out?',
//     yes: 'Log out',
//     required: 'Please enter your full name and mobile number.',
//     invalidMobile: 'Please enter a valid 10-digit mobile number.',
//     invalidEmail: 'Please enter a valid email address.',
//     saved: 'Profile updated',
//     savedMessage: 'Your profile details have been updated.',
//     failed: 'Unable to update profile',
//     retry: 'Please try again.',
//     noChanges: 'No changes to save.',
//     customer: 'Customer',
//     language: 'Language',
//     notAdded: 'Not added',
//     gateTitle: 'Login required to continue',
//     gateText:
//       'Login or create an account to view and manage your profile, bookings and saved details.',
//     gateButton: 'Login / Register',
//   },
//   mr: {
//     title: 'माझे प्रोफाइल',
//     subtitle: 'तुमची वैयक्तिक माहिती व्यवस्थापित करा',
//     personal: 'वैयक्तिक माहिती',
//     fullName: 'पूर्ण नाव',
//     username: 'युजरनेम',
//     mobile: 'मोबाईल नंबर',
//     email: 'ईमेल पत्ता',
//     save: 'बदल सेव्ह करा',
//     edit: 'संपादित करा',
//     cancel: 'रद्द करा',
//     change: 'भाषा बदला',
//     memberSince: 'सदस्य तारीख',
//     accountStatus: 'स्थिती',
//     active: 'सक्रिय',
//     settings: 'सेटिंग्ज',
//     logout: 'लॉग आउट',
//     confirmLogout: 'तुम्हाला लॉग आउट करायचे आहे का?',
//     yes: 'लॉग आउट',
//     required: 'कृपया पूर्ण नाव आणि मोबाईल नंबर टाका.',
//     invalidMobile: 'कृपया योग्य 10 अंकी मोबाईल नंबर टाका.',
//     invalidEmail: 'कृपया योग्य ईमेल पत्ता टाका.',
//     saved: 'प्रोफाइल अपडेट झाले',
//     savedMessage: 'तुमची प्रोफाइल माहिती अपडेट झाली आहे.',
//     failed: 'प्रोफाइल अपडेट करता आले नाही',
//     retry: 'कृपया पुन्हा प्रयत्न करा.',
//     noChanges: 'सेव्ह करण्यासाठी बदल नाहीत.',
//     customer: 'ग्राहक',
//     language: 'भाषा',
//     notAdded: 'जोडलेले नाही',
//     gateTitle: 'पुढे जाण्यासाठी लॉगिन करा',
//     gateText:
//       'तुमचे प्रोफाइल, बुकिंग आणि सेव्ह केलेली माहिती पाहण्यासाठी लॉगिन करा किंवा नवीन खाते तयार करा.',
//     gateButton: 'लॉगिन / नोंदणी करा',
//   },
//   hi: {
//     title: 'मेरी प्रोफाइल',
//     subtitle: 'अपनी व्यक्तिगत जानकारी प्रबंधित करें',
//     personal: 'व्यक्तिगत जानकारी',
//     fullName: 'पूरा नाम',
//     username: 'यूज़रनेम',
//     mobile: 'मोबाइल नंबर',
//     email: 'ईमेल पता',
//     save: 'बदलाव सेव करें',
//     edit: 'बदलें',
//     cancel: 'रद्द करें',
//     change: 'भाषा बदलें',
//     memberSince: 'सदस्य तारीख',
//     accountStatus: 'स्थिति',
//     active: 'सक्रिय',
//     settings: 'सेटिंग्स',
//     logout: 'लॉग आउट',
//     confirmLogout: 'क्या आप लॉग आउट करना चाहते हैं?',
//     yes: 'लॉग आउट',
//     required: 'कृपया पूरा नाम और मोबाइल नंबर दर्ज करें।',
//     invalidMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     invalidEmail: 'कृपया सही ईमेल पता दर्ज करें।',
//     saved: 'प्रोफाइल अपडेट हुई',
//     savedMessage: 'आपकी प्रोफाइल जानकारी अपडेट हो गई है।',
//     failed: 'प्रोफाइल अपडेट नहीं हो सकी',
//     retry: 'कृपया दोबारा प्रयास करें।',
//     noChanges: 'सेव करने के लिए कोई बदलाव नहीं है।',
//     customer: 'ग्राहक',
//     language: 'भाषा',
//     notAdded: 'जोड़ा नहीं गया',
//     gateTitle: 'जारी रखने के लिए लॉगिन करें',
//     gateText:
//       'अपनी प्रोफाइल, बुकिंग और सेव की हुई जानकारी देखने के लिए लॉगिन करें या नया अकाउंट बनाएं।',
//     gateButton: 'लॉगिन / रजिस्टर करें',
//   },
// } as const;

// const LANGUAGE_NAME: Record<Language, string> = {
//   en: 'English',
//   mr: 'मराठी',
//   hi: 'हिन्दी',
// };

// function formatMemberSince(value?: string | null, language: Language = 'en') {
//   if (!value) return '—';
//   const date = new Date(value);
//   if (Number.isNaN(date.getTime())) return '—';
//   const locale =
//     language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
//   return date.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
// }

// export default function ProfileScreen({ language, onChangeLanguage }: Props) {
//   const insets = useSafeAreaInsets();
//   const navigation = useNavigation<any>();
//   const { user, logout, refreshProfile } = useAuth();
//   const t = COPY[language] ?? COPY.en;

//   const [name, setName] = useState('');
//   const [username, setUsername] = useState('');
//   const [mobile, setMobile] = useState('');
//   const [email, setEmail] = useState('');
//   const [saving, setSaving] = useState(false);
//   const [editing, setEditing] = useState(false);

//   // Root auth flow kholta hai (same as Payment screen).
//   const openLogin = () => {
//     const rootNavigation: any =
//       navigation.getParent?.()?.getParent?.() ?? navigation.getParent?.();

//     if (rootNavigation?.navigate) {
//       rootNavigation.navigate('Auth', {
//         screen: 'Login',
//         params: { returnTo: 'Profile' },
//       });
//       return;
//     }

//     navigation.navigate('Auth', {
//       screen: 'Login',
//       params: { returnTo: 'Profile' },
//     });
//   };

//   const resetFields = () => {
//     setName(user?.name || '');
//     setUsername(user?.username || '');
//     setMobile(user?.mobile_number || '');
//     setEmail(user?.email || '');
//   };

//   useEffect(() => {
//     resetFields();
//     if (!user) setEditing(false);
//     // eslint-disable-next-line react-hooks/exhaustive-deps
//   }, [user]);

//   const initials = useMemo(() => {
//     const words = (name || t.customer).trim().split(/\s+/).filter(Boolean);
//     return (
//       words
//         .slice(0, 2)
//         .map(word => word[0]?.toUpperCase())
//         .join('') || 'C'
//     );
//   }, [name, t.customer]);

//   const hasChanges =
//     name.trim() !== (user?.name || '') ||
//     username.trim() !== (user?.username || '') ||
//     mobile.trim() !== (user?.mobile_number || '') ||
//     email.trim() !== (user?.email || '');

//   const handleCancelEdit = () => {
//     resetFields();
//     setEditing(false);
//   };

//   const handleSave = async () => {
//     const cleanName = name.trim();
//     const cleanMobile = mobile.replace(/\D/g, '');
//     const cleanEmail = email.trim();
//     const cleanUsername = username.trim();

//     if (!cleanName || !cleanMobile) {
//       Alert.alert(t.title, t.required);
//       return;
//     }
//     if (!/^\d{10}$/.test(cleanMobile)) {
//       Alert.alert(t.title, t.invalidMobile);
//       return;
//     }
//     if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
//       Alert.alert(t.title, t.invalidEmail);
//       return;
//     }
//     if (!hasChanges) {
//       Alert.alert(t.title, t.noChanges);
//       return;
//     }

//     setSaving(true);
//     try {
//       // Expected customer endpoint. If your backend route differs, update this URL only.
//       await api.put('/user/profile', {
//         name: cleanName,
//         username: cleanUsername,
//         mobile_number: cleanMobile,
//         email: cleanEmail || null,
//       });
//       await refreshProfile();
//       setEditing(false);
//       Alert.alert(t.saved, t.savedMessage);
//     } catch (error: any) {
//       const message =
//         error?.response?.data?.message ||
//         error?.response?.data?.error ||
//         error?.message ||
//         t.retry;
//       Alert.alert(t.failed, String(message));
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleLogout = () => {
//     Alert.alert(t.logout, t.confirmLogout, [
//       { text: t.cancel, style: 'cancel' },
//       {
//         text: t.yes,
//         style: 'destructive',
//         onPress: async () => {
//           await logout();
//         },
//       },
//     ]);
//   };

//   const accountActive = String(user?.status || '').toLowerCase() === 'active';
//   const statusText = user?.status
//     ? accountActive
//       ? t.active
//       : user.status
//     : '—';

//   // LOGIN GATE

//   if (!user) {
//     return (
//       <View style={[styles.screen, { paddingTop: insets.top }]}>
//         <StatusBar barStyle="light-content" />

//         <ScrollView
//           style={styles.scroll}
//           contentContainerStyle={[
//             styles.gateContent,
//             { paddingBottom: Math.max(insets.bottom, 20) + 28 },
//           ]}
//           showsVerticalScrollIndicator={false}
//         >
//           <View style={styles.gateCard}>
//             <View style={styles.gateIconWrap}>
//               <Text style={styles.gateIcon}>ॐ</Text>
//             </View>

//             <Text style={styles.gateTitle}>{t.gateTitle}</Text>

//             <Text style={styles.gateText}>{t.gateText}</Text>

//             <Pressable
//               onPress={openLogin}
//               style={({ pressed }) => [
//                 styles.gateButton,
//                 pressed && styles.pressed,
//               ]}
//             >
//               <Text style={styles.gateButtonText}>{t.gateButton}</Text>
//             </Pressable>
//           </View>

//           <View style={styles.footer}>
//             <Text style={styles.footerBrand}>PUNYAKALP</Text>
//             <Text style={styles.footerText}>
//               A journey towards divine blessings
//             </Text>
//           </View>
//         </ScrollView>
//       </View>
//     );
//   }

//   return (
//     <KeyboardAvoidingView
//       style={styles.flex}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <StatusBar barStyle="light-content" />

//       <View style={[styles.screen, { paddingTop: insets.top }]}>
//         <ScrollView
//           style={styles.scroll}
//           contentContainerStyle={{
//             paddingBottom: Math.max(insets.bottom, 20) + 28,
//           }}
//           keyboardShouldPersistTaps="handled"
//           showsVerticalScrollIndicator={false}
//         >
//           {/* HERO */}

//           <View style={styles.hero}>
//             <Text style={styles.eyebrow}>PUNYAKALP</Text>

//             <View style={styles.avatarRing}>
//               <View style={styles.avatar}>
//                 <Text style={styles.avatarText}>{initials}</Text>
//               </View>
//             </View>

//             <Text style={styles.profileName} numberOfLines={1}>
//               {user?.name || t.customer}
//             </Text>

//             <Text style={styles.profileUsername} numberOfLines={1}>
//               {user?.username ? `@${user.username}` : t.subtitle}
//             </Text>

//             <View style={styles.rolePill}>
//               <ShieldCheck size={13} color="#F4D17E" />
//               <Text style={styles.roleText}>{user?.role || t.customer}</Text>
//             </View>
//           </View>

//           {/* STATS */}

//           <View style={styles.statsCard}>
//             <View style={styles.statItem}>
//               <CalendarDays size={18} color={C.orange} />
//               <Text style={styles.statValue}>
//                 {formatMemberSince(user?.created_at, language)}
//               </Text>
//               <Text style={styles.statLabel}>{t.memberSince}</Text>
//             </View>

//             <View style={styles.statDivider} />

//             <View style={styles.statItem}>
//               <View
//                 style={[
//                   styles.statusDot,
//                   { backgroundColor: accountActive ? '#42C878' : C.muted },
//                 ]}
//               />
//               <Text style={styles.statValue}>{statusText}</Text>
//               <Text style={styles.statLabel}>{t.accountStatus}</Text>
//             </View>

//             <View style={styles.statDivider} />

//             <View style={styles.statItem}>
//               <Languages size={18} color={C.orange} />
//               <Text style={styles.statValue}>{LANGUAGE_NAME[language]}</Text>
//               <Text style={styles.statLabel}>{t.language}</Text>
//             </View>
//           </View>

//           {/* PERSONAL INFORMATION */}

//           <View style={styles.card}>
//             <View style={styles.cardHeader}>
//               <Text style={styles.sectionTitle}>{t.personal}</Text>

//               {editing ? (
//                 <Pressable
//                   onPress={handleCancelEdit}
//                   disabled={saving}
//                   style={styles.editChip}
//                   hitSlop={8}
//                 >
//                   <X size={14} color={C.primary} />
//                   <Text style={styles.editChipText}>{t.cancel}</Text>
//                 </Pressable>
//               ) : (
//                 <Pressable
//                   onPress={() => setEditing(true)}
//                   style={styles.editChip}
//                   hitSlop={8}
//                 >
//                   <Pencil size={14} color={C.primary} />
//                   <Text style={styles.editChipText}>{t.edit}</Text>
//                 </Pressable>
//               )}
//             </View>

//             {editing ? (
//               <View style={styles.formWrap}>
//                 <Field
//                   label={t.fullName}
//                   value={name}
//                   onChangeText={setName}
//                   placeholder={t.fullName}
//                   autoCapitalize="words"
//                   icon={<UserRound size={18} color={C.gold} />}
//                 />
//                 <Field
//                   label={t.username}
//                   value={username}
//                   onChangeText={setUsername}
//                   placeholder={t.username}
//                   autoCapitalize="none"
//                   icon={<AtSign size={18} color={C.gold} />}
//                 />
//                 <Field
//                   label={t.mobile}
//                   value={mobile}
//                   onChangeText={value =>
//                     setMobile(value.replace(/\D/g, '').slice(0, 10))
//                   }
//                   placeholder="10-digit mobile number"
//                   keyboardType="phone-pad"
//                   maxLength={10}
//                   icon={<Phone size={18} color={C.gold} />}
//                 />
//                 <Field
//                   label={t.email}
//                   value={email}
//                   onChangeText={setEmail}
//                   placeholder="name@example.com"
//                   keyboardType="email-address"
//                   autoCapitalize="none"
//                   icon={<Mail size={18} color={C.gold} />}
//                 />

//                 <Pressable
//                   onPress={handleSave}
//                   disabled={saving || !hasChanges}
//                   style={({ pressed }) => [
//                     styles.saveButton,
//                     (!hasChanges || saving) && styles.saveButtonDisabled,
//                     pressed && !saving ? styles.pressed : null,
//                   ]}
//                 >
//                   {saving ? (
//                     <ActivityIndicator color={C.white} />
//                   ) : (
//                     <>
//                       <Check size={18} color={C.white} />
//                       <Text style={styles.saveButtonText}>{t.save}</Text>
//                     </>
//                   )}
//                 </Pressable>
//               </View>
//             ) : (
//               <View>
//                 <InfoRow
//                   icon={<UserRound size={19} color={C.gold} />}
//                   label={t.fullName}
//                   value={user?.name || t.notAdded}
//                 />
//                 <InfoRow
//                   icon={<AtSign size={19} color={C.gold} />}
//                   label={t.username}
//                   value={user?.username || t.notAdded}
//                 />
//                 <InfoRow
//                   icon={<Phone size={19} color={C.gold} />}
//                   label={t.mobile}
//                   value={user?.mobile_number || t.notAdded}
//                 />
//                 <InfoRow
//                   icon={<Mail size={19} color={C.gold} />}
//                   label={t.email}
//                   value={user?.email || t.notAdded}
//                   last
//                 />
//               </View>
//             )}
//           </View>

//           {/* SETTINGS */}

//           <View style={styles.card}>
//             <Text style={styles.sectionTitle}>{t.settings}</Text>

//             <Pressable
//               onPress={onChangeLanguage}
//               style={({ pressed }) => [
//                 styles.menuRow,
//                 pressed && styles.pressed,
//               ]}
//             >
//               <View style={styles.menuIcon}>
//                 <Languages size={20} color={C.gold} />
//               </View>

//               <View style={styles.menuCopy}>
//                 <Text style={styles.menuTitle}>{t.change}</Text>
//                 <Text style={styles.menuSubtitle}>
//                   {t.language}: {LANGUAGE_NAME[language]}
//                 </Text>
//               </View>

//               <ChevronRight size={20} color={C.gold} />
//             </Pressable>

//             <Pressable
//               onPress={handleLogout}
//               style={({ pressed }) => [
//                 styles.menuRow,
//                 styles.menuRowLast,
//                 pressed && styles.pressed,
//               ]}
//             >
//               <View style={[styles.menuIcon, styles.menuIconDanger]}>
//                 <LogOut size={20} color={C.danger} />
//               </View>

//               <View style={styles.menuCopy}>
//                 <Text style={[styles.menuTitle, { color: C.danger }]}>
//                   {t.logout}
//                 </Text>
//               </View>

//               <ChevronRight size={20} color={C.danger} />
//             </Pressable>
//           </View>

//           {/* FOOTER */}

//           <View style={styles.footer}>
//             <Text style={styles.footerOm}>ॐ</Text>
//             <Text style={styles.footerBrand}>PUNYAKALP</Text>
//             <Text style={styles.footerText}>
//               A journey towards divine blessings
//             </Text>
//           </View>
//         </ScrollView>
//       </View>
//     </KeyboardAvoidingView>
//   );
// }

// type FieldProps = {
//   label: string;
//   value: string;
//   onChangeText: (value: string) => void;
//   placeholder: string;
//   keyboardType?: 'default' | 'email-address' | 'phone-pad';
//   autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
//   maxLength?: number;
//   icon?: React.ReactNode;
// };

// function Field({
//   label,
//   value,
//   onChangeText,
//   placeholder,
//   keyboardType = 'default',
//   autoCapitalize = 'sentences',
//   maxLength,
//   icon,
// }: FieldProps) {
//   return (
//     <View style={styles.field}>
//       <Text style={styles.fieldLabel}>{label}</Text>
//       <View style={styles.inputWrap}>
//         {icon}
//         <TextInput
//           value={value}
//           onChangeText={onChangeText}
//           placeholder={placeholder}
//           placeholderTextColor="#A89489"
//           style={styles.input}
//           keyboardType={keyboardType}
//           autoCapitalize={autoCapitalize}
//           maxLength={maxLength}
//           selectionColor={C.primary}
//         />
//       </View>
//     </View>
//   );
// }

// function InfoRow({
//   icon,
//   label,
//   value,
//   last,
// }: {
//   icon: React.ReactNode;
//   label: string;
//   value: string;
//   last?: boolean;
// }) {
//   return (
//     <View style={[styles.infoRow, last && styles.infoRowLast]}>
//       <View style={styles.infoIcon}>{icon}</View>
//       <View style={styles.infoCopy}>
//         <Text style={styles.infoLabel}>{label}</Text>
//         <Text style={styles.infoValue} numberOfLines={1}>
//           {value}
//         </Text>
//       </View>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   flex: { flex: 1 },

//   screen: {
//     flex: 1,
//     backgroundColor: C.dark,
//   },

//   scroll: {
//     backgroundColor: C.cream,
//   },

//   // LOGIN GATE

//   gateContent: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     padding: 20,
//   },

//   gateCard: {
//     backgroundColor: C.card,
//     borderRadius: 22,
//     padding: 24,
//     borderWidth: 1,
//     borderColor: C.gold,
//     alignItems: 'center',
//     gap: 12,
//     elevation: 4,
//     shadowColor: C.dark,
//     shadowOpacity: 0.12,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//   },

//   gateIconWrap: {
//     width: 76,
//     height: 76,
//     borderRadius: 38,
//     backgroundColor: C.dark,
//     borderWidth: 2,
//     borderColor: C.gold,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   gateIcon: {
//     color: C.gold,
//     fontSize: 38,
//     fontWeight: '800',
//   },

//   gateTitle: {
//     color: C.dark,
//     fontSize: 21,
//     fontWeight: '900',
//     textAlign: 'center',
//     letterSpacing: -0.3,
//     marginTop: 4,
//   },

//   gateText: {
//     color: C.muted,
//     fontSize: 14,
//     lineHeight: 21,
//     textAlign: 'center',
//   },

//   gateButton: {
//     width: '100%',
//     minHeight: 52,
//     backgroundColor: C.primary,
//     borderRadius: 26,
//     borderWidth: 1.5,
//     borderColor: C.gold,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginTop: 8,
//   },

//   gateButtonText: {
//     color: C.white,
//     fontSize: 15,
//     fontWeight: '900',
//   },

//   // HERO

//   hero: {
//     backgroundColor: C.dark,
//     alignItems: 'center',
//     paddingTop: 14,
//     paddingBottom: 54,
//     paddingHorizontal: 20,
//     borderBottomLeftRadius: 30,
//     borderBottomRightRadius: 30,
//   },

//   eyebrow: {
//     color: '#E7C9B5',
//     fontSize: 11,
//     fontWeight: '900',
//     letterSpacing: 3,
//   },

//   avatarRing: {
//     marginTop: 18,
//     width: 100,
//     height: 100,
//     borderRadius: 50,
//     borderWidth: 2.5,
//     borderColor: C.gold,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'rgba(200,150,12,0.12)',
//   },

//   avatar: {
//     width: 84,
//     height: 84,
//     borderRadius: 42,
//     backgroundColor: C.cream,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   avatarText: {
//     color: C.primary,
//     fontSize: 30,
//     fontWeight: '900',
//   },

//   profileName: {
//     color: '#FFD98B',
//     fontSize: 24,
//     fontWeight: '900',
//     marginTop: 14,
//     letterSpacing: -0.3,
//   },

//   profileUsername: {
//     color: '#E7C9B5',
//     fontSize: 13,
//     fontWeight: '500',
//     marginTop: 4,
//   },

//   rolePill: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginTop: 12,
//     paddingHorizontal: 13,
//     paddingVertical: 6,
//     borderRadius: 20,
//     backgroundColor: C.primary,
//     borderWidth: 1,
//     borderColor: 'rgba(200,150,12,0.55)',
//   },

//   roleText: {
//     color: C.cream,
//     fontSize: 11,
//     fontWeight: '800',
//     textTransform: 'capitalize',
//     letterSpacing: 0.3,
//   },

//   // STATS

//   statsCard: {
//     marginHorizontal: 17,
//     marginTop: -30,
//     flexDirection: 'row',
//     alignItems: 'center',
//     backgroundColor: C.card,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: C.gold,
//     paddingVertical: 16,
//     elevation: 4,
//     shadowColor: C.dark,
//     shadowOpacity: 0.12,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//   },

//   statItem: {
//     flex: 1,
//     alignItems: 'center',
//     gap: 6,
//     paddingHorizontal: 6,
//   },

//   statDivider: {
//     width: 1,
//     height: 40,
//     backgroundColor: C.border,
//   },

//   statValue: {
//     color: C.dark,
//     fontSize: 13,
//     fontWeight: '900',
//     textAlign: 'center',
//   },

//   statLabel: {
//     color: C.muted,
//     fontSize: 11,
//     fontWeight: '600',
//     textAlign: 'center',
//   },

//   statusDot: {
//     width: 12,
//     height: 12,
//     borderRadius: 6,
//     marginVertical: 3,
//   },

//   // CARDS

//   card: {
//     marginHorizontal: 17,
//     marginTop: 18,
//     backgroundColor: C.card,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: C.border,
//     padding: 16,
//   },

//   cardHeader: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 6,
//   },

//   sectionTitle: {
//     color: C.dark,
//     fontSize: 16,
//     fontWeight: '900',
//     letterSpacing: -0.2,
//   },

//   editChip: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     paddingHorizontal: 12,
//     paddingVertical: 7,
//     borderRadius: 18,
//     backgroundColor: C.pale,
//   },

//   editChipText: {
//     color: C.primary,
//     fontSize: 12,
//     fontWeight: '900',
//   },

//   // INFO ROWS

//   infoRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 13,
//     paddingVertical: 13,
//     borderBottomWidth: 1,
//     borderBottomColor: C.border,
//   },

//   infoRowLast: {
//     borderBottomWidth: 0,
//     paddingBottom: 4,
//   },

//   infoIcon: {
//     width: 40,
//     height: 40,
//     borderRadius: 13,
//     backgroundColor: C.pale,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   infoCopy: {
//     flex: 1,
//   },

//   infoLabel: {
//     color: C.muted,
//     fontSize: 11,
//     fontWeight: '600',
//   },

//   infoValue: {
//     color: C.dark,
//     fontSize: 14,
//     fontWeight: '800',
//     marginTop: 3,
//   },

//   // FORM

//   formWrap: {
//     gap: 14,
//     marginTop: 8,
//   },

//   field: {
//     gap: 7,
//   },

//   fieldLabel: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '800',
//   },

//   inputWrap: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     minHeight: 49,
//     borderWidth: 1,
//     borderColor: '#EAD8CC',
//     borderRadius: 13,
//     backgroundColor: C.white,
//     paddingHorizontal: 13,
//   },

//   input: {
//     flex: 1,
//     color: C.dark,
//     fontSize: 14,
//     paddingVertical: 10,
//   },

//   saveButton: {
//     minHeight: 50,
//     borderRadius: 26,
//     backgroundColor: C.primary,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 8,
//     marginTop: 4,
//     borderWidth: 1.5,
//     borderColor: C.gold,
//   },

//   saveButtonDisabled: {
//     backgroundColor: '#C9A69A',
//     borderColor: '#C9A69A',
//   },

//   saveButtonText: {
//     color: C.white,
//     fontSize: 14,
//     fontWeight: '900',
//   },

//   pressed: {
//     opacity: 0.75,
//   },

//   // MENU ROWS

//   menuRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 13,
//     paddingVertical: 13,
//     borderBottomWidth: 1,
//     borderBottomColor: C.border,
//   },

//   menuRowLast: {
//     borderBottomWidth: 0,
//     paddingBottom: 2,
//   },

//   menuIcon: {
//     width: 42,
//     height: 42,
//     borderRadius: 14,
//     backgroundColor: C.pale,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   menuIconDanger: {
//     backgroundColor: '#FDE8E5',
//   },

//   menuCopy: {
//     flex: 1,
//   },

//   menuTitle: {
//     color: C.dark,
//     fontSize: 14,
//     fontWeight: '900',
//   },

//   menuSubtitle: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '500',
//     marginTop: 3,
//   },

//   // FOOTER

//   footer: {
//     alignItems: 'center',
//     paddingVertical: 28,
//   },

//   footerOm: {
//     color: C.gold,
//     fontSize: 35,
//     fontWeight: '900',
//   },

//   footerBrand: {
//     color: C.primary,
//     fontSize: 13,
//     fontWeight: '900',
//     letterSpacing: 4,
//     marginTop: 5,
//   },

//   footerText: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '500',
//     marginTop: 6,
//   },
// });

import React, { useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  AtSign,
  CalendarDays,
  Check,
  ChevronRight,
  Languages,
  LogOut,
  Mail,
  MapPin,
  Pencil,
  Phone,
  ShieldCheck,
  UserRound,
  X,
} from 'lucide-react-native';
import { useAuth } from '../../context/AuthContext';
import api from '../../services/api';

type Language = 'en' | 'mr' | 'hi';

type Props = {
  language: Language;
  onChangeLanguage: () => void;
};

const C = {
  primary: '#8B1A1A',
  dark: '#3D0C02',
  orange: '#E8620A',
  gold: '#C8960C',
  cream: '#FFF9F5',
  card: '#FFFBF7',
  pale: '#F5E0CC',
  muted: '#80675B',
  border: 'rgba(61,12,2,0.14)',
  white: '#FFFFFF',
  danger: '#B42318',
};

const COPY = {
  en: {
    title: 'My Profile',
    subtitle: 'Manage your personal information',
    personal: 'Personal information',
    fullName: 'Full name',
    username: 'Username',
    mobile: 'Mobile number',
    email: 'Email address',
    dob: 'Date of birth',
    gender: 'Gender',
    address: 'Address',
    dobPlaceholder: 'YYYY-MM-DD',
    genderPlaceholder: 'Male / Female / Other',
    addressPlaceholder: 'Enter your full address',
    save: 'Save changes',
    edit: 'Edit',
    cancel: 'Cancel',
    change: 'Change language',
    memberSince: 'Member since',
    accountStatus: 'Status',
    active: 'Active',
    settings: 'Settings',
    logout: 'Log out',
    confirmLogout: 'Are you sure you want to log out?',
    yes: 'Log out',
    required: 'Please enter your full name.',
    invalidMobile: 'Please enter a valid 10-digit mobile number.',
    invalidEmail: 'Please enter a valid email address.',
    saved: 'Profile updated',
    savedMessage: 'Your profile details have been updated.',
    failed: 'Unable to update profile',
    retry: 'Please try again.',
    noChanges: 'No changes to save.',
    customer: 'Customer',
    language: 'Language',
    notAdded: 'Not added',
    gateTitle: 'Login required to continue',
    gateText:
      'Login or create an account to view and manage your profile, bookings and saved details.',
    gateButton: 'Login / Register',
  },
  mr: {
    title: 'माझे प्रोफाइल',
    subtitle: 'तुमची वैयक्तिक माहिती व्यवस्थापित करा',
    personal: 'वैयक्तिक माहिती',
    fullName: 'पूर्ण नाव',
    username: 'युजरनेम',
    mobile: 'मोबाईल नंबर',
    email: 'ईमेल पत्ता',
    dob: 'जन्मतारीख',
    gender: 'लिंग',
    address: 'पत्ता',
    dobPlaceholder: 'YYYY-MM-DD',
    genderPlaceholder: 'Male / Female / Other',
    addressPlaceholder: 'तुमचा पूर्ण पत्ता टाका',
    save: 'बदल सेव्ह करा',
    edit: 'संपादित करा',
    cancel: 'रद्द करा',
    change: 'भाषा बदला',
    memberSince: 'सदस्य तारीख',
    accountStatus: 'स्थिती',
    active: 'सक्रिय',
    settings: 'सेटिंग्ज',
    logout: 'लॉग आउट',
    confirmLogout: 'तुम्हाला लॉग आउट करायचे आहे का?',
    yes: 'लॉग आउट',
    required: 'कृपया पूर्ण नाव टाका.',
    invalidMobile: 'कृपया योग्य 10 अंकी मोबाईल नंबर टाका.',
    invalidEmail: 'कृपया योग्य ईमेल पत्ता टाका.',
    saved: 'प्रोफाइल अपडेट झाले',
    savedMessage: 'तुमची प्रोफाइल माहिती अपडेट झाली आहे.',
    failed: 'प्रोफाइल अपडेट करता आले नाही',
    retry: 'कृपया पुन्हा प्रयत्न करा.',
    noChanges: 'सेव्ह करण्यासाठी बदल नाहीत.',
    customer: 'ग्राहक',
    language: 'भाषा',
    notAdded: 'जोडलेले नाही',
    gateTitle: 'पुढे जाण्यासाठी लॉगिन करा',
    gateText:
      'तुमचे प्रोफाइल, बुकिंग आणि सेव्ह केलेली माहिती पाहण्यासाठी लॉगिन करा किंवा नवीन खाते तयार करा.',
    gateButton: 'लॉगिन / नोंदणी करा',
  },
  hi: {
    title: 'मेरी प्रोफाइल',
    subtitle: 'अपनी व्यक्तिगत जानकारी प्रबंधित करें',
    personal: 'व्यक्तिगत जानकारी',
    fullName: 'पूरा नाम',
    username: 'यूज़रनेम',
    mobile: 'मोबाइल नंबर',
    email: 'ईमेल पता',
    dob: 'जन्म तिथि',
    gender: 'लिंग',
    address: 'पता',
    dobPlaceholder: 'YYYY-MM-DD',
    genderPlaceholder: 'Male / Female / Other',
    addressPlaceholder: 'अपना पूरा पता दर्ज करें',
    save: 'बदलाव सेव करें',
    edit: 'बदलें',
    cancel: 'रद्द करें',
    change: 'भाषा बदलें',
    memberSince: 'सदस्य तारीख',
    accountStatus: 'स्थिति',
    active: 'सक्रिय',
    settings: 'सेटिंग्स',
    logout: 'लॉग आउट',
    confirmLogout: 'क्या आप लॉग आउट करना चाहते हैं?',
    yes: 'लॉग आउट',
    required: 'कृपया पूरा नाम दर्ज करें।',
    invalidMobile: 'कृपया सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    invalidEmail: 'कृपया सही ईमेल पता दर्ज करें।',
    saved: 'प्रोफाइल अपडेट हुई',
    savedMessage: 'आपकी प्रोफाइल जानकारी अपडेट हो गई है।',
    failed: 'प्रोफाइल अपडेट नहीं हो सकी',
    retry: 'कृपया दोबारा प्रयास करें।',
    noChanges: 'सेव करने के लिए कोई बदलाव नहीं है।',
    customer: 'ग्राहक',
    language: 'भाषा',
    notAdded: 'जोड़ा नहीं गया',
    gateTitle: 'जारी रखने के लिए लॉगिन करें',
    gateText:
      'अपनी प्रोफाइल, बुकिंग और सेव की हुई जानकारी देखने के लिए लॉगिन करें या नया अकाउंट बनाएं।',
    gateButton: 'लॉगिन / रजिस्टर करें',
  },
} as const;

const LANGUAGE_NAME: Record<Language, string> = {
  en: 'English',
  mr: 'मराठी',
  hi: 'हिन्दी',
};

function formatMemberSince(value?: string | null, language: Language = 'en') {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '—';
  const locale =
    language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
  return date.toLocaleDateString(locale, { month: 'short', year: 'numeric' });
}

function toDOBInput(value: unknown): string {
  if (!value) return '';

  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return '';
    const year = value.getUTCFullYear();
    const month = String(value.getUTCMonth() + 1).padStart(2, '0');
    const day = String(value.getUTCDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  }

  const raw = String(value).trim();
  if (!raw) return '';

  // MySQL DATE / ISO date: preserve the calendar date without timezone shifts.
  const match = raw.match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (match) return `${match[1]}-${match[2]}-${match[3]}`;

  // Handles JS Date strings such as "Sat Feb 02 2002 00:00:00 GMT...".
  const parsed = new Date(raw);
  if (Number.isNaN(parsed.getTime())) return '';

  const year = parsed.getFullYear();
  const month = String(parsed.getMonth() + 1).padStart(2, '0');
  const day = String(parsed.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDOB(value: unknown): string {
  const normalized = toDOBInput(value);
  if (!normalized) return '';
  const [year, month, day] = normalized.split('-');
  return `${day}/${month}/${year}`;
}

export default function ProfileScreen({ language, onChangeLanguage }: Props) {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();
  const { user, logout, refreshProfile } = useAuth();
  const t = COPY[language] ?? COPY.en;

  const [name, setName] = useState('');
  const [username, setUsername] = useState('');
  const [mobile, setMobile] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [gender, setGender] = useState('');
  const [address, setAddress] = useState('');
  const [saving, setSaving] = useState(false);
  const [editing, setEditing] = useState(false);

  // Root auth flow kholta hai (same as Payment screen).
  const openLogin = () => {
    const rootNavigation: any =
      navigation.getParent?.()?.getParent?.() ?? navigation.getParent?.();

    if (rootNavigation?.navigate) {
      rootNavigation.navigate('Auth', {
        screen: 'Login',
        params: { returnTo: 'Profile' },
      });
      return;
    }

    navigation.navigate('Auth', {
      screen: 'Login',
      params: { returnTo: 'Profile' },
    });
  };

  const resetFields = () => {
    setName(user?.name || '');
    setUsername(user?.username || '');
    setMobile(user?.mobile_number || '');
    setEmail(user?.email || '');
    setDob(toDOBInput(user?.dob));
    setGender(user?.gender || '');
    setAddress(user?.address || '');
  };

  useEffect(() => {
    resetFields();

    console.log('========== PROFILE USER DATA ==========');
    console.log('FULL USER:', JSON.stringify(user, null, 2));
    console.log('DOB:', user?.dob);
    console.log('GENDER:', user?.gender);
    console.log('ADDRESS:', user?.address);
    console.log('=======================================');

    if (!user) setEditing(false);

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user]);

  const initials = useMemo(() => {
    const words = (name || t.customer).trim().split(/\s+/).filter(Boolean);
    return (
      words
        .slice(0, 2)
        .map(word => word[0]?.toUpperCase())
        .join('') || 'C'
    );
  }, [name, t.customer]);

  const hasChanges =
    name.trim() !== (user?.name || '') ||
    email.trim() !== (user?.email || '') ||
    dob.trim() !== toDOBInput(user?.dob) ||
    gender.trim() !== (user?.gender || '') ||
    address.trim() !== (user?.address || '');

  const handleCancelEdit = () => {
    resetFields();
    setEditing(false);
  };

  const handleSave = async () => {
    const cleanName = name.trim();
    const cleanEmail = email.trim();
    const cleanDob = dob.trim();
    const cleanGender = gender.trim();
    const cleanAddress = address.trim();

    if (!cleanName) {
      Alert.alert(t.title, t.required);
      return;
    }

    if (cleanEmail && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      Alert.alert(t.title, t.invalidEmail);
      return;
    }

    if (cleanDob) {
      const dobMatch = cleanDob.match(/^(\d{4})-(\d{2})-(\d{2})$/);
      const validDate =
        dobMatch &&
        Number(dobMatch[2]) >= 1 &&
        Number(dobMatch[2]) <= 12 &&
        Number(dobMatch[3]) >= 1 &&
        Number(dobMatch[3]) <=
          new Date(Number(dobMatch[1]), Number(dobMatch[2]), 0).getDate();

      if (!validDate) {
        Alert.alert(t.title, 'Please enter a valid DOB in YYYY-MM-DD format.');
        return;
      }
    }

    if (cleanGender && !['Male', 'Female', 'Other'].includes(cleanGender)) {
      Alert.alert(t.title, 'Gender must be Male, Female or Other.');
      return;
    }

    if (!hasChanges) {
      Alert.alert(t.title, t.noChanges);
      return;
    }

    setSaving(true);
    try {
      await api.put('/user/profile', {
        name: cleanName,
        email: cleanEmail || null,
        dob: cleanDob || null,
        gender: cleanGender || null,
        address: cleanAddress || null,
      });

      await refreshProfile();
      setEditing(false);
      Alert.alert(t.saved, t.savedMessage);
    } catch (error: any) {
      const message =
        error?.response?.data?.message ||
        error?.response?.data?.error ||
        error?.message ||
        t.retry;
      Alert.alert(t.failed, String(message));
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    Alert.alert(t.logout, t.confirmLogout, [
      { text: t.cancel, style: 'cancel' },
      {
        text: t.yes,
        style: 'destructive',
        onPress: async () => {
          await logout();
        },
      },
    ]);
  };

  const accountActive = String(user?.status || '').toLowerCase() === 'active';
  const statusText = user?.status
    ? accountActive
      ? t.active
      : user.status
    : '—';

  // LOGIN GATE

  if (!user) {
    return (
      <View style={[styles.screen, { paddingTop: insets.top }]}>
        <StatusBar barStyle="light-content" />

        <ScrollView
          style={styles.scroll}
          contentContainerStyle={[
            styles.gateContent,
            { paddingBottom: Math.max(insets.bottom, 20) + 28 },
          ]}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.gateCard}>
            <View style={styles.gateIconWrap}>
              <Text style={styles.gateIcon}>ॐ</Text>
            </View>

            <Text style={styles.gateTitle}>{t.gateTitle}</Text>

            <Text style={styles.gateText}>{t.gateText}</Text>

            <Pressable
              onPress={openLogin}
              style={({ pressed }) => [
                styles.gateButton,
                pressed && styles.pressed,
              ]}
            >
              <Text style={styles.gateButtonText}>{t.gateButton}</Text>
            </Pressable>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerBrand}>PUNYAKALP</Text>
            <Text style={styles.footerText}>
              A journey towards divine blessings
            </Text>
          </View>
        </ScrollView>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.flex}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <StatusBar barStyle="light-content" />

      <View style={[styles.screen, { paddingTop: insets.top }]}>
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={{
            paddingBottom: Math.max(insets.bottom, 20) + 28,
          }}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          {/* HERO */}

          <View style={styles.hero}>
            <Text style={styles.eyebrow}>PUNYAKALP</Text>

            <View style={styles.avatarRing}>
              <View style={styles.avatar}>
                <Text style={styles.avatarText}>{initials}</Text>
              </View>
            </View>

            <Text style={styles.profileName} numberOfLines={1}>
              {user?.name || t.customer}
            </Text>

            <Text style={styles.profileUsername} numberOfLines={1}>
              {user?.username ? `@${user.username}` : t.subtitle}
            </Text>

            <View style={styles.rolePill}>
              <ShieldCheck size={13} color="#F4D17E" />
              <Text style={styles.roleText}>{user?.role || t.customer}</Text>
            </View>
          </View>

          {/* STATS */}

          <View style={styles.statsCard}>
            <View style={styles.statItem}>
              <CalendarDays size={18} color={C.orange} />
              <Text style={styles.statValue}>
                {formatMemberSince(user?.created_at, language)}
              </Text>
              <Text style={styles.statLabel}>{t.memberSince}</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <View
                style={[
                  styles.statusDot,
                  { backgroundColor: accountActive ? '#42C878' : C.muted },
                ]}
              />
              <Text style={styles.statValue}>{statusText}</Text>
              <Text style={styles.statLabel}>{t.accountStatus}</Text>
            </View>

            <View style={styles.statDivider} />

            <View style={styles.statItem}>
              <Languages size={18} color={C.orange} />
              <Text style={styles.statValue}>{LANGUAGE_NAME[language]}</Text>
              <Text style={styles.statLabel}>{t.language}</Text>
            </View>
          </View>

          {/* PERSONAL INFORMATION */}

          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.sectionTitle}>{t.personal}</Text>

              {editing ? (
                <Pressable
                  onPress={handleCancelEdit}
                  disabled={saving}
                  style={styles.editChip}
                  hitSlop={8}
                >
                  <X size={14} color={C.primary} />
                  <Text style={styles.editChipText}>{t.cancel}</Text>
                </Pressable>
              ) : (
                <Pressable
                  onPress={() => setEditing(true)}
                  style={styles.editChip}
                  hitSlop={8}
                >
                  <Pencil size={14} color={C.primary} />
                  <Text style={styles.editChipText}>{t.edit}</Text>
                </Pressable>
              )}
            </View>

            {editing ? (
              <View style={styles.formWrap}>
                <Field
                  label={t.fullName}
                  value={name}
                  onChangeText={setName}
                  placeholder={t.fullName}
                  autoCapitalize="words"
                  icon={<UserRound size={18} color={C.gold} />}
                />
                <Field
                  label={t.email}
                  value={email}
                  onChangeText={setEmail}
                  placeholder="name@example.com"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  icon={<Mail size={18} color={C.gold} />}
                />
                <Field
                  label={`${t.dob} (YYYY-MM-DD)`}
                  value={dob}
                  onChangeText={setDob}
                  placeholder={t.dobPlaceholder}
                  icon={<CalendarDays size={18} color={C.gold} />}
                />
                <Field
                  label={`${t.gender} (Male / Female / Other)`}
                  value={gender}
                  onChangeText={setGender}
                  placeholder={t.genderPlaceholder}
                  autoCapitalize="words"
                  icon={<UserRound size={18} color={C.gold} />}
                />
                <Field
                  label={t.address}
                  value={address}
                  onChangeText={setAddress}
                  placeholder={t.addressPlaceholder}
                  multiline
                  icon={<MapPin size={18} color={C.gold} />}
                />

                <Pressable
                  onPress={handleSave}
                  disabled={saving || !hasChanges}
                  style={({ pressed }) => [
                    styles.saveButton,
                    (!hasChanges || saving) && styles.saveButtonDisabled,
                    pressed && !saving ? styles.pressed : null,
                  ]}
                >
                  {saving ? (
                    <ActivityIndicator color={C.white} />
                  ) : (
                    <>
                      <Check size={18} color={C.white} />
                      <Text style={styles.saveButtonText}>{t.save}</Text>
                    </>
                  )}
                </Pressable>
              </View>
            ) : (
              <View>
                <InfoRow
                  icon={<UserRound size={19} color={C.gold} />}
                  label={t.fullName}
                  value={user?.name || t.notAdded}
                />
                <InfoRow
                  icon={<AtSign size={19} color={C.gold} />}
                  label={t.username}
                  value={user?.username || t.notAdded}
                />
                <InfoRow
                  icon={<Phone size={19} color={C.gold} />}
                  label={t.mobile}
                  value={user?.mobile_number || t.notAdded}
                />
                <InfoRow
                  icon={<Mail size={19} color={C.gold} />}
                  label={t.email}
                  value={user?.email || t.notAdded}
                />

                <InfoRow
                  icon={<CalendarDays size={19} color={C.gold} />}
                  label={t.dob}
                  value={
                    user && 'dob' in user && user.dob
                      ? formatDOB(user.dob)
                      : t.notAdded
                  }
                />

                <InfoRow
                  icon={<UserRound size={19} color={C.gold} />}
                  label={t.gender}
                  value={
                    user && 'gender' in user && typeof user.gender === 'string'
                      ? user.gender
                      : t.notAdded
                  }
                />
                <InfoRow
                  icon={<MapPin size={19} color={C.gold} />}
                  label={t.address}
                  value={
                    user &&
                    'address' in user &&
                    typeof user.address === 'string'
                      ? user.address
                      : t.notAdded
                  }
                  last
                />
              </View>
            )}
          </View>

          {/* SETTINGS */}

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>{t.settings}</Text>

            <Pressable
              onPress={onChangeLanguage}
              style={({ pressed }) => [
                styles.menuRow,
                pressed && styles.pressed,
              ]}
            >
              <View style={styles.menuIcon}>
                <Languages size={20} color={C.gold} />
              </View>

              <View style={styles.menuCopy}>
                <Text style={styles.menuTitle}>{t.change}</Text>
                <Text style={styles.menuSubtitle}>
                  {t.language}: {LANGUAGE_NAME[language]}
                </Text>
              </View>

              <ChevronRight size={20} color={C.gold} />
            </Pressable>

            <Pressable
              onPress={handleLogout}
              style={({ pressed }) => [
                styles.menuRow,
                styles.menuRowLast,
                pressed && styles.pressed,
              ]}
            >
              <View style={[styles.menuIcon, styles.menuIconDanger]}>
                <LogOut size={20} color={C.danger} />
              </View>

              <View style={styles.menuCopy}>
                <Text style={[styles.menuTitle, { color: C.danger }]}>
                  {t.logout}
                </Text>
              </View>

              <ChevronRight size={20} color={C.danger} />
            </Pressable>
          </View>

          {/* FOOTER */}

          <View style={styles.footer}>
            <Text style={styles.footerOm}>ॐ</Text>
            <Text style={styles.footerBrand}>PUNYAKALP</Text>
            <Text style={styles.footerText}>
              A journey towards divine blessings
            </Text>
          </View>
        </ScrollView>
      </View>
    </KeyboardAvoidingView>
  );
}

type FieldProps = {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  placeholder: string;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words' | 'characters';
  maxLength?: number;
  multiline?: boolean;
  icon?: React.ReactNode;
};

function Field({
  label,
  value,
  onChangeText,
  placeholder,
  keyboardType = 'default',
  autoCapitalize = 'sentences',
  maxLength,
  multiline = false,
  icon,
}: FieldProps) {
  return (
    <View style={styles.field}>
      <Text style={styles.fieldLabel}>{label}</Text>
      <View style={[styles.inputWrap, multiline && styles.multilineInputWrap]}>
        {icon}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor="#A89489"
          style={styles.input}
          keyboardType={keyboardType}
          autoCapitalize={autoCapitalize}
          maxLength={maxLength}
          multiline={multiline}
          numberOfLines={multiline ? 4 : 1}
          textAlignVertical={multiline ? 'top' : 'center'}
          selectionColor={C.primary}
        />
      </View>
    </View>
  );
}

function InfoRow({
  icon,
  label,
  value,
  last,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  last?: boolean;
}) {
  return (
    <View style={[styles.infoRow, last && styles.infoRowLast]}>
      <View style={styles.infoIcon}>{icon}</View>
      <View style={styles.infoCopy}>
        <Text style={styles.infoLabel}>{label}</Text>
        <Text style={styles.infoValue} numberOfLines={3}>
          {value}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },

  screen: {
    flex: 1,
    backgroundColor: C.dark,
  },

  scroll: {
    backgroundColor: C.cream,
  },

  // LOGIN GATE

  gateContent: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },

  gateCard: {
    backgroundColor: C.card,
    borderRadius: 22,
    padding: 24,
    borderWidth: 1,
    borderColor: C.gold,
    alignItems: 'center',
    gap: 12,
    elevation: 4,
    shadowColor: C.dark,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  gateIconWrap: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: C.dark,
    borderWidth: 2,
    borderColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
  },

  gateIcon: {
    color: C.gold,
    fontSize: 38,
    fontWeight: '800',
  },

  gateTitle: {
    color: C.dark,
    fontSize: 21,
    fontWeight: '900',
    textAlign: 'center',
    letterSpacing: -0.3,
    marginTop: 4,
  },

  gateText: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },

  gateButton: {
    width: '100%',
    minHeight: 52,
    backgroundColor: C.primary,
    borderRadius: 26,
    borderWidth: 1.5,
    borderColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },

  gateButtonText: {
    color: C.white,
    fontSize: 15,
    fontWeight: '900',
  },

  // HERO

  hero: {
    backgroundColor: C.dark,
    alignItems: 'center',
    paddingTop: 14,
    paddingBottom: 54,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  },

  eyebrow: {
    color: '#E7C9B5',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 3,
  },

  avatarRing: {
    marginTop: 18,
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 2.5,
    borderColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: 'rgba(200,150,12,0.12)',
  },

  avatar: {
    width: 84,
    height: 84,
    borderRadius: 42,
    backgroundColor: C.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarText: {
    color: C.primary,
    fontSize: 30,
    fontWeight: '900',
  },

  profileName: {
    color: '#FFD98B',
    fontSize: 24,
    fontWeight: '900',
    marginTop: 14,
    letterSpacing: -0.3,
  },

  profileUsername: {
    color: '#E7C9B5',
    fontSize: 13,
    fontWeight: '500',
    marginTop: 4,
  },

  rolePill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 12,
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 20,
    backgroundColor: C.primary,
    borderWidth: 1,
    borderColor: 'rgba(200,150,12,0.55)',
  },

  roleText: {
    color: C.cream,
    fontSize: 11,
    fontWeight: '800',
    textTransform: 'capitalize',
    letterSpacing: 0.3,
  },

  // STATS

  statsCard: {
    marginHorizontal: 17,
    marginTop: -30,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: C.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.gold,
    paddingVertical: 16,
    elevation: 4,
    shadowColor: C.dark,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  statItem: {
    flex: 1,
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 6,
  },

  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: C.border,
  },

  statValue: {
    color: C.dark,
    fontSize: 13,
    fontWeight: '900',
    textAlign: 'center',
  },

  statLabel: {
    color: C.muted,
    fontSize: 11,
    fontWeight: '600',
    textAlign: 'center',
  },

  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginVertical: 3,
  },

  // CARDS

  card: {
    marginHorizontal: 17,
    marginTop: 18,
    backgroundColor: C.card,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
  },

  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 6,
  },

  sectionTitle: {
    color: C.dark,
    fontSize: 16,
    fontWeight: '900',
    letterSpacing: -0.2,
  },

  editChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: 18,
    backgroundColor: C.pale,
  },

  editChipText: {
    color: C.primary,
    fontSize: 12,
    fontWeight: '900',
  },

  // INFO ROWS

  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },

  infoRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 4,
  },

  infoIcon: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoCopy: {
    flex: 1,
  },

  infoLabel: {
    color: C.muted,
    fontSize: 11,
    fontWeight: '600',
  },

  infoValue: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '800',
    marginTop: 3,
  },

  // FORM

  formWrap: {
    gap: 14,
    marginTop: 8,
  },

  field: {
    gap: 7,
  },

  fieldLabel: {
    color: C.muted,
    fontSize: 12,
    fontWeight: '800',
  },

  inputWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    minHeight: 49,
    borderWidth: 1,
    borderColor: '#EAD8CC',
    borderRadius: 13,
    backgroundColor: C.white,
    paddingHorizontal: 13,
  },

  input: {
    flex: 1,
    color: C.dark,
    fontSize: 14,
    paddingVertical: 10,
    minWidth: 0,
  },

  multilineInputWrap: {
    minHeight: 105,
    alignItems: 'flex-start',
    paddingTop: 12,
    paddingBottom: 8,
  },

  saveButton: {
    minHeight: 50,
    borderRadius: 26,
    backgroundColor: C.primary,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    marginTop: 4,
    borderWidth: 1.5,
    borderColor: C.gold,
  },

  saveButtonDisabled: {
    backgroundColor: '#C9A69A',
    borderColor: '#C9A69A',
  },

  saveButtonText: {
    color: C.white,
    fontSize: 14,
    fontWeight: '900',
  },

  pressed: {
    opacity: 0.75,
  },

  // MENU ROWS

  menuRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 13,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },

  menuRowLast: {
    borderBottomWidth: 0,
    paddingBottom: 2,
  },

  menuIcon: {
    width: 42,
    height: 42,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
  },

  menuIconDanger: {
    backgroundColor: '#FDE8E5',
  },

  menuCopy: {
    flex: 1,
  },

  menuTitle: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '900',
  },

  menuSubtitle: {
    color: C.muted,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 3,
  },

  // FOOTER

  footer: {
    alignItems: 'center',
    paddingVertical: 28,
  },

  footerOm: {
    color: C.gold,
    fontSize: 35,
    fontWeight: '900',
  },

  footerBrand: {
    color: C.primary,
    fontSize: 13,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 5,
  },

  footerText: {
    color: C.muted,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 6,
  },
});
