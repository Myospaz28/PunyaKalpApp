// import React, { useState } from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   ActivityIndicator,
// } from 'react-native';

// import { useAuth } from '../../context/AuthContext';
// import { Language } from '../../types/auth.types';

// type Props = {
//   language: Language;
//   onRegister: () => void;
// };

// const translations = {
//   en: {
//     welcome: 'Welcome Back!',
//     subtitle: 'Login to continue your spiritual journey',
//     mobile: 'Mobile Number',
//     mobilePlaceholder: 'Enter 10 digit mobile number',
//     password: 'Password',
//     passwordPlaceholder: 'Enter your password',
//     login: 'Login',
//     noAccount: "Don't have an account?",
//     register: 'Register',
//     brand: 'Your Spiritual Journey',
//     mobileError: 'Enter a valid 10 digit mobile number.',
//     passwordError: 'Please enter your password.',
//   },
//   mr: {
//     welcome: 'पुन्हा स्वागत आहे!',
//     subtitle: 'तुमचा आध्यात्मिक प्रवास सुरू ठेवा',
//     mobile: 'मोबाईल नंबर',
//     mobilePlaceholder: '१० अंकी मोबाईल नंबर टाका',
//     password: 'पासवर्ड',
//     passwordPlaceholder: 'तुमचा पासवर्ड टाका',
//     login: 'लॉगिन करा',
//     noAccount: 'खाते नाही?',
//     register: 'नोंदणी करा',
//     brand: 'तुमचा आध्यात्मिक प्रवास',
//     mobileError: 'योग्य १० अंकी मोबाईल नंबर टाका.',
//     passwordError: 'कृपया पासवर्ड टाका.',
//   },
//   hi: {
//     welcome: 'वापस स्वागत है!',
//     subtitle: 'अपनी आध्यात्मिक यात्रा जारी रखें',
//     mobile: 'मोबाइल नंबर',
//     mobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
//     password: 'पासवर्ड',
//     passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
//     login: 'लॉगिन करें',
//     noAccount: 'खाता नहीं है?',
//     register: 'रजिस्टर करें',
//     brand: 'आपकी आध्यात्मिक यात्रा',
//     mobileError: 'सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     passwordError: 'कृपया पासवर्ड दर्ज करें।',
//   },
// };

// export default function LoginScreen({
//   language,
//   onRegister,
// }: Props) {
//   const { login } = useAuth();

//   const t = translations[language];

//   const [mobile, setMobile] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleLogin = async () => {
//     setError('');

//     const normalizedMobile = mobile.replace(/\D/g, '');

//     if (normalizedMobile.length !== 10) {
//       setError(t.mobileError);
//       return;
//     }

//     if (!password.trim()) {
//       setError(t.passwordError);
//       return;
//     }

//     try {
//       setLoading(true);

//       await login({
//         mobile_number: normalizedMobile,
//         password,
//       });
//     } catch (err: any) {
//       setError(
//         err?.response?.data?.message ||
//         err?.message ||
//         'Unable to login. Please try again.'
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scrollContent}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.brandSection}>
//           <Text style={styles.om}>ॐ</Text>

//           <Text style={styles.brand}>
//             पुण्यकल्प
//           </Text>

//           <Text style={styles.brandEnglish}>
//             PUNYAKALP
//           </Text>

//           <Text style={styles.brandDescription}>
//             {t.brand}
//           </Text>
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.heading}>
//             {t.welcome}
//           </Text>

//           <Text style={styles.subtitle}>
//             {t.subtitle}
//           </Text>

//           {error ? (
//             <View style={styles.errorBox}>
//               <Text style={styles.errorText}>
//                 {error}
//               </Text>
//             </View>
//           ) : null}

//           <Text style={styles.label}>{t.mobile}</Text>

//           <TextInput
//             style={styles.input}
//             placeholder={t.mobilePlaceholder}
//             placeholderTextColor="#999"
//             keyboardType="phone-pad"
//             maxLength={10}
//             value={mobile}
//             onChangeText={(value) => {
//               setMobile(value.replace(/\D/g, ''));
//               setError('');
//             }}
//           />

//           <Text style={styles.label}>{t.password}</Text>

//           <View style={styles.passwordContainer}>
//             <TextInput
//               style={styles.passwordInput}
//               placeholder={t.passwordPlaceholder}
//               placeholderTextColor="#999"
//               secureTextEntry={!showPassword}
//               value={password}
//               onChangeText={setPassword}
//             />

//             <Pressable
//               onPress={() => setShowPassword(!showPassword)}
//             >
//               <Text style={styles.showPassword}>
//                 {showPassword ? 'Hide' : 'Show'}
//               </Text>
//             </Pressable>
//           </View>

//           <Pressable
//             style={[
//               styles.loginButton,
//               loading && styles.disabledButton,
//             ]}
//             onPress={handleLogin}
//             disabled={loading}
//           >
//             {loading ? (
//               <ActivityIndicator color="#FFFFFF" />
//             ) : (
//               <Text style={styles.loginButtonText}>
//                 {t.login} →
//               </Text>
//             )}
//           </Pressable>

//           <View style={styles.registerRow}>
//             <Text style={styles.registerText}>
//               {t.noAccount}
//             </Text>

//             <Pressable onPress={onRegister}>
//               <Text style={styles.registerLink}>
//                 {t.register}
//               </Text>
//             </Pressable>
//           </View>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//   },
//   scrollContent: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     padding: 22,
//   },
//   brandSection: {
//     alignItems: 'center',
//     marginBottom: 28,
//   },
//   om: {
//     fontSize: 44,
//     color: '#A52A16',
//   },
//   brand: {
//     fontSize: 29,
//     fontWeight: 'bold',
//     color: '#8B1E10',
//     marginTop: 5,
//   },
//   brandEnglish: {
//     fontSize: 11,
//     letterSpacing: 4,
//     color: '#B76A30',
//     marginTop: 4,
//   },
//   brandDescription: {
//     fontSize: 13,
//     color: '#967E71',
//     marginTop: 13,
//   },
//   card: {
//     backgroundColor: '#FFFFFF',
//     padding: 23,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#F0DED0',
//     elevation: 3,
//   },
//   heading: {
//     fontSize: 25,
//     fontWeight: 'bold',
//     color: '#7F160D',
//   },
//   subtitle: {
//     color: '#777',
//     fontSize: 13,
//     marginTop: 7,
//     marginBottom: 23,
//   },
//   label: {
//     color: '#4A2920',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 8,
//     marginTop: 15,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#EADBD0',
//     borderRadius: 12,
//     paddingHorizontal: 14,
//     paddingVertical: 14,
//     color: '#333',
//     backgroundColor: '#FFFCF9',
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#EADBD0',
//     borderRadius: 12,
//     paddingHorizontal: 14,
//     backgroundColor: '#FFFCF9',
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 14,
//     color: '#333',
//   },
//   showPassword: {
//     color: '#A52A16',
//     fontWeight: '600',
//   },
//   loginButton: {
//     backgroundColor: '#8B1E10',
//     padding: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 27,
//   },
//   disabledButton: {
//     opacity: 0.7,
//   },
//   loginButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   registerRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 24,
//     gap: 5,
//     flexWrap: 'wrap',
//   },
//   registerText: {
//     color: '#777',
//     fontSize: 13,
//   },
//   registerLink: {
//     color: '#A52A16',
//     fontWeight: 'bold',
//     fontSize: 13,
//   },
//   errorBox: {
//     backgroundColor: '#FFF0F0',
//     borderColor: '#F3B4B4',
//     borderWidth: 1,
//     padding: 11,
//     borderRadius: 9,
//     marginBottom: 10,
//   },
//   errorText: {
//     color: '#C62828',
//     fontSize: 13,
//   },
// });

// import React, { useState } from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   ActivityIndicator,
// } from 'react-native';

// import { useAuth } from '../../context/AuthContext';
// import { Language } from '../../types/auth.types';

// type Props = {
//   language: Language;
//   onRegister: () => void;
//   onLoginSuccess?: () => void;
// };

// const translations = {
//   en: {
//     welcome: 'Welcome Back!',
//     subtitle: 'Login to continue your spiritual journey',
//     mobile: 'Mobile Number',
//     mobilePlaceholder: 'Enter 10 digit mobile number',
//     password: 'Password',
//     passwordPlaceholder: 'Enter your password',
//     login: 'Login',
//     noAccount: "Don't have an account?",
//     register: 'Register',
//     brand: 'Your Spiritual Journey',
//     mobileError: 'Enter a valid 10 digit mobile number.',
//     passwordError: 'Please enter your password.',
//   },
//   mr: {
//     welcome: 'पुन्हा स्वागत आहे!',
//     subtitle: 'तुमचा आध्यात्मिक प्रवास सुरू ठेवा',
//     mobile: 'मोबाईल नंबर',
//     mobilePlaceholder: '१० अंकी मोबाईल नंबर टाका',
//     password: 'पासवर्ड',
//     passwordPlaceholder: 'तुमचा पासवर्ड टाका',
//     login: 'लॉगिन करा',
//     noAccount: 'खाते नाही?',
//     register: 'नोंदणी करा',
//     brand: 'तुमचा आध्यात्मिक प्रवास',
//     mobileError: 'योग्य १० अंकी मोबाईल नंबर टाका.',
//     passwordError: 'कृपया पासवर्ड टाका.',
//   },
//   hi: {
//     welcome: 'वापस स्वागत है!',
//     subtitle: 'अपनी आध्यात्मिक यात्रा जारी रखें',
//     mobile: 'मोबाइल नंबर',
//     mobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
//     password: 'पासवर्ड',
//     passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
//     login: 'लॉगिन करें',
//     noAccount: 'खाता नहीं है?',
//     register: 'रजिस्टर करें',
//     brand: 'आपकी आध्यात्मिक यात्रा',
//     mobileError: 'सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     passwordError: 'कृपया पासवर्ड दर्ज करें।',
//   },
// };

// export default function LoginScreen({
//   language,
//   onRegister,
//   onLoginSuccess,
// }: Props) {
//   const { login } = useAuth();

//   const t = translations[language];

//   const [mobile, setMobile] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleLogin = async () => {
//     setError('');

//     const normalizedMobile = mobile.replace(/\D/g, '');

//     if (normalizedMobile.length !== 10) {
//       setError(t.mobileError);
//       return;
//     }

//     if (!password.trim()) {
//       setError(t.passwordError);
//       return;
//     }

//     try {
//       setLoading(true);

//       await login({
//         mobile_number: normalizedMobile,
//         password,
//       });
//       onLoginSuccess?.();
//     } catch (err: any) {
//       setError(
//         err?.response?.data?.message ||
//           err?.message ||
//           'Unable to login. Please try again.',
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scrollContent}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.brandSection}>
//           <Text style={styles.om}>ॐ</Text>

//           <Text style={styles.brand}>पुण्यकल्प</Text>

//           <Text style={styles.brandEnglish}>PUNYAKALP</Text>

//           <Text style={styles.brandDescription}>{t.brand}</Text>
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.heading}>{t.welcome}</Text>

//           <Text style={styles.subtitle}>{t.subtitle}</Text>

//           {error ? (
//             <View style={styles.errorBox}>
//               <Text style={styles.errorText}>{error}</Text>
//             </View>
//           ) : null}

//           <Text style={styles.label}>{t.mobile}</Text>

//           <TextInput
//             style={styles.input}
//             placeholder={t.mobilePlaceholder}
//             placeholderTextColor="#999"
//             keyboardType="phone-pad"
//             maxLength={10}
//             value={mobile}
//             onChangeText={value => {
//               setMobile(value.replace(/\D/g, ''));
//               setError('');
//             }}
//           />

//           <Text style={styles.label}>{t.password}</Text>

//           <View style={styles.passwordContainer}>
//             <TextInput
//               style={styles.passwordInput}
//               placeholder={t.passwordPlaceholder}
//               placeholderTextColor="#999"
//               secureTextEntry={!showPassword}
//               value={password}
//               onChangeText={setPassword}
//             />

//             <Pressable onPress={() => setShowPassword(!showPassword)}>
//               <Text style={styles.showPassword}>
//                 {showPassword ? 'Hide' : 'Show'}
//               </Text>
//             </Pressable>
//           </View>

//           <Pressable
//             style={[styles.loginButton, loading && styles.disabledButton]}
//             onPress={handleLogin}
//             disabled={loading}
//           >
//             {loading ? (
//               <ActivityIndicator color="#FFFFFF" />
//             ) : (
//               <Text style={styles.loginButtonText}>{t.login} →</Text>
//             )}
//           </Pressable>

//           <View style={styles.registerRow}>
//             <Text style={styles.registerText}>{t.noAccount}</Text>

//             <Pressable onPress={onRegister}>
//               <Text style={styles.registerLink}>{t.register}</Text>
//             </Pressable>
//           </View>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//   },
//   scrollContent: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     padding: 22,
//   },
//   brandSection: {
//     alignItems: 'center',
//     marginBottom: 28,
//   },
//   om: {
//     fontSize: 44,
//     color: '#A52A16',
//   },
//   brand: {
//     fontSize: 29,
//     fontWeight: 'bold',
//     color: '#8B1E10',
//     marginTop: 5,
//   },
//   brandEnglish: {
//     fontSize: 11,
//     letterSpacing: 4,
//     color: '#B76A30',
//     marginTop: 4,
//   },
//   brandDescription: {
//     fontSize: 13,
//     color: '#967E71',
//     marginTop: 13,
//   },
//   card: {
//     backgroundColor: '#FFFFFF',
//     padding: 23,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#F0DED0',
//     elevation: 3,
//   },
//   heading: {
//     fontSize: 25,
//     fontWeight: 'bold',
//     color: '#7F160D',
//   },
//   subtitle: {
//     color: '#777',
//     fontSize: 13,
//     marginTop: 7,
//     marginBottom: 23,
//   },
//   label: {
//     color: '#4A2920',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 8,
//     marginTop: 15,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#EADBD0',
//     borderRadius: 12,
//     paddingHorizontal: 14,
//     paddingVertical: 14,
//     color: '#333',
//     backgroundColor: '#FFFCF9',
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#EADBD0',
//     borderRadius: 12,
//     paddingHorizontal: 14,
//     backgroundColor: '#FFFCF9',
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 14,
//     color: '#333',
//   },
//   showPassword: {
//     color: '#A52A16',
//     fontWeight: '600',
//   },
//   loginButton: {
//     backgroundColor: '#8B1E10',
//     padding: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 27,
//   },
//   disabledButton: {
//     opacity: 0.7,
//   },
//   loginButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   registerRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 24,
//     gap: 5,
//     flexWrap: 'wrap',
//   },
//   registerText: {
//     color: '#777',
//     fontSize: 13,
//   },
//   registerLink: {
//     color: '#A52A16',
//     fontWeight: 'bold',
//     fontSize: 13,
//   },
//   errorBox: {
//     backgroundColor: '#FFF0F0',
//     borderColor: '#F3B4B4',
//     borderWidth: 1,
//     padding: 11,
//     borderRadius: 9,
//     marginBottom: 10,
//   },
//   errorText: {
//     color: '#C62828',
//     fontSize: 13,
//   },
// });

// import React, { useState } from 'react';

// import {
//   View,
//   Text,
//   TextInput,
//   Pressable,
//   StyleSheet,
//   KeyboardAvoidingView,
//   Platform,
//   ScrollView,
//   ActivityIndicator,
//   Image,
// } from 'react-native';

// import { useAuth } from '../../context/AuthContext';
// import { Language } from '../../types/auth.types';

// const logo = require('../../assets/images/punyakal-logo.jpeg');

// type Props = {
//   language: Language;
//   onRegister: () => void;
//   onLoginSuccess?: () => void;
// };

// const translations = {
//   en: {
//     welcome: 'Welcome Back!',
//     subtitle: 'Login to continue your spiritual journey',
//     mobile: 'Mobile Number',
//     mobilePlaceholder: 'Enter 10 digit mobile number',
//     password: 'Password',
//     passwordPlaceholder: 'Enter your password',
//     login: 'Login',
//     noAccount: "Don't have an account?",
//     register: 'Register',
//     brand: 'Your Spiritual Journey',
//     mobileError: 'Enter a valid 10 digit mobile number.',
//     passwordError: 'Please enter your password.',
//   },
//   mr: {
//     welcome: 'पुन्हा स्वागत आहे!',
//     subtitle: 'तुमचा आध्यात्मिक प्रवास सुरू ठेवा',
//     mobile: 'मोबाईल नंबर',
//     mobilePlaceholder: '१० अंकी मोबाईल नंबर टाका',
//     password: 'पासवर्ड',
//     passwordPlaceholder: 'तुमचा पासवर्ड टाका',
//     login: 'लॉगिन करा',
//     noAccount: 'खाते नाही?',
//     register: 'नोंदणी करा',
//     brand: 'तुमचा आध्यात्मिक प्रवास',
//     mobileError: 'योग्य १० अंकी मोबाईल नंबर टाका.',
//     passwordError: 'कृपया पासवर्ड टाका.',
//   },
//   hi: {
//     welcome: 'वापस स्वागत है!',
//     subtitle: 'अपनी आध्यात्मिक यात्रा जारी रखें',
//     mobile: 'मोबाइल नंबर',
//     mobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
//     password: 'पासवर्ड',
//     passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
//     login: 'लॉगिन करें',
//     noAccount: 'खाता नहीं है?',
//     register: 'रजिस्टर करें',
//     brand: 'आपकी आध्यात्मिक यात्रा',
//     mobileError: 'सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
//     passwordError: 'कृपया पासवर्ड दर्ज करें।',
//   },
// };

// export default function LoginScreen({
//   language,
//   onRegister,
//   onLoginSuccess,
// }: Props) {
//   const { login } = useAuth();

//   const t = translations[language] || translations.en;

//   const [mobile, setMobile] = useState('');
//   const [password, setPassword] = useState('');
//   const [showPassword, setShowPassword] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');

//   const handleLogin = async () => {
//     setError('');

//     const normalizedMobile = mobile.replace(/\D/g, '');

//     if (normalizedMobile.length !== 10) {
//       setError(t.mobileError);
//       return;
//     }

//     if (!password.trim()) {
//       setError(t.passwordError);
//       return;
//     }

//     try {
//       setLoading(true);

//       await login({
//         mobile_number: normalizedMobile,
//         password,
//       });
//       onLoginSuccess?.();
//     } catch (err: any) {
//       setError(
//         err?.response?.data?.message ||
//           err?.message ||
//           'Unable to login. Please try again.',
//       );
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <KeyboardAvoidingView
//       style={styles.container}
//       behavior={Platform.OS === 'ios' ? 'padding' : undefined}
//     >
//       <ScrollView
//         contentContainerStyle={styles.scrollContent}
//         keyboardShouldPersistTaps="handled"
//       >
//         <View style={styles.brandSection}>
//           <View style={styles.logoWrap}>
//             <Image source={logo} style={styles.logo} resizeMode="contain" />
//           </View>

//           <Text style={styles.brandDescription}>{t.brand}</Text>
//         </View>

//         <View style={styles.card}>
//           <Text style={styles.heading}>{t.welcome}</Text>

//           <Text style={styles.subtitle}>{t.subtitle}</Text>

//           {error ? (
//             <View style={styles.errorBox}>
//               <Text style={styles.errorText}>{error}</Text>
//             </View>
//           ) : null}

//           <Text style={styles.label}>{t.mobile}</Text>

//           <TextInput
//             style={styles.input}
//             placeholder={t.mobilePlaceholder}
//             placeholderTextColor="#999"
//             keyboardType="phone-pad"
//             maxLength={10}
//             value={mobile}
//             onChangeText={value => {
//               setMobile(value.replace(/\D/g, ''));
//               setError('');
//             }}
//           />

//           <Text style={styles.label}>{t.password}</Text>

//           <View style={styles.passwordContainer}>
//             <TextInput
//               style={styles.passwordInput}
//               placeholder={t.passwordPlaceholder}
//               placeholderTextColor="#999"
//               secureTextEntry={!showPassword}
//               value={password}
//               onChangeText={setPassword}
//             />

//             <Pressable onPress={() => setShowPassword(!showPassword)}>
//               <Text style={styles.showPassword}>
//                 {showPassword ? 'Hide' : 'Show'}
//               </Text>
//             </Pressable>
//           </View>

//           <Pressable
//             style={[styles.loginButton, loading && styles.disabledButton]}
//             onPress={handleLogin}
//             disabled={loading}
//           >
//             {loading ? (
//               <ActivityIndicator color="#FFFFFF" />
//             ) : (
//               <Text style={styles.loginButtonText}>{t.login} →</Text>
//             )}
//           </Pressable>

//           <View style={styles.registerRow}>
//             <Text style={styles.registerText}>{t.noAccount}</Text>

//             <Pressable onPress={onRegister}>
//               <Text style={styles.registerLink}>{t.register}</Text>
//             </Pressable>
//           </View>
//         </View>
//       </ScrollView>
//     </KeyboardAvoidingView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//   },
//   scrollContent: {
//     flexGrow: 1,
//     justifyContent: 'center',
//     padding: 22,
//   },
//   brandSection: {
//     alignItems: 'center',
//     marginBottom: 28,
//   },
//   logoWrap: {
//     width: 112,
//     height: 112,
//     borderRadius: 56,
//     backgroundColor: '#FFFFFF',
//     borderWidth: 2.5,
//     borderColor: '#C8960C',
//     alignItems: 'center',
//     justifyContent: 'center',
//     overflow: 'hidden',
//     padding: 6,
//     elevation: 4,
//     shadowColor: '#3D0C02',
//     shadowOpacity: 0.15,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//   },
//   logo: {
//     width: '100%',
//     height: '100%',
//   },
//   brandDescription: {
//     fontSize: 13,
//     color: '#967E71',
//     marginTop: 14,
//   },
//   card: {
//     backgroundColor: '#FFFFFF',
//     padding: 23,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: '#F0DED0',
//     elevation: 3,
//   },
//   heading: {
//     fontSize: 25,
//     fontWeight: 'bold',
//     color: '#7F160D',
//   },
//   subtitle: {
//     color: '#777',
//     fontSize: 13,
//     marginTop: 7,
//     marginBottom: 23,
//   },
//   label: {
//     color: '#4A2920',
//     fontSize: 14,
//     fontWeight: '600',
//     marginBottom: 8,
//     marginTop: 15,
//   },
//   input: {
//     borderWidth: 1,
//     borderColor: '#EADBD0',
//     borderRadius: 12,
//     paddingHorizontal: 14,
//     paddingVertical: 14,
//     color: '#333',
//     backgroundColor: '#FFFCF9',
//   },
//   passwordContainer: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     borderWidth: 1,
//     borderColor: '#EADBD0',
//     borderRadius: 12,
//     paddingHorizontal: 14,
//     backgroundColor: '#FFFCF9',
//   },
//   passwordInput: {
//     flex: 1,
//     paddingVertical: 14,
//     color: '#333',
//   },
//   showPassword: {
//     color: '#A52A16',
//     fontWeight: '600',
//   },
//   loginButton: {
//     backgroundColor: '#8B1E10',
//     padding: 16,
//     borderRadius: 12,
//     alignItems: 'center',
//     marginTop: 27,
//   },
//   disabledButton: {
//     opacity: 0.7,
//   },
//   loginButtonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },
//   registerRow: {
//     flexDirection: 'row',
//     justifyContent: 'center',
//     marginTop: 24,
//     gap: 5,
//     flexWrap: 'wrap',
//   },
//   registerText: {
//     color: '#777',
//     fontSize: 13,
//   },
//   registerLink: {
//     color: '#A52A16',
//     fontWeight: 'bold',
//     fontSize: 13,
//   },
//   errorBox: {
//     backgroundColor: '#FFF0F0',
//     borderColor: '#F3B4B4',
//     borderWidth: 1,
//     padding: 11,
//     borderRadius: 9,
//     marginBottom: 10,
//   },
//   errorText: {
//     color: '#C62828',
//     fontSize: 13,
//   },
// });

import React, { useState, useRef } from 'react';

import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Image,
  StatusBar,
} from 'react-native';

import { SafeAreaView } from 'react-native-safe-area-context';

import { useAuth } from '../../context/AuthContext';
import { Language } from '../../types/auth.types';

const logo = require('../../assets/images/punyakal-logo.jpeg');

type Props = {
  language: Language;
  onRegister: () => void;
  onLoginSuccess?: () => void;
};

const translations = {
  en: {
    welcome: 'Welcome Back!',
    subtitle: 'Login to continue your spiritual journey',
    mobile: 'Mobile Number',
    mobilePlaceholder: 'Enter 10 digit mobile number',
    password: 'Password',
    passwordPlaceholder: 'Enter your password',
    login: 'Login',
    noAccount: "Don't have an account?",
    register: 'Register',
    brand: 'Your Spiritual Journey',
    mobileError: 'Enter a valid 10 digit mobile number.',
    passwordError: 'Please enter your password.',
  },
  mr: {
    welcome: 'पुन्हा स्वागत आहे!',
    subtitle: 'तुमचा आध्यात्मिक प्रवास सुरू ठेवा',
    mobile: 'मोबाईल नंबर',
    mobilePlaceholder: '१० अंकी मोबाईल नंबर टाका',
    password: 'पासवर्ड',
    passwordPlaceholder: 'तुमचा पासवर्ड टाका',
    login: 'लॉगिन करा',
    noAccount: 'खाते नाही?',
    register: 'नोंदणी करा',
    brand: 'तुमचा आध्यात्मिक प्रवास',
    mobileError: 'योग्य १० अंकी मोबाईल नंबर टाका.',
    passwordError: 'कृपया पासवर्ड टाका.',
  },
  hi: {
    welcome: 'वापस स्वागत है!',
    subtitle: 'अपनी आध्यात्मिक यात्रा जारी रखें',
    mobile: 'मोबाइल नंबर',
    mobilePlaceholder: '10 अंकों का मोबाइल नंबर दर्ज करें',
    password: 'पासवर्ड',
    passwordPlaceholder: 'अपना पासवर्ड दर्ज करें',
    login: 'लॉगिन करें',
    noAccount: 'खाता नहीं है?',
    register: 'रजिस्टर करें',
    brand: 'आपकी आध्यात्मिक यात्रा',
    mobileError: 'सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    passwordError: 'कृपया पासवर्ड दर्ज करें।',
  },
};

export default function LoginScreen({
  language,
  onRegister,
  onLoginSuccess,
}: Props) {
  const { login } = useAuth();

  const t = translations[language] || translations.en;

  const scrollRef = useRef<React.ElementRef<typeof ScrollView>>(null);
  const mobileInputRef = useRef<React.ElementRef<typeof TextInput>>(null);
  const passwordInputRef = useRef<React.ElementRef<typeof TextInput>>(null);

  const [mobile, setMobile] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async () => {
    setError('');

    const normalizedMobile = mobile.replace(/\D/g, '');

    if (normalizedMobile.length !== 10) {
      setError(t.mobileError);
      mobileInputRef.current?.focus();
      return;
    }

    if (!password.trim()) {
      setError(t.passwordError);
      passwordInputRef.current?.focus();
      return;
    }

    try {
      setLoading(true);

      await login({
        mobile_number: normalizedMobile,
        password,
      });

      onLoginSuccess?.();
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Unable to login. Please try again.',
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom']}>
      <StatusBar barStyle="dark-content" />

      <KeyboardAvoidingView
        style={styles.keyboardContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <ScrollView
          ref={scrollRef}
          contentContainerStyle={styles.scrollContent}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
          automaticallyAdjustKeyboardInsets={Platform.OS === 'ios'}
        >
          <View style={styles.brandSection}>
            <View style={styles.logoWrap}>
              <Image source={logo} style={styles.logo} resizeMode="contain" />
            </View>

            <Text style={styles.brandDescription}>{t.brand}</Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.heading}>{t.welcome}</Text>

            <Text style={styles.subtitle}>{t.subtitle}</Text>

            {error ? (
              <View style={styles.errorBox}>
                <Text style={styles.errorText}>{error}</Text>
              </View>
            ) : null}

            <Text style={styles.label}>{t.mobile}</Text>

            <TextInput
              ref={mobileInputRef}
              style={styles.input}
              placeholder={t.mobilePlaceholder}
              placeholderTextColor="#999"
              keyboardType="number-pad"
              maxLength={10}
              value={mobile}
              returnKeyType="next"
              blurOnSubmit={false}
              onSubmitEditing={() => passwordInputRef.current?.focus()}
              onFocus={() => {
                setTimeout(() => {
                  scrollRef.current?.scrollToEnd({ animated: true });
                }, 250);
              }}
              onChangeText={value => {
                setMobile(value.replace(/\D/g, ''));
                setError('');
              }}
            />

            <Text style={styles.label}>{t.password}</Text>

            <View style={styles.passwordContainer}>
              <TextInput
                ref={passwordInputRef}
                style={styles.passwordInput}
                placeholder={t.passwordPlaceholder}
                placeholderTextColor="#999"
                secureTextEntry={!showPassword}
                value={password}
                returnKeyType="done"
                onSubmitEditing={handleLogin}
                onFocus={() => {
                  setTimeout(() => {
                    scrollRef.current?.scrollToEnd({ animated: true });
                  }, 250);
                }}
                onChangeText={value => {
                  setPassword(value);
                  setError('');
                }}
              />

              <Pressable
                onPress={() => setShowPassword(!showPassword)}
                hitSlop={10}
              >
                <Text style={styles.showPassword}>
                  {showPassword ? 'Hide' : 'Show'}
                </Text>
              </Pressable>
            </View>

            <Pressable
              style={[styles.loginButton, loading && styles.disabledButton]}
              onPress={handleLogin}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="#FFFFFF" />
              ) : (
                <Text style={styles.loginButtonText}>{t.login} →</Text>
              )}
            </Pressable>

            <View style={styles.registerRow}>
              <Text style={styles.registerText}>{t.noAccount}</Text>

              <Pressable onPress={onRegister}>
                <Text style={styles.registerLink}>{t.register}</Text>
              </Pressable>
            </View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#FFF9F3',
  },

  keyboardContainer: {
    flex: 1,
  },

  scrollContent: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: 22,
    paddingVertical: 20,
  },

  brandSection: {
    alignItems: 'center',
    marginBottom: 28,
  },

  logoWrap: {
    width: 112,
    height: 112,
    borderRadius: 56,
    backgroundColor: '#FFFFFF',
    borderWidth: 2.5,
    borderColor: '#C8960C',
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 6,
    elevation: 4,
    shadowColor: '#3D0C02',
    shadowOpacity: 0.15,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  logo: {
    width: '100%',
    height: '100%',
  },

  brandDescription: {
    fontSize: 13,
    color: '#967E71',
    marginTop: 14,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 23,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F0DED0',
    elevation: 3,
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#7F160D',
  },

  subtitle: {
    color: '#777',
    fontSize: 13,
    marginTop: 7,
    marginBottom: 23,
  },

  label: {
    color: '#4A2920',
    fontSize: 14,
    fontWeight: '600',
    marginBottom: 8,
    marginTop: 15,
  },

  input: {
    borderWidth: 1,
    borderColor: '#EADBD0',
    borderRadius: 12,
    paddingHorizontal: 14,
    paddingVertical: 14,
    color: '#333',
    backgroundColor: '#FFFCF9',
    fontSize: 15,
  },

  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#EADBD0',
    borderRadius: 12,
    paddingHorizontal: 14,
    backgroundColor: '#FFFCF9',
    minHeight: 52,
  },

  passwordInput: {
    flex: 1,
    paddingVertical: 14,
    color: '#333',
    fontSize: 15,
    minWidth: 0,
  },

  showPassword: {
    color: '#A52A16',
    fontWeight: '600',
    paddingLeft: 10,
  },

  loginButton: {
    backgroundColor: '#8B1E10',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 27,
    minHeight: 52,
    justifyContent: 'center',
  },

  disabledButton: {
    opacity: 0.7,
  },

  loginButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  registerRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 24,
    gap: 5,
    flexWrap: 'wrap',
  },

  registerText: {
    color: '#777',
    fontSize: 13,
  },

  registerLink: {
    color: '#A52A16',
    fontWeight: 'bold',
    fontSize: 13,
  },

  errorBox: {
    backgroundColor: '#FFF0F0',
    borderColor: '#F3B4B4',
    borderWidth: 1,
    padding: 11,
    borderRadius: 9,
    marginBottom: 10,
  },

  errorText: {
    color: '#C62828',
    fontSize: 13,
  },
});
