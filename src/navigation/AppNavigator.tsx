// import React from 'react';

// import {
//   createBottomTabNavigator,
// } from '@react-navigation/bottom-tabs';

// import {
//   NavigationContainer,
// } from '@react-navigation/native';

// import {
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';

// import {
//   Platform,
//   StyleSheet,
// } from 'react-native';

// import {
//   Home,
//   Flower2,
//   CalendarCheck,
//   UserRound,
// } from 'lucide-react-native';

// import HomeScreen from '../screens/Home/HomeScreen';
// import PoojaScreen from '../screens/Pooja/PoojaScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';

// type Language = 'en' | 'mr' | 'hi';

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const Tab = createBottomTabNavigator();

// const labels = {
//   en: {
//     home: 'Home',
//     pooja: 'Pooja',
//     bookings: 'Bookings',
//     profile: 'Profile',
//   },
//   mr: {
//     home: 'मुख्यपृष्ठ',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
//   hi: {
//     home: 'होम',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
// };

// export default function AppNavigator({
//   language,
//   onChangeLanguage,
// }: Props) {
//   return (
//     <NavigationContainer>
//       <AppTabs
//         language={language}
//         onChangeLanguage={onChangeLanguage}
//       />
//     </NavigationContainer>
//   );
// }

// function AppTabs({
//   language,
//   onChangeLanguage,
// }: Props) {
//   const insets = useSafeAreaInsets();

//   const t = labels[language];

//   const bottomInset = Math.max(insets.bottom, 0);

//   return (
//     <Tab.Navigator
//       screenOptions={{
//         headerShown: false,

//         tabBarActiveTintColor: '#A52A16',
//         tabBarInactiveTintColor: '#999999',

//         tabBarStyle: [
//           styles.tabBar,
//           {
//             height: 62 + bottomInset,

//             paddingTop: 7,

//             paddingBottom:
//               Platform.OS === 'ios'
//                 ? Math.max(bottomInset, 8)
//                 : bottomInset + 5,
//           },
//         ],

//         tabBarLabelStyle: styles.tabBarLabel,

//         tabBarIconStyle: styles.tabBarIcon,

//         tabBarHideOnKeyboard: true,

//         tabBarItemStyle: styles.tabBarItem,
//       }}
//     >
//       {/* HOME */}
//       <Tab.Screen
//         name="Home"
//         options={{
//           title: t.home,
//           tabBarIcon: ({ color, size }) => (
//             <Home color={color} size={size} />
//           ),
//         }}
//       >
//         {() => <HomeScreen language={language} />}
//       </Tab.Screen>

//       {/* POOJA */}
//       <Tab.Screen
//         name="Pooja"
//         options={{
//           title: t.pooja,
//           tabBarIcon: ({ color, size }) => (
//             <Flower2 color={color} size={size} />
//           ),
//         }}
//       >
//         {() => <PoojaScreen language={language} />}
//       </Tab.Screen>

//       {/* BOOKINGS */}
//       <Tab.Screen
//         name="Bookings"
//         options={{
//           title: t.bookings,
//           tabBarIcon: ({ color, size }) => (
//             <CalendarCheck color={color} size={size} />
//           ),
//         }}
//       >
//         {() => <BookingScreen language={language} />}
//       </Tab.Screen>

//       {/* PROFILE */}
//       <Tab.Screen
//         name="Profile"
//         options={{
//           title: t.profile,
//           tabBarIcon: ({ color, size }) => (
//             <UserRound color={color} size={size} />
//           ),
//         }}
//       >
//         {() => (
//           <ProfileScreen
//             language={language}
//             onChangeLanguage={onChangeLanguage}
//           />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: '#FFFFFF',

//     borderTopWidth: 1,
//     borderTopColor: '#F0E0D6',

//     elevation: 10,

//     shadowColor: '#000000',
//     shadowOffset: {
//       width: 0,
//       height: -3,
//     },
//     shadowOpacity: 0.06,
//     shadowRadius: 5,
//   },

//   tabBarLabel: {
//     fontSize: 11,
//     fontWeight: '600',
//     marginTop: 2,
//   },

//   tabBarIcon: {
//     marginTop: 2,
//   },

//   tabBarItem: {
//     paddingVertical: 2,
//   },
// });

// import React from 'react';

// import {
//   createBottomTabNavigator,
// } from '@react-navigation/bottom-tabs';

// import {
//   NavigationContainer,
// } from '@react-navigation/native';

// import {
//   useSafeAreaInsets,
// } from 'react-native-safe-area-context';

// import {
//   Platform,
//   StyleSheet,
// } from 'react-native';

// import {
//   Home,
//   Flower2,
//   CalendarCheck,
//   UserRound,
// } from 'lucide-react-native';

// import HomeScreen from '../screens/Home/HomeScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';

// import PoojaBookingNavigator from './PoojaBookingNavigator';

// type Language = 'en' | 'mr' | 'hi';

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const Tab = createBottomTabNavigator();

// const labels = {
//   en: {
//     home: 'Home',
//     pooja: 'Pooja',
//     bookings: 'Bookings',
//     profile: 'Profile',
//   },
//   mr: {
//     home: 'मुख्यपृष्ठ',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
//   hi: {
//     home: 'होम',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
// };

// export default function AppNavigator({
//   language,
//   onChangeLanguage,
// }: Props) {
//   return (
//     <NavigationContainer>
//       <AppTabs
//         language={language}
//         onChangeLanguage={onChangeLanguage}
//       />
//     </NavigationContainer>
//   );
// }

// function AppTabs({
//   language,
//   onChangeLanguage,
// }: Props) {
//   const insets = useSafeAreaInsets();

//   const t = labels[language];

//   const bottomInset = Math.max(insets.bottom, 0);

//   return (
//     <Tab.Navigator
//       screenOptions={{
//         headerShown: false,

//         tabBarActiveTintColor: '#A52A16',
//         tabBarInactiveTintColor: '#999999',

//         tabBarStyle: [
//           styles.tabBar,
//           {
//             height: 62 + bottomInset,

//             paddingTop: 7,

//             paddingBottom:
//               Platform.OS === 'ios'
//                 ? Math.max(bottomInset, 8)
//                 : bottomInset + 5,
//           },
//         ],

//         tabBarLabelStyle: styles.tabBarLabel,

//         tabBarIconStyle: styles.tabBarIcon,

//         tabBarHideOnKeyboard: true,

//         tabBarItemStyle: styles.tabBarItem,
//       }}
//     >
//       {/* HOME */}
//       <Tab.Screen
//         name="Home"
//         options={{
//           title: t.home,
//           tabBarIcon: ({ color, size }) => (
//             <Home color={color} size={size} />
//           ),
//         }}
//       >
//         {() => <HomeScreen language={language} />}
//       </Tab.Screen>

//       {/* POOJA WITH BOOKING STACK */}
//       <Tab.Screen
//         name="Pooja"
//         options={{
//           title: t.pooja,
//           tabBarIcon: ({ color, size }) => (
//             <Flower2 color={color} size={size} />
//           ),
//         }}
//       >
//         {() => (
//           <PoojaBookingNavigator
//             language={language}
//           />
//         )}
//       </Tab.Screen>

//       {/* BOOKINGS */}
//       <Tab.Screen
//         name="Bookings"
//         options={{
//           title: t.bookings,
//           tabBarIcon: ({ color, size }) => (
//             <CalendarCheck color={color} size={size} />
//           ),
//         }}
//       >
//         {() => (
//           <BookingScreen
//             language={language}
//           />
//         )}
//       </Tab.Screen>

//       {/* PROFILE */}
//       <Tab.Screen
//         name="Profile"
//         options={{
//           title: t.profile,
//           tabBarIcon: ({ color, size }) => (
//             <UserRound color={color} size={size} />
//           ),
//         }}
//       >
//         {() => (
//           <ProfileScreen
//             language={language}
//             onChangeLanguage={onChangeLanguage}
//           />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: '#FFFFFF',

//     borderTopWidth: 1,
//     borderTopColor: '#F0E0D6',

//     elevation: 10,

//     shadowColor: '#000000',
//     shadowOffset: {
//       width: 0,
//       height: -3,
//     },
//     shadowOpacity: 0.06,
//     shadowRadius: 5,
//   },

//   tabBarLabel: {
//     fontSize: 11,
//     fontWeight: '600',
//     marginTop: 2,
//   },

//   tabBarIcon: {
//     marginTop: 2,
//   },

//   tabBarItem: {
//     paddingVertical: 2,
//   },
// });

// import React from 'react';
// import { Platform, StyleSheet } from 'react-native';
// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { NavigationContainer } from '@react-navigation/native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';
// import { Home, Flower2, CalendarCheck, UserRound } from 'lucide-react-native';

// import HomeScreen from '../screens/Home/HomeScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';
// import PoojaBookingNavigator from './PoojaBookingNavigator';
// import type { Language } from '../types/auth.types';

// type AppTabParamList = {
//   Home: undefined;
//   Pooja: undefined;
//   Bookings: undefined;
//   Profile: undefined;
// };

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const Tab = createBottomTabNavigator<AppTabParamList>();

// const labels = {
//   en: {
//     home: 'Home',
//     pooja: 'Pooja',
//     bookings: 'Bookings',
//     profile: 'Profile',
//   },
//   mr: {
//     home: 'मुख्यपृष्ठ',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
//   hi: { home: 'होम', pooja: 'पूजा', bookings: 'बुकिंग', profile: 'प्रोफाइल' },
// };

// export default function AppNavigator({ language, onChangeLanguage }: Props) {
//   return (
//     <NavigationContainer>
//       <AppTabs language={language} onChangeLanguage={onChangeLanguage} />
//     </NavigationContainer>
//   );
// }

// function AppTabs({ language, onChangeLanguage }: Props) {
//   const insets = useSafeAreaInsets();
//   const t = labels[language] || labels.en;
//   const bottomInset = Math.max(insets.bottom, Platform.OS === 'ios' ? 8 : 5);

//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       screenOptions={{
//         headerShown: false,
//         tabBarActiveTintColor: '#8B1A1A',
//         tabBarInactiveTintColor: '#80675B',
//         tabBarStyle: [
//           styles.tabBar,
//           {
//             height: 61 + bottomInset,
//             paddingTop: 7,
//             paddingBottom: bottomInset,
//           },
//         ],
//         tabBarLabelStyle: styles.tabBarLabel,
//         tabBarIconStyle: styles.tabBarIcon,
//         tabBarItemStyle: styles.tabBarItem,
//         tabBarHideOnKeyboard: true,
//       }}
//     >
//       <Tab.Screen
//         name="Home"
//         options={{
//           title: t.home,
//           tabBarIcon: ({ color, size }) => <Home color={color} size={size} />,
//         }}
//       >
//         {() => <HomeScreen language={language} />}
//       </Tab.Screen>

//       <Tab.Screen
//         name="Pooja"
//         options={{
//           title: t.pooja,
//           tabBarIcon: ({ color, size }) => (
//             <Flower2 color={color} size={size} />
//           ),
//         }}
//       >
//         {() => <PoojaBookingNavigator language={language} />}
//       </Tab.Screen>

//       <Tab.Screen
//         name="Bookings"
//         options={{
//           title: t.bookings,
//           tabBarIcon: ({ color, size }) => (
//             <CalendarCheck color={color} size={size} />
//           ),
//         }}
//       >
//         {() => <BookingScreen language={language} />}
//       </Tab.Screen>

//       <Tab.Screen
//         name="Profile"
//         options={{
//           title: t.profile,
//           tabBarIcon: ({ color, size }) => (
//             <UserRound color={color} size={size} />
//           ),
//         }}
//       >
//         {() => (
//           <ProfileScreen
//             language={language}
//             onChangeLanguage={onChangeLanguage}
//           />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: '#FFFFFF',
//     borderTopWidth: 1,
//     borderTopColor: '#EADBCF',
//     elevation: 12,
//     shadowColor: '#3D0C02',
//     shadowOffset: { width: 0, height: -3 },
//     shadowOpacity: 0.08,
//     shadowRadius: 8,
//   },
//   tabBarLabel: { fontSize: 11, fontWeight: '700', marginTop: 2 },
//   tabBarIcon: { marginTop: 1 },
//   tabBarItem: { paddingVertical: 2 },
// });

// import React from 'react';
// import { Platform, StyleSheet, View } from 'react-native';

// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { NavigationContainer } from '@react-navigation/native';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { House, Flame, CalendarCheck, UserRound } from 'lucide-react-native';

// import HomeScreen from '../screens/Home/HomeScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';
// import PoojaBookingNavigator from './PoojaBookingNavigator';

// import type { Language } from '../types/auth.types';

// type AppTabParamList = {
//   Home: undefined;
//   Pooja: undefined;
//   Bookings: undefined;
//   Profile: undefined;
// };

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const Tab = createBottomTabNavigator<AppTabParamList>();

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   muted: '#80675B',
//   white: '#FFFFFF',
//   border: '#EADBCF',
// };

// const labels = {
//   en: {
//     home: 'Home',
//     pooja: 'Pooja',
//     bookings: 'Bookings',
//     profile: 'Profile',
//   },
//   mr: {
//     home: 'मुख्यपृष्ठ',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
//   hi: {
//     home: 'होम',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
// };

// export default function AppNavigator({ language, onChangeLanguage }: Props) {
//   return (
//     <NavigationContainer>
//       <AppTabs language={language} onChangeLanguage={onChangeLanguage} />
//     </NavigationContainer>
//   );
// }

// function AppTabs({ language, onChangeLanguage }: Props) {
//   const insets = useSafeAreaInsets();
//   const t = labels[language] || labels.en;

//   const bottomInset = Math.max(insets.bottom, Platform.OS === 'ios' ? 8 : 6);

//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       screenOptions={{
//         headerShown: false,

//         tabBarActiveTintColor: C.orange,
//         tabBarInactiveTintColor: C.muted,

//         tabBarStyle: [
//           styles.tabBar,
//           {
//             height: 70 + bottomInset,
//             paddingTop: 8,
//             paddingBottom: bottomInset,
//           },
//         ],

//         tabBarLabelStyle: styles.tabBarLabel,
//         tabBarIconStyle: styles.tabBarIcon,
//         tabBarItemStyle: styles.tabBarItem,

//         tabBarHideOnKeyboard: true,
//       }}
//     >
//       {/* HOME */}
//       <Tab.Screen
//         name="Home"
//         options={{
//           title: t.home,
//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <House size={23} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <HomeScreen language={language} />}
//       </Tab.Screen>

//       {/* POOJA */}
//       <Tab.Screen
//         name="Pooja"
//         options={{
//           title: t.pooja,
//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <Flame size={23} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <PoojaBookingNavigator language={language} />}
//       </Tab.Screen>

//       {/* BOOKINGS */}
//       <Tab.Screen
//         name="Bookings"
//         options={{
//           title: t.bookings,
//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <CalendarCheck
//                 size={23}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => <BookingScreen language={language} />}
//       </Tab.Screen>

//       {/* PROFILE */}
//       <Tab.Screen
//         name="Profile"
//         options={{
//           title: t.profile,
//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <UserRound
//                 size={23}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => (
//           <ProfileScreen
//             language={language}
//             onChangeLanguage={onChangeLanguage}
//           />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: C.white,

//     borderTopWidth: 1,
//     borderTopColor: C.border,

//     elevation: 14,

//     shadowColor: C.dark,
//     shadowOffset: {
//       width: 0,
//       height: -4,
//     },
//     shadowOpacity: 0.09,
//     shadowRadius: 10,

//     paddingHorizontal: 5,
//   },

//   tabBarItem: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   tabBarIcon: {
//     marginTop: 0,
//   },

//   tabBarLabel: {
//     fontSize: 11,
//     fontWeight: '700',
//     marginTop: 3,
//     marginBottom: 1,
//     includeFontPadding: false,
//   },

//   iconContainer: {
//     width: 49,
//     height: 34,
//     borderRadius: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'transparent',
//   },

//   activeIconContainer: {
//     backgroundColor: '#FFF0E4',
//     borderWidth: 1.5,
//     borderColor: C.orange,
//   },
// });

// import React from 'react';
// import { Platform, StyleSheet, View } from 'react-native';

// import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { House, Flame, CalendarCheck, UserRound } from 'lucide-react-native';

// import HomeScreen from '../screens/Home/HomeScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';
// import PoojaBookingNavigator from './PoojaBookingNavigator';

// import type { Language } from '../types/auth.types';

// type AppTabParamList = {
//   Home: undefined;
//   Pooja: undefined;
//   Bookings: undefined;
//   Profile: undefined;
// };

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const Tab = createBottomTabNavigator<AppTabParamList>();

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   muted: '#80675B',
//   white: '#FFFFFF',
//   border: '#EADBCF',
// };

// const labels = {
//   en: {
//     home: 'Home',
//     pooja: 'Pooja',
//     bookings: 'Bookings',
//     profile: 'Profile',
//   },
//   mr: {
//     home: 'मुख्यपृष्ठ',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
//   hi: {
//     home: 'होम',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
// };

// export default function AppNavigator({ language, onChangeLanguage }: Props) {
//   // NavigationContainer is owned by RootNavigator.
//   // This component only renders the bottom-tab navigator.
//   return <AppTabs language={language} onChangeLanguage={onChangeLanguage} />;
// }

// function AppTabs({ language, onChangeLanguage }: Props) {
//   const insets = useSafeAreaInsets();
//   const t = labels[language] || labels.en;

//   const bottomInset = Math.max(insets.bottom, Platform.OS === 'ios' ? 8 : 6);

//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       screenOptions={{
//         headerShown: false,

//         tabBarActiveTintColor: C.orange,
//         tabBarInactiveTintColor: C.muted,

//         tabBarStyle: [
//           styles.tabBar,
//           {
//             height: 70 + bottomInset,
//             paddingTop: 8,
//             paddingBottom: bottomInset,
//           },
//         ],

//         tabBarLabelStyle: styles.tabBarLabel,
//         tabBarIconStyle: styles.tabBarIcon,
//         tabBarItemStyle: styles.tabBarItem,

//         tabBarHideOnKeyboard: true,
//       }}
//     >
//       {/* HOME */}
//       <Tab.Screen
//         name="Home"
//         options={{
//           title: t.home,
//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <House size={23} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <HomeScreen language={language} />}
//       </Tab.Screen>

//       {/* POOJA */}
//       <Tab.Screen
//         name="Pooja"
//         options={{
//           title: t.pooja,
//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <Flame size={23} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <PoojaBookingNavigator language={language} />}
//       </Tab.Screen>

//       {/* BOOKINGS */}
//       <Tab.Screen
//         name="Bookings"
//         options={{
//           title: t.bookings,
//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <CalendarCheck
//                 size={23}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => <BookingScreen language={language} />}
//       </Tab.Screen>

//       {/* PROFILE */}
//       <Tab.Screen
//         name="Profile"
//         options={{
//           title: t.profile,
//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <UserRound
//                 size={23}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => (
//           <ProfileScreen
//             language={language}
//             onChangeLanguage={onChangeLanguage}
//           />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: C.white,

//     borderTopWidth: 1,
//     borderTopColor: C.border,

//     elevation: 14,

//     shadowColor: C.dark,
//     shadowOffset: {
//       width: 0,
//       height: -4,
//     },
//     shadowOpacity: 0.09,
//     shadowRadius: 10,

//     paddingHorizontal: 5,
//   },

//   tabBarItem: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   tabBarIcon: {
//     marginTop: 0,
//   },

//   tabBarLabel: {
//     fontSize: 11,
//     fontWeight: '700',
//     marginTop: 3,
//     marginBottom: 1,
//     includeFontPadding: false,
//   },

//   iconContainer: {
//     width: 49,
//     height: 34,
//     borderRadius: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'transparent',
//   },

//   activeIconContainer: {
//     backgroundColor: '#FFF0E4',
//     borderWidth: 1.5,
//     borderColor: C.orange,
//   },
// });

// import React from 'react';
// import { Platform, StyleSheet, View } from 'react-native';

// import {
//   BottomTabBar,
//   createBottomTabNavigator,
//   type BottomTabBarProps,
// } from '@react-navigation/bottom-tabs';

// import {
//   getFocusedRouteNameFromRoute,
//   type NavigatorScreenParams,
// } from '@react-navigation/native';

// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { House, Flame, CalendarCheck, UserRound } from 'lucide-react-native';

// import HomeScreen from '../screens/Home/HomeScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';
// import PoojaBookingNavigator from './PoojaBookingNavigator';

// import type { Language } from '../types/auth.types';
// import type { BookingStackParamList } from '../types/booking.types';

// // ============================================
// // APP TAB PARAM LIST
// // ============================================

// export type AppTabParamList = {
//   Home: undefined;

//   Pooja: NavigatorScreenParams<BookingStackParamList> | undefined;

//   Bookings: undefined;

//   Profile: undefined;
// };

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const Tab = createBottomTabNavigator<AppTabParamList>();

// // ============================================
// // COLORS
// // ============================================

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   muted: '#80675B',
//   white: '#FFFFFF',
//   border: '#EADBCF',
// };

// // ============================================
// // TRANSLATIONS
// // ============================================

// const labels = {
//   en: {
//     home: 'Home',
//     pooja: 'Pooja',
//     bookings: 'Bookings',
//     profile: 'Profile',
//   },

//   mr: {
//     home: 'मुख्यपृष्ठ',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },

//   hi: {
//     home: 'होम',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
// };

// // ============================================
// // BOTTOM TAB VISIBILITY
// // ============================================

// // Bottom Pooja tab is visible ONLY on normal PoojaList.
// // VIP Pooja list, VIP details and booking screens hide tabs.

// const POOJA_TAB_VISIBLE_ROUTE = 'PoojaList';

// function BookingAwareTabBar(props: BottomTabBarProps) {
//   const activeTab = props.state.routes[props.state.index];

//   if (activeTab.name === 'Pooja') {
//     const nestedRoute =
//       getFocusedRouteNameFromRoute(activeTab) ?? POOJA_TAB_VISIBLE_ROUTE;

//     if (nestedRoute !== POOJA_TAB_VISIBLE_ROUTE) {
//       return null;
//     }
//   }

//   return <BottomTabBar {...props} />;
// }

// // ============================================
// // APP NAVIGATOR
// // ============================================

// export default function AppNavigator({ language, onChangeLanguage }: Props) {
//   const insets = useSafeAreaInsets();

//   const t = labels[language] || labels.en;

//   const bottomInset = Math.max(insets.bottom, Platform.OS === 'ios' ? 8 : 6);

//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       tabBar={props => <BookingAwareTabBar {...props} />}
//       screenOptions={{
//         headerShown: false,

//         tabBarActiveTintColor: C.orange,
//         tabBarInactiveTintColor: C.muted,

//         tabBarStyle: [
//           styles.tabBar,
//           {
//             height: 70 + bottomInset,
//             paddingTop: 8,
//             paddingBottom: bottomInset,
//           },
//         ],

//         tabBarLabelStyle: styles.tabBarLabel,
//         tabBarIconStyle: styles.tabBarIcon,
//         tabBarItemStyle: styles.tabBarItem,

//         tabBarHideOnKeyboard: true,
//       }}
//     >
//       {/* ================================== */}
//       {/* HOME TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Home"
//         options={{
//           title: t.home,

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <House size={23} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <HomeScreen language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* POOJA TAB - NORMAL POOJA ONLY */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Pooja"
//         options={{
//           title: t.pooja,

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <Flame size={23} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <PoojaBookingNavigator language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* BOOKINGS TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Bookings"
//         options={{
//           title: t.bookings,

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <CalendarCheck
//                 size={23}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => <BookingScreen language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* PROFILE TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Profile"
//         options={{
//           title: t.profile,

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <UserRound
//                 size={23}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => (
//           <ProfileScreen
//             language={language}
//             onChangeLanguage={onChangeLanguage}
//           />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// // ============================================
// // STYLES
// // ============================================

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: C.white,
//     borderTopWidth: 1,
//     borderTopColor: C.border,

//     elevation: 14,

//     shadowColor: C.dark,
//     shadowOffset: {
//       width: 0,
//       height: -4,
//     },
//     shadowOpacity: 0.09,
//     shadowRadius: 10,

//     paddingHorizontal: 5,
//   },

//   tabBarItem: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   tabBarIcon: {
//     marginTop: 0,
//   },

//   tabBarLabel: {
//     fontSize: 11,
//     fontWeight: '700',
//     marginTop: 3,
//     marginBottom: 1,
//     includeFontPadding: false,
//   },

//   iconContainer: {
//     width: 49,
//     height: 34,
//     borderRadius: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'transparent',
//   },

//   activeIconContainer: {
//     backgroundColor: '#FFF0E4',
//     borderWidth: 1.5,
//     borderColor: C.orange,
//   },
// });

// import React from 'react';
// import { Platform, StyleSheet, View } from 'react-native';

// import {
//   BottomTabBar,
//   createBottomTabNavigator,
//   type BottomTabBarProps,
// } from '@react-navigation/bottom-tabs';

// import {
//   CommonActions,
//   getFocusedRouteNameFromRoute,
//   type NavigatorScreenParams,
// } from '@react-navigation/native';

// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { House, Flame, CalendarCheck, UserRound } from 'lucide-react-native';

// import HomeScreen from '../screens/Home/HomeScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';
// import PoojaBookingNavigator from './PoojaBookingNavigator';

// import type { Language } from '../types/auth.types';
// import type { BookingStackParamList } from '../types/booking.types';

// // ============================================
// // APP TAB PARAM LIST
// // ============================================

// export type AppTabParamList = {
//   Home: undefined;

//   Pooja: NavigatorScreenParams<BookingStackParamList> | undefined;

//   Bookings: undefined;

//   Profile: undefined;
// };

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const Tab = createBottomTabNavigator<AppTabParamList>();

// // ============================================
// // COLORS
// // ============================================

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   muted: '#80675B',
//   white: '#FFFFFF',
//   border: '#EADBCF',
// };

// // ============================================
// // TRANSLATIONS
// // ============================================

// const labels = {
//   en: {
//     home: 'Home',
//     pooja: 'Pooja',
//     bookings: 'Bookings',
//     profile: 'Profile',
//   },

//   mr: {
//     home: 'मुख्यपृष्ठ',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },

//   hi: {
//     home: 'होम',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
// };

// // ============================================
// // BOTTOM TAB VISIBILITY
// // ============================================

// // Bottom Pooja tab is visible ONLY on normal PoojaList.
// // VIP Pooja list, VIP details and booking screens hide tabs.

// const POOJA_TAB_VISIBLE_ROUTE = 'PoojaList';

// function BookingAwareTabBar(props: BottomTabBarProps) {
//   const activeTab = props.state.routes[props.state.index];

//   if (activeTab.name === 'Pooja') {
//     const nestedRoute =
//       getFocusedRouteNameFromRoute(activeTab) ?? POOJA_TAB_VISIBLE_ROUTE;

//     if (nestedRoute !== POOJA_TAB_VISIBLE_ROUTE) {
//       return null;
//     }
//   }

//   return <BottomTabBar {...props} />;
// }

// // ============================================
// // APP NAVIGATOR
// // ============================================

// export default function AppNavigator({ language, onChangeLanguage }: Props) {
//   const insets = useSafeAreaInsets();

//   const t = labels[language] || labels.en;

//   const bottomInset = Math.max(insets.bottom, Platform.OS === 'ios' ? 8 : 6);

//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       tabBar={props => <BookingAwareTabBar {...props} />}
//       screenOptions={{
//         headerShown: false,

//         tabBarActiveTintColor: C.orange,
//         tabBarInactiveTintColor: C.muted,

//         tabBarStyle: [
//           styles.tabBar,
//           {
//             height: 70 + bottomInset,
//             paddingTop: 8,
//             paddingBottom: bottomInset,
//           },
//         ],

//         tabBarLabelStyle: styles.tabBarLabel,
//         tabBarIconStyle: styles.tabBarIcon,
//         tabBarItemStyle: styles.tabBarItem,

//         tabBarHideOnKeyboard: true,
//       }}
//     >
//       {/* ================================== */}
//       {/* HOME TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Home"
//         options={{
//           title: t.home,

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <House size={23} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <HomeScreen language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* POOJA TAB - NORMAL POOJA ONLY */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Pooja"
//         // Pooja tab se bahar jate hi nested stack ko [PoojaList] pe RESET karo.
//         // Isse Darshan / VIP / Chadhawa se aane ke baad bhi Pooja pe
//         // hamesha PoojaList hi khulega.
//         listeners={({ navigation }) => ({
//           blur: () => {
//             const poojaRoute = navigation
//               .getState()
//               .routes.find(r => r.name === 'Pooja');

//             const nestedKey = poojaRoute?.state?.key;

//             if (nestedKey) {
//               navigation.dispatch({
//                 ...CommonActions.reset({
//                   index: 0,
//                   routes: [{ name: 'PoojaList' }],
//                 }),
//                 target: nestedKey,
//               });
//             }
//           },
//         })}
//         options={{
//           title: t.pooja,

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <Flame size={23} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <PoojaBookingNavigator language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* BOOKINGS TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Bookings"
//         options={{
//           title: t.bookings,

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <CalendarCheck
//                 size={23}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => <BookingScreen language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* PROFILE TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Profile"
//         options={{
//           title: t.profile,

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <UserRound
//                 size={23}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => (
//           <ProfileScreen
//             language={language}
//             onChangeLanguage={onChangeLanguage}
//           />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// // ============================================
// // STYLES
// // ============================================

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: C.white,
//     borderTopWidth: 1,
//     borderTopColor: C.border,

//     elevation: 14,

//     shadowColor: C.dark,
//     shadowOffset: {
//       width: 0,
//       height: -4,
//     },
//     shadowOpacity: 0.09,
//     shadowRadius: 10,

//     paddingHorizontal: 5,
//   },

//   tabBarItem: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   tabBarIcon: {
//     marginTop: 0,
//   },

//   tabBarLabel: {
//     fontSize: 11,
//     fontWeight: '700',
//     marginTop: 3,
//     marginBottom: 1,
//     includeFontPadding: false,
//   },

//   iconContainer: {
//     width: 49,
//     height: 34,
//     borderRadius: 20,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'transparent',
//   },

//   activeIconContainer: {
//     backgroundColor: '#FFF0E4',
//     borderWidth: 1.5,
//     borderColor: C.orange,
//   },
// });

// import React from 'react';
// import { Platform, StyleSheet, View, Text } from 'react-native';

// import {
//   BottomTabBar,
//   createBottomTabNavigator,
//   type BottomTabBarProps,
// } from '@react-navigation/bottom-tabs';

// import {
//   CommonActions,
//   getFocusedRouteNameFromRoute,
//   type NavigatorScreenParams,
// } from '@react-navigation/native';

// import { useSafeAreaInsets } from 'react-native-safe-area-context';

// import { House, Flame, CalendarCheck, UserRound } from 'lucide-react-native';

// import HomeScreen from '../screens/Home/HomeScreen';
// import BookingScreen from '../screens/Booking/BookingScreen';
// import ProfileScreen from '../screens/Profile/ProfileScreen';
// import PoojaBookingNavigator from './PoojaBookingNavigator';

// import type { Language } from '../types/auth.types';
// import type { BookingStackParamList } from '../types/booking.types';

// // ============================================
// // APP TAB PARAM LIST
// // ============================================

// export type AppTabParamList = {
//   Home: undefined;
//   Pooja: NavigatorScreenParams<BookingStackParamList> | undefined;
//   Bookings: undefined;
//   Profile: undefined;
// };

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// const Tab = createBottomTabNavigator<AppTabParamList>();

// // ============================================
// // COLORS
// // ============================================

// const C = {
//   dark: '#3D0C02',
//   gold: '#FFD98B',
//   muted: '#80675B',
//   white: '#FFFFFF',
//   border: '#EADBCF',
// };

// // ============================================
// // TRANSLATIONS
// // ============================================

// const labels = {
//   en: {
//     home: 'Home',
//     pooja: 'Pooja',
//     bookings: 'Bookings',
//     profile: 'Profile',
//   },

//   mr: {
//     home: 'मुख्यपृष्ठ',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },

//   hi: {
//     home: 'होम',
//     pooja: 'पूजा',
//     bookings: 'बुकिंग',
//     profile: 'प्रोफाइल',
//   },
// };

// // ============================================
// // BOTTOM TAB VISIBILITY
// // ============================================

// const POOJA_TAB_VISIBLE_ROUTE = 'PoojaList';

// function BookingAwareTabBar(props: BottomTabBarProps) {
//   const activeTab = props.state.routes[props.state.index];

//   if (activeTab.name === 'Pooja') {
//     const nestedRoute =
//       getFocusedRouteNameFromRoute(activeTab) ?? POOJA_TAB_VISIBLE_ROUTE;

//     if (nestedRoute !== POOJA_TAB_VISIBLE_ROUTE) {
//       return null;
//     }
//   }

//   return <BottomTabBar {...props} />;
// }

// // ============================================
// // CUSTOM TAB LABEL
// // ============================================

// type TabLabelProps = {
//   focused: boolean;
//   color: string;
//   label: string;
// };

// function CustomTabLabel({ focused, color, label }: TabLabelProps) {
//   return (
//     <View
//       style={[styles.labelContainer, focused && styles.activeLabelContainer]}
//     >
//       <Text numberOfLines={1} style={[styles.labelText, { color }]}>
//         {label}
//       </Text>
//     </View>
//   );
// }

// // ============================================
// // APP NAVIGATOR
// // ============================================

// export default function AppNavigator({ language, onChangeLanguage }: Props) {
//   const insets = useSafeAreaInsets();

//   const t = labels[language] || labels.en;

//   const bottomInset = Math.max(insets.bottom, Platform.OS === 'ios' ? 8 : 6);

//   return (
//     <Tab.Navigator
//       initialRouteName="Home"
//       tabBar={props => <BookingAwareTabBar {...props} />}
//       screenOptions={{
//         headerShown: false,

//         tabBarActiveTintColor: C.gold,
//         tabBarInactiveTintColor: C.muted,

//         tabBarStyle: [
//           styles.tabBar,
//           {
//             height: 70 + bottomInset,
//             paddingTop: 7,
//             paddingBottom: bottomInset,
//           },
//         ],

//         tabBarIconStyle: styles.tabBarIcon,
//         tabBarItemStyle: styles.tabBarItem,

//         tabBarHideOnKeyboard: true,
//       }}
//     >
//       {/* ================================== */}
//       {/* HOME TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Home"
//         options={{
//           tabBarLabel: ({ focused, color }) => (
//             <CustomTabLabel focused={focused} color={color} label={t.home} />
//           ),

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <House size={22} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <HomeScreen language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* NOTIFICATIONS SCREEN */}
//       {/* ================================== */}

//       {/* ================================== */}
//       {/* POOJA TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Pooja"
//         listeners={({ navigation }) => ({
//           blur: () => {
//             const poojaRoute = navigation
//               .getState()
//               .routes.find(r => r.name === 'Pooja');

//             const nestedKey = poojaRoute?.state?.key;

//             if (nestedKey) {
//               navigation.dispatch({
//                 ...CommonActions.reset({
//                   index: 0,
//                   routes: [{ name: 'PoojaList' }],
//                 }),
//                 target: nestedKey,
//               });
//             }
//           },
//         })}
//         options={{
//           tabBarLabel: ({ focused, color }) => (
//             <CustomTabLabel focused={focused} color={color} label={t.pooja} />
//           ),

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <Flame size={22} color={color} strokeWidth={focused ? 2.7 : 2} />
//             </View>
//           ),
//         }}
//       >
//         {() => <PoojaBookingNavigator language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* BOOKINGS TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Bookings"
//         options={{
//           tabBarLabel: ({ focused, color }) => (
//             <CustomTabLabel
//               focused={focused}
//               color={color}
//               label={t.bookings}
//             />
//           ),

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <CalendarCheck
//                 size={22}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => <BookingScreen language={language} />}
//       </Tab.Screen>

//       {/* ================================== */}
//       {/* PROFILE TAB */}
//       {/* ================================== */}

//       <Tab.Screen
//         name="Profile"
//         options={{
//           tabBarLabel: ({ focused, color }) => (
//             <CustomTabLabel focused={focused} color={color} label={t.profile} />
//           ),

//           tabBarIcon: ({ color, focused }) => (
//             <View
//               style={[
//                 styles.iconContainer,
//                 focused && styles.activeIconContainer,
//               ]}
//             >
//               <UserRound
//                 size={22}
//                 color={color}
//                 strokeWidth={focused ? 2.7 : 2}
//               />
//             </View>
//           ),
//         }}
//       >
//         {() => (
//           <ProfileScreen
//             language={language}
//             onChangeLanguage={onChangeLanguage}
//           />
//         )}
//       </Tab.Screen>
//     </Tab.Navigator>
//   );
// }

// // ============================================
// // STYLES
// // ============================================

// const styles = StyleSheet.create({
//   tabBar: {
//     backgroundColor: C.white,
//     borderTopWidth: 1,
//     borderTopColor: C.border,

//     elevation: 14,

//     shadowColor: C.dark,
//     shadowOffset: {
//       width: 0,
//       height: -4,
//     },
//     shadowOpacity: 0.09,
//     shadowRadius: 10,

//     paddingHorizontal: 5,
//   },

//   tabBarItem: {
//     justifyContent: 'center',
//     alignItems: 'center',
//   },

//   tabBarIcon: {
//     marginTop: 0,
//   },

//   // ICON BACKGROUND

//   iconContainer: {
//     width: 45,
//     height: 34,
//     borderRadius: 18,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'transparent',
//   },

//   activeIconContainer: {
//     backgroundColor: C.dark,
//     borderWidth: 1.3,
//     borderColor: C.gold,
//   },

//   // LABEL BACKGROUND

//   labelContainer: {
//     paddingHorizontal: 9,
//     paddingVertical: 3,
//     borderRadius: 12,
//     alignItems: 'center',
//     justifyContent: 'center',
//     backgroundColor: 'transparent',
//   },

//   activeLabelContainer: {
//     backgroundColor: C.dark,
//     borderWidth: 1,
//     borderColor: C.gold,
//   },

//   labelText: {
//     fontSize: 10,
//     fontWeight: '800',
//     includeFontPadding: false,
//     textAlign: 'center',
//   },
// });

import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Keyboard,
  Platform,
  Pressable,
  StyleSheet,
  View,
} from 'react-native';

import {
  createBottomTabNavigator,
  type BottomTabBarProps,
} from '@react-navigation/bottom-tabs';

import {
  CommonActions,
  getFocusedRouteNameFromRoute,
  type NavigatorScreenParams,
} from '@react-navigation/native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  House,
  Flame,
  CalendarCheck,
  UserRound,
  type LucideIcon,
} from 'lucide-react-native';

import HomeScreen from '../screens/Home/HomeScreen';
import BookingScreen from '../screens/Booking/BookingScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';
import PoojaBookingNavigator from './PoojaBookingNavigator';

import type { Language } from '../types/auth.types';
import type { BookingStackParamList } from '../types/booking.types';

// ============================================
// APP TAB PARAM LIST
// ============================================

export type AppTabParamList = {
  Home: undefined;
  Pooja: NavigatorScreenParams<BookingStackParamList> | undefined;
  Bookings: undefined;
  Profile: undefined;
};

type Props = {
  language: Language;
  onChangeLanguage: () => void;
};

const Tab = createBottomTabNavigator<AppTabParamList>();

// ============================================
// COLORS
// ============================================

const C = {
  dark: '#3D0C02',
  gold: '#FFD98B',
  muted: '#80675B',
  white: '#FFFFFF',
  border: '#EADBCF',
};

// ============================================
// TRANSLATIONS
// ============================================

const labels = {
  en: {
    home: 'Home',
    pooja: 'Pooja',
    bookings: 'Bookings',
    profile: 'Profile',
  },
  mr: {
    home: 'मुख्यपृष्ठ',
    pooja: 'पूजा',
    bookings: 'बुकिंग',
    profile: 'प्रोफाइल',
  },
  hi: {
    home: 'होम',
    pooja: 'पूजा',
    bookings: 'बुकिंग',
    profile: 'प्रोफाइल',
  },
};

const ICONS: Record<keyof AppTabParamList, LucideIcon> = {
  Home: House,
  Pooja: Flame,
  Bookings: CalendarCheck,
  Profile: UserRound,
};

const POOJA_TAB_VISIBLE_ROUTE = 'PoojaList';

// ============================================
// SINGLE TAB BUTTON (icon + name ek pill mein)
// ============================================

type TabButtonProps = {
  focused: boolean;
  label: string;
  Icon: LucideIcon;
  onPress: () => void;
  onLongPress: () => void;
};

function TabButton({
  focused,
  label,
  Icon,
  onPress,
  onLongPress,
}: TabButtonProps) {
  const progress = useRef(new Animated.Value(focused ? 1 : 0)).current;

  useEffect(() => {
    Animated.spring(progress, {
      toValue: focused ? 1 : 0,
      friction: 9,
      tension: 80,
      useNativeDriver: false, // flexGrow native driver support nahi karta
    }).start();
  }, [focused, progress]);

  const flexGrow = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [1, 2.5],
  });

  return (
    <Animated.View style={[styles.item, { flexGrow }]}>
      <Pressable
        onPress={onPress}
        onLongPress={onLongPress}
        accessibilityRole="tab"
        accessibilityLabel={label}
        accessibilityState={{ selected: focused }}
        android_ripple={{ color: C.border }}
        style={({ pressed }) => [
          styles.pill,
          focused && styles.activePill,
          pressed && styles.pressed,
        ]}
      >
        <Icon
          size={21}
          color={focused ? C.gold : C.muted}
          strokeWidth={focused ? 2.6 : 2}
        />

        {focused && (
          <Animated.Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.8}
            maxFontSizeMultiplier={1.2}
            style={[styles.label, { opacity: progress }]}
          >
            {label}
          </Animated.Text>
        )}
      </Pressable>
    </Animated.View>
  );
}

// ============================================
// CUSTOM TAB BAR
// ============================================

function PillTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();
  const [keyboardOpen, setKeyboardOpen] = useState(false);

  // Keyboard khulne par tab bar hide
  useEffect(() => {
    const ios = Platform.OS === 'ios';

    const show = Keyboard.addListener(
      ios ? 'keyboardWillShow' : 'keyboardDidShow',
      () => setKeyboardOpen(true),
    );
    const hide = Keyboard.addListener(
      ios ? 'keyboardWillHide' : 'keyboardDidHide',
      () => setKeyboardOpen(false),
    );

    return () => {
      show.remove();
      hide.remove();
    };
  }, []);

  const activeRoute = state.routes[state.index];

  // Pooja ke andar wali screens par tab bar hide
  const hiddenForPooja =
    activeRoute.name === 'Pooja' &&
    (getFocusedRouteNameFromRoute(activeRoute) ?? POOJA_TAB_VISIBLE_ROUTE) !==
      POOJA_TAB_VISIBLE_ROUTE;

  if (keyboardOpen || hiddenForPooja) {
    return null;
  }

  return (
    <View style={[styles.wrapper, { paddingBottom: insets.bottom }]}>
      <View style={styles.bar}>
        {state.routes.map((route, index) => {
          const focused = state.index === index;
          const { options } = descriptors[route.key];
          const name = route.name as keyof AppTabParamList;

          const onPress = () => {
            const event = navigation.emit({
              type: 'tabPress',
              target: route.key,
              canPreventDefault: true,
            });

            if (!focused && !event.defaultPrevented) {
              navigation.dispatch({
                ...CommonActions.navigate(route.name, route.params),
                target: state.key,
              });
            }
          };

          const onLongPress = () => {
            navigation.emit({ type: 'tabLongPress', target: route.key });
          };

          return (
            <TabButton
              key={route.key}
              focused={focused}
              label={options.title ?? route.name}
              Icon={ICONS[name]}
              onPress={onPress}
              onLongPress={onLongPress}
            />
          );
        })}
      </View>
    </View>
  );
}

// ============================================
// APP NAVIGATOR
// ============================================

export default function AppNavigator({ language, onChangeLanguage }: Props) {
  const t = labels[language] || labels.en;

  return (
    <Tab.Navigator
      initialRouteName="Home"
      tabBar={props => <PillTabBar {...props} />}
      screenOptions={{ headerShown: false }}
    >
      {/* HOME TAB */}
      <Tab.Screen name="Home" options={{ title: t.home }}>
        {() => <HomeScreen language={language} />}
      </Tab.Screen>

      {/* POOJA TAB */}
      <Tab.Screen
        name="Pooja"
        options={{ title: t.pooja }}
        listeners={({ navigation }) => ({
          blur: () => {
            const poojaRoute = navigation
              .getState()
              .routes.find(r => r.name === 'Pooja');

            const nestedKey = poojaRoute?.state?.key;

            if (nestedKey) {
              navigation.dispatch({
                ...CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'PoojaList' }],
                }),
                target: nestedKey,
              });
            }
          },
        })}
      >
        {() => <PoojaBookingNavigator language={language} />}
      </Tab.Screen>

      {/* BOOKINGS TAB */}
      <Tab.Screen name="Bookings" options={{ title: t.bookings }}>
        {() => <BookingScreen language={language} />}
      </Tab.Screen>

      {/* PROFILE TAB */}
      <Tab.Screen name="Profile" options={{ title: t.profile }}>
        {() => (
          <ProfileScreen
            language={language}
            onChangeLanguage={onChangeLanguage}
          />
        )}
      </Tab.Screen>
    </Tab.Navigator>
  );
}

// ============================================
// STYLES
// ============================================

const styles = StyleSheet.create({
  // Full width bar: sides aur bottom se chipka hua
  wrapper: {
    width: '100%',
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.border,

    elevation: 16,
    shadowColor: C.dark,
    shadowOffset: { width: 0, height: -4 },
    shadowOpacity: 0.1,
    shadowRadius: 10,
  },

  bar: {
    flexDirection: 'row',
    alignItems: 'center',
    height: 66,
    paddingHorizontal: 6,
  },

  item: {
    flexBasis: 0,
    paddingHorizontal: 2,
  },

  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    height: 48,
    paddingHorizontal: 8,
    borderRadius: 24,
    borderWidth: 1.3,
    borderColor: 'transparent',
    overflow: 'hidden',
  },

  activePill: {
    backgroundColor: C.dark,
    borderColor: C.gold,
  },

  pressed: {
    opacity: 0.8,
  },

  label: {
    flexShrink: 1,
    marginLeft: 7,
    color: C.gold,
    fontSize: 12.5,
    fontWeight: '800',
    includeFontPadding: false,
  },
});
