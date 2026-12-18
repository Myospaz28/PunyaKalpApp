// import React, { useEffect, useState } from 'react';

// import {
//   View,
//   Text,
//   StyleSheet,
//   Pressable,
//   StatusBar,
//   ActivityIndicator,
// } from 'react-native';

// import AsyncStorage from '@react-native-async-storage/async-storage';

// import {
//   SafeAreaProvider,
//   SafeAreaView,
// } from 'react-native-safe-area-context';

// import AppNavigator from './src/navigation/AppNavigator';

// type Language = 'en' | 'mr' | 'hi';

// const languages: {
//   code: Language;
//   title: string;
//   subtitle: string;
// }[] = [
//   {
//     code: 'en',
//     title: 'English',
//     subtitle: 'Continue in English',
//   },
//   {
//     code: 'mr',
//     title: 'मराठी',
//     subtitle: 'मराठी भाषेत पुढे जा',
//   },
//   {
//     code: 'hi',
//     title: 'हिंदी',
//     subtitle: 'हिंदी में आगे बढ़ें',
//   },
// ];

// const translations = {
//   en: {
//     welcome: 'Welcome to PunyaKal',
//     subtitle: 'Your spiritual journey begins here',
//     choose: 'Choose your preferred language',
//     continue: 'Continue',
//     footer: 'Bringing devotion closer to you',
//   },
//   mr: {
//     welcome: 'पुण्यकल्पमध्ये आपले स्वागत आहे',
//     subtitle: 'तुमच्या आध्यात्मिक प्रवासाची सुरुवात',
//     choose: 'तुमची आवडती भाषा निवडा',
//     continue: 'पुढे जा',
//     footer: 'भक्ती आता तुमच्या जवळ',
//   },
//   hi: {
//     welcome: 'पुण्यकल्प में आपका स्वागत है',
//     subtitle: 'आपकी आध्यात्मिक यात्रा यहाँ से शुरू होती है',
//     choose: 'अपनी पसंदीदा भाषा चुनें',
//     continue: 'आगे बढ़ें',
//     footer: 'भक्ति अब आपके और करीब',
//   },
// };

// function AppContent() {
//   const [selectedLanguage, setSelectedLanguage] =
//     useState<Language>('en');

//   const [loading, setLoading] = useState(true);
//   const [showHome, setShowHome] = useState(false);

//   // Load saved language
//   useEffect(() => {
//     const loadLanguage = async () => {
//       try {
//         const savedLanguage =
//           await AsyncStorage.getItem('appLanguage');

//         if (
//           savedLanguage === 'en' ||
//           savedLanguage === 'mr' ||
//           savedLanguage === 'hi'
//         ) {
//           setSelectedLanguage(savedLanguage);
//           setShowHome(true);
//         }
//       } catch (error) {
//         console.log('Language loading error:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadLanguage();
//   }, []);

//   // Save selected language
//   const handleContinue = async () => {
//     try {
//       await AsyncStorage.setItem(
//         'appLanguage',
//         selectedLanguage,
//       );

//       setShowHome(true);
//     } catch (error) {
//       console.log('Language saving error:', error);
//     }
//   };

//   const t = translations[selectedLanguage];

//   // Loading Screen
//   if (loading) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator
//           size="large"
//           color="#A52A16"
//         />
//       </View>
//     );
//   }

//   // Main Application Navigation
//   if (showHome) {
//     return (
//       <>
//         <StatusBar
//           barStyle="light-content"
//         />

//         <AppNavigator
//           language={selectedLanguage}
//           onChangeLanguage={() => setShowHome(false)}
//         />
//       </>
//     );
//   }

//   // Language Selection Screen
//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar
//         barStyle="dark-content"
//       />

//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.logo}>ॐ</Text>

//         <Text style={styles.brand}>
//           पुण्यकल्प
//         </Text>

//         <Text style={styles.brandEnglish}>
//           PUNYAKAL
//         </Text>
//       </View>

//       {/* Language Selection */}
//       <View style={styles.content}>
//         <Text style={styles.lamp}>🪔</Text>

//         <Text style={styles.title}>
//           {t.welcome}
//         </Text>

//         <Text style={styles.subtitle}>
//           {t.subtitle}
//         </Text>

//         <Text style={styles.chooseTitle}>
//           {t.choose}
//         </Text>

//         {languages.map((language) => {
//           const selected =
//             selectedLanguage === language.code;

//           return (
//             <Pressable
//               key={language.code}
//               onPress={() =>
//                 setSelectedLanguage(language.code)
//               }
//               style={[
//                 styles.languageCard,
//                 selected && styles.selectedCard,
//               ]}
//             >
//               <View>
//                 <Text style={styles.languageTitle}>
//                   {language.title}
//                 </Text>

//                 <Text style={styles.languageSubtitle}>
//                   {language.subtitle}
//                 </Text>
//               </View>

//               <View
//                 style={[
//                   styles.radio,
//                   selected && styles.selectedRadio,
//                 ]}
//               >
//                 {selected && (
//                   <View style={styles.radioInner} />
//                 )}
//               </View>
//             </Pressable>
//           );
//         })}

//         {/* Continue Button */}
//         <Pressable
//           style={styles.continueButton}
//           onPress={handleContinue}
//         >
//           <Text style={styles.buttonText}>
//             {t.continue} →
//           </Text>
//         </Pressable>

//         <Text style={styles.footer}>
//           {t.footer}
//         </Text>
//       </View>
//     </SafeAreaView>
//   );
// }

// export default function App() {
//   return (
//     <SafeAreaProvider>
//       <AppContent />
//     </SafeAreaProvider>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//   },

//   loader: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   header: {
//     alignItems: 'center',
//     paddingTop: 30,
//   },

//   logo: {
//     fontSize: 43,
//     color: '#A52A16',
//   },

//   brand: {
//     fontSize: 27,
//     fontWeight: 'bold',
//     color: '#8B1E10',
//     marginTop: 5,
//   },

//   brandEnglish: {
//     fontSize: 11,
//     letterSpacing: 4,
//     color: '#B76A30',
//     marginTop: 3,
//   },

//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingHorizontal: 25,
//   },

//   lamp: {
//     fontSize: 55,
//     textAlign: 'center',
//     marginBottom: 15,
//   },

//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#7F160D',
//     textAlign: 'center',
//   },

//   subtitle: {
//     fontSize: 14,
//     color: '#777777',
//     textAlign: 'center',
//     marginTop: 10,
//     marginBottom: 30,
//   },

//   chooseTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#4B2920',
//     marginBottom: 15,
//   },

//   languageCard: {
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EADBD0',
//     borderRadius: 14,
//     padding: 17,
//     marginBottom: 13,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   selectedCard: {
//     borderColor: '#A52A16',
//     borderWidth: 2,
//     backgroundColor: '#FFF1E9',
//   },

//   languageTitle: {
//     fontSize: 17,
//     fontWeight: 'bold',
//     color: '#4A2118',
//   },

//   languageSubtitle: {
//     fontSize: 12,
//     color: '#888888',
//     marginTop: 5,
//   },

//   radio: {
//     height: 22,
//     width: 22,
//     borderRadius: 11,
//     borderWidth: 2,
//     borderColor: '#B9A49A',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   selectedRadio: {
//     borderColor: '#A52A16',
//   },

//   radioInner: {
//     height: 12,
//     width: 12,
//     borderRadius: 6,
//     backgroundColor: '#A52A16',
//   },

//   continueButton: {
//     backgroundColor: '#8B1E10',
//     padding: 17,
//     borderRadius: 13,
//     alignItems: 'center',
//     marginTop: 15,
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },

//   footer: {
//     textAlign: 'center',
//     color: '#A58B7C',
//     fontSize: 12,
//     marginTop: 22,
//   },
// });

// import React, { useEffect, useState } from 'react';

// import {
//   View,
//   Text,
//   StyleSheet,
//   Pressable,
//   StatusBar,
//   ActivityIndicator,
// } from 'react-native';

// import AsyncStorage from '@react-native-async-storage/async-storage';

// import {
//   SafeAreaProvider,
//   SafeAreaView,
// } from 'react-native-safe-area-context';

// import { AuthProvider } from './src/context/AuthContext';

// import RootNavigator from './src/navigation/RootNavigator';

// type Language = 'en' | 'mr' | 'hi';

// const languages: {
//   code: Language;
//   title: string;
//   subtitle: string;
// }[] = [
//   {
//     code: 'en',
//     title: 'English',
//     subtitle: 'Continue in English',
//   },
//   {
//     code: 'mr',
//     title: 'मराठी',
//     subtitle: 'मराठी भाषेत पुढे जा',
//   },
//   {
//     code: 'hi',
//     title: 'हिंदी',
//     subtitle: 'हिंदी में आगे बढ़ें',
//   },
// ];

// const translations = {
//   en: {
//     welcome: 'Welcome to PunyaKal',
//     subtitle: 'Your spiritual journey begins here',
//     choose: 'Choose your preferred language',
//     continue: 'Continue',
//     footer: 'Bringing devotion closer to you',
//   },

//   mr: {
//     welcome: 'पुण्यकल्पमध्ये आपले स्वागत आहे',
//     subtitle: 'तुमच्या आध्यात्मिक प्रवासाची सुरुवात',
//     choose: 'तुमची आवडती भाषा निवडा',
//     continue: 'पुढे जा',
//     footer: 'भक्ती आता तुमच्या जवळ',
//   },

//   hi: {
//     welcome: 'पुण्यकल्प में आपका स्वागत है',
//     subtitle: 'आपकी आध्यात्मिक यात्रा यहाँ से शुरू होती है',
//     choose: 'अपनी पसंदीदा भाषा चुनें',
//     continue: 'आगे बढ़ें',
//     footer: 'भक्ति अब आपके और करीब',
//   },
// };

// function AppContent() {
//   const [selectedLanguage, setSelectedLanguage] =
//     useState<Language>('en');

//   const [loading, setLoading] = useState(true);

//   const [showHome, setShowHome] = useState(false);

//   // Load Saved Language
//   useEffect(() => {
//     const loadLanguage = async () => {
//       try {
//         const savedLanguage =
//           await AsyncStorage.getItem('appLanguage');

//         if (
//           savedLanguage === 'en' ||
//           savedLanguage === 'mr' ||
//           savedLanguage === 'hi'
//         ) {
//           setSelectedLanguage(savedLanguage);
//           setShowHome(true);
//         }
//       } catch (error) {
//         console.log('Language loading error:', error);
//       } finally {
//         setLoading(false);
//       }
//     };

//     loadLanguage();
//   }, []);

//   // Save Selected Language
//   const handleContinue = async () => {
//     try {
//       await AsyncStorage.setItem(
//         'appLanguage',
//         selectedLanguage,
//       );

//       setShowHome(true);
//     } catch (error) {
//       console.log('Language saving error:', error);
//     }
//   };

//   // Loading Screen
//   if (loading) {
//     return (
//       <View style={styles.loader}>
//         <StatusBar
//           barStyle="dark-content"
//         />

//         <ActivityIndicator
//           size="large"
//           color="#A52A16"
//         />

//         <Text style={styles.loadingText}>
//           PunyaKal
//         </Text>
//       </View>
//     );
//   }

//   // Main Application
//   if (showHome) {
//     return (
//       <>
//         <StatusBar
//           barStyle="dark-content"
//         />

//         <RootNavigator
//           language={selectedLanguage}
//           onChangeLanguage={() => setShowHome(false)}
//         />
//       </>
//     );
//   }

//   // Language Selection
//   const t = translations[selectedLanguage];

//   return (
//     <SafeAreaView style={styles.container}>
//       <StatusBar
//         barStyle="dark-content"
//       />

//       {/* Header */}
//       <View style={styles.header}>
//         <Text style={styles.logo}>ॐ</Text>

//         <Text style={styles.brand}>
//           पुण्यकल्प
//         </Text>

//         <Text style={styles.brandEnglish}>
//           PUNYAKAL
//         </Text>
//       </View>

//       {/* Main Content */}
//       <View style={styles.content}>
//         <Text style={styles.lamp}>
//           🪔
//         </Text>

//         <Text style={styles.title}>
//           {t.welcome}
//         </Text>

//         <Text style={styles.subtitle}>
//           {t.subtitle}
//         </Text>

//         <Text style={styles.chooseTitle}>
//           {t.choose}
//         </Text>

//         {/* Language Cards */}
//         {languages.map((language) => {
//           const selected =
//             selectedLanguage === language.code;

//           return (
//             <Pressable
//               key={language.code}
//               onPress={() =>
//                 setSelectedLanguage(language.code)
//               }
//               style={[
//                 styles.languageCard,
//                 selected && styles.selectedCard,
//               ]}
//             >
//               <View>
//                 <Text style={styles.languageTitle}>
//                   {language.title}
//                 </Text>

//                 <Text style={styles.languageSubtitle}>
//                   {language.subtitle}
//                 </Text>
//               </View>

//               <View
//                 style={[
//                   styles.radio,
//                   selected && styles.selectedRadio,
//                 ]}
//               >
//                 {selected && (
//                   <View style={styles.radioInner} />
//                 )}
//               </View>
//             </Pressable>
//           );
//         })}

//         {/* Continue Button */}
//         <Pressable
//           style={styles.continueButton}
//           onPress={handleContinue}
//         >
//           <Text style={styles.buttonText}>
//             {t.continue} →
//           </Text>
//         </Pressable>

//         {/* Footer */}
//         <Text style={styles.footer}>
//           {t.footer}
//         </Text>
//       </View>
//     </SafeAreaView>
//   );
// }

// export default function App() {
//   return (
//     <SafeAreaProvider>
//       <AuthProvider>
//         <AppContent />
//       </AuthProvider>
//     </SafeAreaProvider>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//   },

//   loader: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   loadingText: {
//     color: '#8B1E10',
//     fontSize: 16,
//     fontWeight: 'bold',
//     marginTop: 12,
//   },

//   header: {
//     alignItems: 'center',
//     paddingTop: 30,
//   },

//   logo: {
//     fontSize: 43,
//     color: '#A52A16',
//   },

//   brand: {
//     fontSize: 27,
//     fontWeight: 'bold',
//     color: '#8B1E10',
//     marginTop: 5,
//   },

//   brandEnglish: {
//     fontSize: 11,
//     letterSpacing: 4,
//     color: '#B76A30',
//     marginTop: 3,
//   },

//   content: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingHorizontal: 25,
//   },

//   lamp: {
//     fontSize: 55,
//     textAlign: 'center',
//     marginBottom: 15,
//   },

//   title: {
//     fontSize: 24,
//     fontWeight: 'bold',
//     color: '#7F160D',
//     textAlign: 'center',
//   },

//   subtitle: {
//     fontSize: 14,
//     color: '#777777',
//     textAlign: 'center',
//     marginTop: 10,
//     marginBottom: 30,
//   },

//   chooseTitle: {
//     fontSize: 16,
//     fontWeight: '600',
//     color: '#4B2920',
//     marginBottom: 15,
//   },

//   languageCard: {
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1,
//     borderColor: '#EADBD0',
//     borderRadius: 14,
//     padding: 17,
//     marginBottom: 13,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },

//   selectedCard: {
//     borderColor: '#A52A16',
//     borderWidth: 2,
//     backgroundColor: '#FFF1E9',
//   },

//   languageTitle: {
//     fontSize: 17,
//     fontWeight: 'bold',
//     color: '#4A2118',
//   },

//   languageSubtitle: {
//     fontSize: 12,
//     color: '#888888',
//     marginTop: 5,
//   },

//   radio: {
//     height: 22,
//     width: 22,
//     borderRadius: 11,
//     borderWidth: 2,
//     borderColor: '#B9A49A',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   selectedRadio: {
//     borderColor: '#A52A16',
//   },

//   radioInner: {
//     height: 12,
//     width: 12,
//     borderRadius: 6,
//     backgroundColor: '#A52A16',
//   },

//   continueButton: {
//     backgroundColor: '#8B1E10',
//     padding: 17,
//     borderRadius: 13,
//     alignItems: 'center',
//     marginTop: 15,
//   },

//   buttonText: {
//     color: '#FFFFFF',
//     fontSize: 16,
//     fontWeight: 'bold',
//   },

//   footer: {
//     textAlign: 'center',
//     color: '#A58B7C',
//     fontSize: 12,
//     marginTop: 22,
//   },
// });

import React, { useEffect, useState, useCallback } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Pressable,
  StatusBar,
  ActivityIndicator,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

import { AuthProvider } from './src/context/AuthContext';

import RootNavigator from './src/navigation/RootNavigator';

import SplashScreen from './src/screens/Splash/SplashScreen';
import { NotificationProvider } from './src/context/NotificationContext';

type Language = 'en' | 'mr' | 'hi';

const languages: {
  code: Language;
  title: string;
  subtitle: string;
}[] = [
  {
    code: 'en',
    title: 'English',
    subtitle: 'Continue in English',
  },
  {
    code: 'mr',
    title: 'मराठी',
    subtitle: 'मराठी भाषेत पुढे जा',
  },
  {
    code: 'hi',
    title: 'हिंदी',
    subtitle: 'हिंदी में आगे बढ़ें',
  },
];

const translations = {
  en: {
    welcome: 'Welcome to PunyaKal',
    subtitle: 'Your spiritual journey begins here',
    choose: 'Choose your preferred language',
    continue: 'Continue',
    footer: 'Bringing devotion closer to you',
  },

  mr: {
    welcome: 'पुण्यकल्पमध्ये आपले स्वागत आहे',
    subtitle: 'तुमच्या आध्यात्मिक प्रवासाची सुरुवात',
    choose: 'तुमची आवडती भाषा निवडा',
    continue: 'पुढे जा',
    footer: 'भक्ती आता तुमच्या जवळ',
  },

  hi: {
    welcome: 'पुण्यकल्प में आपका स्वागत है',
    subtitle: 'आपकी आध्यात्मिक यात्रा यहाँ से शुरू होती है',
    choose: 'अपनी पसंदीदा भाषा चुनें',
    continue: 'आगे बढ़ें',
    footer: 'भक्ति अब आपके और करीब',
  },
};

function AppContent() {
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('en');

  const [loading, setLoading] = useState(true);

  const [showHome, setShowHome] = useState(false);

  // Splash screen state
  const [showSplash, setShowSplash] = useState(true);

  // Load Saved Language
  useEffect(() => {
    const loadLanguage = async () => {
      try {
        const savedLanguage = await AsyncStorage.getItem('appLanguage');

        if (
          savedLanguage === 'en' ||
          savedLanguage === 'mr' ||
          savedLanguage === 'hi'
        ) {
          setSelectedLanguage(savedLanguage);
          setShowHome(true);
        }
      } catch (error) {
        console.log('Language loading error:', error);
      } finally {
        setLoading(false);
      }
    };

    loadLanguage();
  }, []);

  // Splash screen completed
  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  // Save Selected Language
  const handleContinue = async () => {
    try {
      await AsyncStorage.setItem('appLanguage', selectedLanguage);

      setShowHome(true);
    } catch (error) {
      console.log('Language saving error:', error);
    }
  };

  // =====================================
  // 1. SPLASH SCREEN
  // =====================================
  if (showSplash) {
    return <SplashScreen onFinish={handleSplashFinish} />;
  }

  // =====================================
  // 2. LOADING SCREEN
  // =====================================
  if (loading) {
    return (
      <View style={styles.loader}>
        <StatusBar barStyle="dark-content" />

        <ActivityIndicator size="large" color="#A52A16" />

        <Text style={styles.loadingText}>PunyaKal</Text>
      </View>
    );
  }

  // =====================================
  // 3. MAIN APPLICATION
  // =====================================
  if (showHome) {
    return (
      <>
        <StatusBar barStyle="dark-content" />

        <RootNavigator
          language={selectedLanguage}
          onChangeLanguage={() => setShowHome(false)}
        />
      </>
    );
  }

  // =====================================
  // 4. LANGUAGE SELECTION
  // =====================================
  const t = translations[selectedLanguage];

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.logo}>ॐ</Text>

        <Text style={styles.brand}>पुण्यकल्प</Text>

        <Text style={styles.brandEnglish}>PUNYAKAL</Text>
      </View>

      {/* Main Content */}
      <View style={styles.content}>
        <Text style={styles.lamp}>🪔</Text>

        <Text style={styles.title}>{t.welcome}</Text>

        <Text style={styles.subtitle}>{t.subtitle}</Text>

        <Text style={styles.chooseTitle}>{t.choose}</Text>

        {/* Language Cards */}
        {languages.map(language => {
          const selected = selectedLanguage === language.code;

          return (
            <Pressable
              key={language.code}
              onPress={() => setSelectedLanguage(language.code)}
              style={[styles.languageCard, selected && styles.selectedCard]}
            >
              <View>
                <Text style={styles.languageTitle}>{language.title}</Text>

                <Text style={styles.languageSubtitle}>{language.subtitle}</Text>
              </View>

              <View style={[styles.radio, selected && styles.selectedRadio]}>
                {selected && <View style={styles.radioInner} />}
              </View>
            </Pressable>
          );
        })}

        {/* Continue Button */}
        <Pressable style={styles.continueButton} onPress={handleContinue}>
          <Text style={styles.buttonText}>{t.continue} →</Text>
        </Pressable>

        {/* Footer */}
        <Text style={styles.footer}>{t.footer}</Text>
      </View>
    </SafeAreaView>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  // Loader
  loader: {
    flex: 1,
    backgroundColor: '#FFF9F3',
    justifyContent: 'center',
    alignItems: 'center',
  },

  loadingText: {
    color: '#8B1E10',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 12,
  },

  // Language Selection
  container: {
    flex: 1,
    backgroundColor: '#FFF9F3',
  },

  header: {
    alignItems: 'center',
    paddingTop: 30,
  },

  logo: {
    fontSize: 43,
    color: '#A52A16',
  },

  brand: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#8B1E10',
    marginTop: 5,
  },

  brandEnglish: {
    fontSize: 11,
    letterSpacing: 4,
    color: '#B76A30',
    marginTop: 3,
  },

  content: {
    flex: 1,
    justifyContent: 'center',
    paddingHorizontal: 25,
  },

  lamp: {
    fontSize: 55,
    textAlign: 'center',
    marginBottom: 15,
  },

  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#7F160D',
    textAlign: 'center',
  },

  subtitle: {
    fontSize: 14,
    color: '#777777',
    textAlign: 'center',
    marginTop: 10,
    marginBottom: 30,
  },

  chooseTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#4B2920',
    marginBottom: 15,
  },

  languageCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#EADBD0',
    borderRadius: 14,
    padding: 17,
    marginBottom: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },

  selectedCard: {
    borderColor: '#A52A16',
    borderWidth: 2,
    backgroundColor: '#FFF1E9',
  },

  languageTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#4A2118',
  },

  languageSubtitle: {
    fontSize: 12,
    color: '#888888',
    marginTop: 5,
  },

  radio: {
    height: 22,
    width: 22,
    borderRadius: 11,
    borderWidth: 2,
    borderColor: '#B9A49A',
    alignItems: 'center',
    justifyContent: 'center',
  },

  selectedRadio: {
    borderColor: '#A52A16',
  },

  radioInner: {
    height: 12,
    width: 12,
    borderRadius: 6,
    backgroundColor: '#A52A16',
  },

  continueButton: {
    backgroundColor: '#8B1E10',
    padding: 17,
    borderRadius: 13,
    alignItems: 'center',
    marginTop: 15,
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    color: '#A58B7C',
    fontSize: 12,
    marginTop: 22,
  },
});
