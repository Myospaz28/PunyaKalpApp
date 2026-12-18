// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import PoojaScreen from '../screens/Pooja/PoojaScreen';
// import PackageScreen from '../screens/Booking/PackageScreen';

// import { Language } from '../types/auth.types';
// import { BookingStackParamList } from '../types/booking.types';
// import CalendarScreen from '../screens/Booking/CalendarScreen';
// import DevoteeDetailsScreen from '../screens/Booking/DevoteeDetailsScreen';
// import PaymentScreen from '../screens/Booking/PaymentScreen';
// import BookingSuccessScreen from '../screens/Booking/BookingSuccessScreen';
// import ChadhavaSelectionScreen from '../screens/Booking/ChadhavaSelectionScreen';

// const Stack = createNativeStackNavigator<BookingStackParamList>();

// type Props = {
//   language: Language;
// };

// export default function PoojaBookingNavigator({ language }: Props) {
//   return (
//     <Stack.Navigator
//       initialRouteName="PoojaList"
//       screenOptions={{
//         headerShown: false,
//         animation: 'slide_from_right',
//       }}
//     >
//       <Stack.Screen name="PoojaList">
//         {({ navigation }) => <PoojaScreen language={language} />}
//       </Stack.Screen>

//       <Stack.Screen name="PackageSelection">
//         {({ route, navigation }) => (
//           <PackageScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//       <Stack.Screen name="Calendar">
//         {({ route, navigation }) => (
//           <CalendarScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//       <Stack.Screen name="ChadhavaSelection">
//         {({ route, navigation }) => (
//           <ChadhavaSelectionScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//       <Stack.Screen name="DevoteeDetails">
//         {({ route, navigation }) => (
//           <DevoteeDetailsScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//       <Stack.Screen name="Payment">
//         {({ route, navigation }) => (
//           <PaymentScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//       <Stack.Screen name="BookingSuccess">
//         {({ route, navigation }) => (
//           <BookingSuccessScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//     </Stack.Navigator>
//   );
// }

// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import PoojaScreen from '../screens/Pooja/PoojaScreen';
// import PackageScreen from '../screens/Booking/PackageScreen';
// import CalendarScreen from '../screens/Booking/CalendarScreen';
// import DevoteeDetailsScreen from '../screens/Booking/DevoteeDetailsScreen';
// import PaymentScreen from '../screens/Booking/PaymentScreen';
// import BookingSuccessScreen from '../screens/Booking/BookingSuccessScreen';
// import ChadhavaSelectionScreen from '../screens/Booking/ChadhavaSelectionScreen';
// import LoginScreen from '../screens/Auth/LoginScreen';
// import RegisterScreen from '../screens/Auth/RegisterScreen';

// import { Language } from '../types/auth.types';
// import { BookingStackParamList } from '../types/booking.types';

// const Stack = createNativeStackNavigator<BookingStackParamList>();

// type Props = { language: Language };

// export default function PoojaBookingNavigator({ language }: Props) {
//   return (
//     <Stack.Navigator
//       initialRouteName="PoojaList"
//       screenOptions={{ headerShown: false, animation: 'slide_from_right' }}
//     >
//       <Stack.Screen name="PoojaList">
//         {() => <PoojaScreen language={language} />}
//       </Stack.Screen>

//       <Stack.Screen name="PackageSelection">
//         {({ route, navigation }) => (
//           <PackageScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="Calendar">
//         {({ route, navigation }) => (
//           <CalendarScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="ChadhavaSelection">
//         {({ route, navigation }) => (
//           <ChadhavaSelectionScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="DevoteeDetails">
//         {({ route, navigation }) => (
//           <DevoteeDetailsScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="Payment">
//         {({ route, navigation }) => (
//           <PaymentScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="AuthLogin">
//         {({ navigation }) => (
//           <LoginScreen
//             language={language}
//             onRegister={() => navigation.navigate('AuthRegister')}
//             onLoginSuccess={() => navigation.goBack()}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="AuthRegister">
//         {({ navigation }) => (
//           <RegisterScreen
//             language={language}
//             onLogin={() => navigation.goBack()}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="BookingSuccess">
//         {({ route, navigation }) => (
//           <BookingSuccessScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//     </Stack.Navigator>
//   );
// }

// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import PoojaScreen from '../screens/Pooja/PoojaScreen';
// import PackageScreen from '../screens/Booking/PackageScreen';
// import CalendarScreen from '../screens/Booking/CalendarScreen';
// import ChadhavaSelectionScreen from '../screens/Booking/ChadhavaSelectionScreen';
// import DevoteeDetailsScreen from '../screens/Booking/DevoteeDetailsScreen';
// import PaymentScreen from '../screens/Booking/PaymentScreen';
// import BookingSuccessScreen from '../screens/Booking/BookingSuccessScreen';

// import type { Language } from '../types/auth.types';
// import type { BookingStackParamList } from '../types/booking.types';

// const Stack = createNativeStackNavigator<BookingStackParamList>();

// type Props = { language: Language };

// export default function PoojaBookingNavigator({ language }: Props) {
//   return (
//     <Stack.Navigator
//       initialRouteName="PoojaList"
//       screenOptions={{
//         headerShown: false,
//         animation: 'slide_from_right',
//         contentStyle: { backgroundColor: '#FFF9F5' },
//       }}
//     >
//       <Stack.Screen name="PoojaList">
//         {() => <PoojaScreen language={language} />}
//       </Stack.Screen>

//       <Stack.Screen name="PackageSelection">
//         {({ route, navigation }) => (
//           <PackageScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="Calendar">
//         {({ route, navigation }) => (
//           <CalendarScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="ChadhavaSelection">
//         {({ route, navigation }) => (
//           <ChadhavaSelectionScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="DevoteeDetails">
//         {({ route, navigation }) => (
//           <DevoteeDetailsScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="Payment">
//         {({ route, navigation }) => (
//           <PaymentScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="BookingSuccess">
//         {({ route, navigation }) => (
//           <BookingSuccessScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//     </Stack.Navigator>
//   );
// }

// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import PoojaScreen from '../screens/Pooja/PoojaScreen';
// import PackageScreen from '../screens/Booking/PackageScreen';
// import CalendarScreen from '../screens/Booking/CalendarScreen';
// import ChadhavaSelectionScreen from '../screens/Booking/ChadhavaSelectionScreen';
// import DevoteeDetailsScreen from '../screens/Booking/DevoteeDetailsScreen';
// import PaymentScreen from '../screens/Booking/PaymentScreen';
// import BookingSuccessScreen from '../screens/Booking/BookingSuccessScreen';
// import VipPoojaDetailScreen from '../screens/Booking/VipPoojaDetailScreen';

// import type { Language } from '../types/auth.types';
// import type { BookingStackParamList } from '../types/booking.types';

// const Stack = createNativeStackNavigator<BookingStackParamList>();

// type Props = {
//   language: Language;
// };

// export default function PoojaBookingNavigator({ language }: Props) {
//   return (
//     <Stack.Navigator
//       initialRouteName="PoojaList"
//       screenOptions={{
//         headerShown: false,
//         animation: 'slide_from_right',
//         contentStyle: {
//           backgroundColor: '#FFF9F5',
//         },
//       }}
//     >
//       <Stack.Screen name="PoojaList">
//         {() => <PoojaScreen language={language} />}
//       </Stack.Screen>

//       <Stack.Screen name="VipPoojaDetail">
//         {({ route, navigation }) => (
//           <VipPoojaDetailScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="PackageSelection">
//         {({ route, navigation }) => (
//           <PackageScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="Calendar">
//         {({ route, navigation }) => (
//           <CalendarScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="ChadhavaSelection">
//         {({ route, navigation }) => (
//           <ChadhavaSelectionScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="DevoteeDetails">
//         {({ route, navigation }) => (
//           <DevoteeDetailsScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="Payment">
//         {({ route, navigation }) => (
//           <PaymentScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="BookingSuccess">
//         {({ route, navigation }) => (
//           <BookingSuccessScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//     </Stack.Navigator>
//   );
// }

// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import PoojaScreen from '../screens/Pooja/PoojaScreen';
// import PackageScreen from '../screens/Booking/PackageScreen';
// import CalendarScreen from '../screens/Booking/CalendarScreen';
// import ChadhavaSelectionScreen from '../screens/Booking/ChadhavaSelectionScreen';
// import DevoteeDetailsScreen from '../screens/Booking/DevoteeDetailsScreen';
// import PaymentScreen from '../screens/Booking/PaymentScreen';
// import BookingSuccessScreen from '../screens/Booking/BookingSuccessScreen';

// import VipPoojaListScreen from '../screens/Pooja/VipPoojaListScreen';
// import VipPoojaDetailScreen from '../screens/Booking/VipPoojaDetailScreen';

// import type { Language } from '../types/auth.types';
// import type { BookingStackParamList } from '../types/booking.types';

// const Stack = createNativeStackNavigator<BookingStackParamList>();

// type Props = {
//   language: Language;
// };

// export default function PoojaBookingNavigator({ language }: Props) {
//   return (
//     <Stack.Navigator
//       initialRouteName="PoojaList"
//       screenOptions={{
//         headerShown: false,
//         animation: 'slide_from_right',
//         contentStyle: {
//           backgroundColor: '#FFF9F5',
//         },
//       }}
//     >
//       {/* NORMAL POOJA LIST */}
//       <Stack.Screen name="PoojaList">
//         {() => <PoojaScreen language={language} />}
//       </Stack.Screen>

//       {/* VIP POOJA LIST */}
//       <Stack.Screen name="VipPoojaList">
//         {() => <VipPoojaListScreen language={language} />}
//       </Stack.Screen>

//       {/* VIP POOJA DETAILS */}
//       <Stack.Screen name="VipPoojaDetail">
//         {({ route, navigation }) => (
//           <VipPoojaDetailScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* NORMAL PACKAGE SELECTION */}
//       <Stack.Screen name="PackageSelection">
//         {({ route, navigation }) => (
//           <PackageScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* CALENDAR */}
//       <Stack.Screen name="Calendar">
//         {({ route, navigation }) => (
//           <CalendarScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* CHADHAVA SELECTION */}
//       <Stack.Screen name="ChadhavaSelection">
//         {({ route, navigation }) => (
//           <ChadhavaSelectionScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* DEVOTEE DETAILS */}
//       <Stack.Screen name="DevoteeDetails">
//         {({ route, navigation }) => (
//           <DevoteeDetailsScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* PAYMENT */}
//       <Stack.Screen name="Payment">
//         {({ route, navigation }) => (
//           <PaymentScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* BOOKING SUCCESS */}
//       <Stack.Screen name="BookingSuccess">
//         {({ route, navigation }) => (
//           <BookingSuccessScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//     </Stack.Navigator>
//   );
// }

// import React from 'react';
// import { createNativeStackNavigator } from '@react-navigation/native-stack';

// import PoojaScreen from '../screens/Pooja/PoojaScreen';
// import PackageScreen from '../screens/Booking/PackageScreen';
// import CalendarScreen from '../screens/Booking/CalendarScreen';
// import ChadhavaSelectionScreen from '../screens/Booking/ChadhavaSelectionScreen';
// import DevoteeDetailsScreen from '../screens/Booking/DevoteeDetailsScreen';
// import PaymentScreen from '../screens/Booking/PaymentScreen';
// import BookingSuccessScreen from '../screens/Booking/BookingSuccessScreen';
// import LoginScreen from '../screens/Auth/LoginScreen';
// import RegisterScreen from '../screens/Auth/RegisterScreen';

// import ChadhavaPoojaListScreen from '../screens/Pooja/ChadhavaPoojaListScreen';
// import ChadhavaSelectionOnlyScreen from '../screens/Booking/ChadhavaSelectionOnlyScreen';
// import ChadhavaDevoteeDetailsScreen from '../screens/Booking/ChadhavaDevoteeDetailsScreen';
// import ChadhavaBookingSuccessScreen from '../screens/Booking/ChadhavaBookingSuccessScreen';

// import VipPoojaListScreen from '../screens/Pooja/VipPoojaListScreen';
// import VipPoojaDetailScreen from '../screens/Booking/VipPoojaDetailScreen';

// import type { Language } from '../types/auth.types';
// import type { BookingStackParamList } from '../types/booking.types';

// const Stack = createNativeStackNavigator<BookingStackParamList>();

// type Props = {
//   language: Language;
// };

// export default function PoojaBookingNavigator({ language }: Props) {
//   return (
//     <Stack.Navigator
//       initialRouteName="PoojaList"
//       screenOptions={{
//         headerShown: false,
//         animation: 'slide_from_right',
//         contentStyle: { backgroundColor: '#FFF9F5' },
//       }}
//     >
//       {/* NORMAL POOJA FLOW */}
//       <Stack.Screen name="PoojaList">
//         {() => <PoojaScreen language={language} />}
//       </Stack.Screen>

//       <Stack.Screen name="PackageSelection">
//         {({ route, navigation }) => (
//           <PackageScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="Calendar">
//         {({ route, navigation }) => (
//           <CalendarScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* Existing Chadhava screen used by the normal Pooja flow */}
//       <Stack.Screen name="ChadhavaSelection">
//         {({ route, navigation }) => (
//           <ChadhavaSelectionScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="DevoteeDetails">
//         {({ route, navigation }) => (
//           <DevoteeDetailsScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* SEPARATE CHADHAVA-ONLY FLOW */}
//       <Stack.Screen name="ChadhavaPoojaList">
//         {({ route, navigation }) => (
//           <ChadhavaPoojaListScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="ChadhavaOnlySelection">
//         {({ route, navigation }) => (
//           <ChadhavaSelectionOnlyScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="ChadhavaDevoteeDetails">
//         {({ route, navigation }) => (
//           <ChadhavaDevoteeDetailsScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* SHARED PAYMENT SCREEN: both booking flows use this */}
//       <Stack.Screen name="Payment">
//         {({ route, navigation }) => (
//           <PaymentScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* VIP POOJA FLOW */}
//       <Stack.Screen name="VipPoojaList">
//         {() => <VipPoojaListScreen language={language} />}
//       </Stack.Screen>

//       <Stack.Screen name="VipPoojaDetail">
//         {({ route, navigation }) => (
//           <VipPoojaDetailScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* EXISTING NESTED AUTH ROUTES */}
//       <Stack.Screen name="AuthLogin">
//         {({ navigation }) => (
//           <LoginScreen
//             language={language}
//             onRegister={() => navigation.navigate('AuthRegister')}
//             onLoginSuccess={() => navigation.goBack()}
//           />
//         )}
//       </Stack.Screen>

//       <Stack.Screen name="AuthRegister">
//         {({ navigation }) => (
//           <RegisterScreen
//             language={language}
//             onLogin={() => navigation.goBack()}
//           />
//         )}
//       </Stack.Screen>

//       {/* SEPARATE CHADHAVA SUCCESS */}
//       <Stack.Screen name="ChadhavaBookingSuccess">
//         {({ route, navigation }) => (
//           <ChadhavaBookingSuccessScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>

//       {/* NORMAL / VIP POOJA BOOKING SUCCESS */}
//       <Stack.Screen name="BookingSuccess">
//         {({ route, navigation }) => (
//           <BookingSuccessScreen
//             language={language}
//             route={route}
//             navigation={navigation}
//           />
//         )}
//       </Stack.Screen>
//     </Stack.Navigator>
//   );
// }

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import PoojaScreen from '../screens/Pooja/PoojaScreen';
import PackageScreen from '../screens/Booking/PackageScreen';
import CalendarScreen from '../screens/Booking/CalendarScreen';
import ChadhavaSelectionScreen from '../screens/Booking/ChadhavaSelectionScreen';
import DevoteeDetailsScreen from '../screens/Booking/DevoteeDetailsScreen';
import PaymentScreen from '../screens/Booking/PaymentScreen';
import BookingSuccessScreen from '../screens/Booking/BookingSuccessScreen';
import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';

import ChadhavaPoojaListScreen from '../screens/Pooja/ChadhavaPoojaListScreen';
import ChadhavaSelectionOnlyScreen from '../screens/Booking/ChadhavaSelectionOnlyScreen';
import ChadhavaDevoteeDetailsScreen from '../screens/Booking/ChadhavaDevoteeDetailsScreen';
import ChadhavaBookingSuccessScreen from '../screens/Booking/ChadhavaBookingSuccessScreen';

import VipPoojaListScreen from '../screens/Pooja/VipPoojaListScreen';
import VipPoojaDetailScreen from '../screens/Booking/VipPoojaDetailScreen';

// DARSHAN SCREEN
import DarshanScreen from '../screens/Darshan/DarshanScreen';

import type { Language } from '../types/auth.types';
import type { BookingStackParamList } from '../types/booking.types';

const Stack = createNativeStackNavigator<BookingStackParamList>();

type Props = {
  language: Language;
};

export default function PoojaBookingNavigator({ language }: Props) {
  return (
    <Stack.Navigator
      initialRouteName="PoojaList"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: { backgroundColor: '#FFF9F5' },
      }}
    >
      {/* ================================== */}
      {/* NORMAL POOJA FLOW */}
      {/* ================================== */}

      <Stack.Screen name="PoojaList">
        {() => <PoojaScreen language={language} />}
      </Stack.Screen>

      {/* ================================== */}
      {/* DARSHAN BOOKING FLOW */}
      {/* ================================== */}

      <Stack.Screen name="Darshan">
        {() => <DarshanScreen language={language} />}
      </Stack.Screen>

      <Stack.Screen name="PackageSelection">
        {({ route, navigation }) => (
          <PackageScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Calendar">
        {({ route, navigation }) => (
          <CalendarScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      {/* Existing Chadhava screen used by normal Pooja flow */}

      <Stack.Screen name="ChadhavaSelection">
        {({ route, navigation }) => (
          <ChadhavaSelectionScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="DevoteeDetails">
        {({ route, navigation }) => (
          <DevoteeDetailsScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      {/* ================================== */}
      {/* SEPARATE CHADHAVA-ONLY FLOW */}
      {/* ================================== */}

      <Stack.Screen name="ChadhavaPoojaList">
        {({ route, navigation }) => (
          <ChadhavaPoojaListScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="ChadhavaOnlySelection">
        {({ route, navigation }) => (
          <ChadhavaSelectionOnlyScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="ChadhavaDevoteeDetails">
        {({ route, navigation }) => (
          <ChadhavaDevoteeDetailsScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      {/* ================================== */}
      {/* SHARED PAYMENT SCREEN */}
      {/* POOJA + CHADHAVA + VIP + DARSHAN */}
      {/* ================================== */}

      <Stack.Screen name="Payment">
        {({ route, navigation }) => (
          <PaymentScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      {/* ================================== */}
      {/* VIP POOJA FLOW */}
      {/* ================================== */}

      <Stack.Screen name="VipPoojaList">
        {() => <VipPoojaListScreen language={language} />}
      </Stack.Screen>

      <Stack.Screen name="VipPoojaDetail">
        {({ route, navigation }) => (
          <VipPoojaDetailScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      {/* ================================== */}
      {/* AUTHENTICATION */}
      {/* ================================== */}

      <Stack.Screen name="AuthLogin">
        {({ navigation }) => (
          <LoginScreen
            language={language}
            onRegister={() => navigation.navigate('AuthRegister')}
            onLoginSuccess={() => navigation.goBack()}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="AuthRegister">
        {({ navigation }) => (
          <RegisterScreen
            language={language}
            onLogin={() => navigation.goBack()}
          />
        )}
      </Stack.Screen>

      {/* ================================== */}
      {/* CHADHAVA BOOKING SUCCESS */}
      {/* ================================== */}

      <Stack.Screen name="ChadhavaBookingSuccess">
        {({ route, navigation }) => (
          <ChadhavaBookingSuccessScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>

      {/* ================================== */}
      {/* NORMAL / VIP / DARSHAN SUCCESS */}
      {/* ================================== */}

      <Stack.Screen name="BookingSuccess">
        {({ route, navigation }) => (
          <BookingSuccessScreen
            language={language}
            route={route}
            navigation={navigation}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
