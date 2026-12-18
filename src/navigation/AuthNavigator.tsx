// import React from 'react';

// import { createNativeStackNavigator } from '@react-navigation/native-stack';
// import { NavigationContainer } from '@react-navigation/native';

// import LoginScreen from '../screens/Auth/LoginScreen';
// import RegisterScreen from '../screens/Auth/RegisterScreen';

// import { Language } from '../types/auth.types';

// export type AuthStackParamList = {
//   Login: undefined;
//   Register: undefined;
// };

// const Stack = createNativeStackNavigator<AuthStackParamList>();

// type Props = {
//   language: Language;
// };

// export default function AuthNavigator({ language }: Props) {
//   return (
//     <NavigationContainer>
//       <Stack.Navigator
//         initialRouteName="Login"
//         screenOptions={{
//           headerShown: false,
//           animation: 'slide_from_right',
//           contentStyle: {
//             backgroundColor: '#FFF9F3',
//           },
//         }}
//       >
//         <Stack.Screen name="Login">
//           {({ navigation }) => (
//             <LoginScreen
//               language={language}
//               onRegister={() => navigation.navigate('Register')}
//             />
//           )}
//         </Stack.Screen>

//         <Stack.Screen name="Register">
//           {({ navigation }) => (
//             <RegisterScreen
//               language={language}
//               onLogin={() => navigation.navigate('Login')}
//             />
//           )}
//         </Stack.Screen>
//       </Stack.Navigator>
//     </NavigationContainer>
//   );
// }

import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/Auth/LoginScreen';
import RegisterScreen from '../screens/Auth/RegisterScreen';
import type { Language } from '../types/auth.types';

export type AuthStackParamList = {
  Login: undefined;
  Register: undefined;
};

const Stack = createNativeStackNavigator<AuthStackParamList>();

type Props = {
  language: Language;
};

export default function AuthNavigator({ language }: Props) {
  return (
    // Do not add NavigationContainer here.
    // AuthNavigator is nested inside RootNavigator's stack.
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerShown: false,
        animation: 'slide_from_right',
        contentStyle: {
          backgroundColor: '#FFF9F3',
        },
      }}
    >
      <Stack.Screen name="Login">
        {({ navigation }) => (
          <LoginScreen
            language={language}
            onRegister={() => navigation.navigate('Register')}
          />
        )}
      </Stack.Screen>

      <Stack.Screen name="Register">
        {({ navigation }) => (
          <RegisterScreen
            language={language}
            onLogin={() => navigation.navigate('Login')}
          />
        )}
      </Stack.Screen>
    </Stack.Navigator>
  );
}
