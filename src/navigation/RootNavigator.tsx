// import React from 'react';

// import {
//   View,
//   ActivityIndicator,
//   StyleSheet,
// } from 'react-native';

// import { useAuth } from '../context/AuthContext';

// import AuthNavigator from './AuthNavigator';
// import AppNavigator from './AppNavigator';

// import { Language } from '../types/auth.types';

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// export default function RootNavigator({
//   language,
//   onChangeLanguage,
// }: Props) {
//   const {
//     isAuthenticated,
//     isLoading,
//   } = useAuth();

//   if (isLoading) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator
//           size="large"
//           color="#A52A16"
//         />
//       </View>
//     );
//   }

//   if (!isAuthenticated) {
//     return <AuthNavigator language={language} />;
//   }

//   return (
//     <AppNavigator
//       language={language}
//       onChangeLanguage={onChangeLanguage}
//     />
//   );
// }

// const styles = StyleSheet.create({
//   loader: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// import React from 'react';

// import { View, ActivityIndicator, StyleSheet } from 'react-native';

// import { useAuth } from '../context/AuthContext';

// import AppNavigator from './AppNavigator';

// import { Language } from '../types/auth.types';

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// export default function RootNavigator({ language, onChangeLanguage }: Props) {
//   const { isLoading } = useAuth();

//   // Wait until saved login session is restored
//   if (isLoading) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator size="large" color="#A52A16" />
//       </View>
//     );
//   }

//   // Allow guest and authenticated users to access the app
//   return (
//     <AppNavigator language={language} onChangeLanguage={onChangeLanguage} />
//   );
// }

// const styles = StyleSheet.create({
//   loader: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

// import React from 'react';
// import { ActivityIndicator, StyleSheet, View } from 'react-native';
// import { useAuth } from '../context/AuthContext';
// import AppNavigator from './AppNavigator';
// import { Language } from '../types/auth.types';

// type Props = {
//   language: Language;
//   onChangeLanguage: () => void;
// };

// export default function RootNavigator({ language, onChangeLanguage }: Props) {
//   const { isLoading } = useAuth();

//   if (isLoading) {
//     return (
//       <View style={styles.loader}>
//         <ActivityIndicator size="large" color="#A52A16" />
//       </View>
//     );
//   }

//   return (
//     <AppNavigator language={language} onChangeLanguage={onChangeLanguage} />
//   );
// }

// const styles = StyleSheet.create({
//   loader: {
//     flex: 1,
//     backgroundColor: '#FFF9F3',
//     justifyContent: 'center',
//     alignItems: 'center',
//   },
// });

import React from 'react';
import { ActivityIndicator, StyleSheet, View } from 'react-native';

import { NavigationContainer } from '@react-navigation/native';
import type { NavigatorScreenParams } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { useAuth } from '../context/AuthContext';
import AppNavigator from './AppNavigator';
import AuthNavigator from './AuthNavigator';
import MenuScreen from '../screens/Menu/MenuScreen';

import type { Language } from '../types/auth.types';
import type { AuthStackParamList } from './AuthNavigator';
import NotificationsScreen from '../screens/Notification/NotificationsScreen';

type RootStackParamList = {
  Main: NavigatorScreenParams<any> | undefined;
  Menu: undefined;
  Auth: NavigatorScreenParams<AuthStackParamList> | undefined;
  Notifications: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

type Props = {
  language: Language;
  onChangeLanguage: () => void;
};

export default function RootNavigator({ language, onChangeLanguage }: Props) {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#A52A16" />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Main"
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right',
          contentStyle: { backgroundColor: '#FFF9F3' },
        }}
      >
        <Stack.Screen name="Main">
          {() => (
            <AppNavigator
              language={language}
              onChangeLanguage={onChangeLanguage}
            />
          )}
        </Stack.Screen>

        <Stack.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{
            headerShown: false,
          }}
        />

        <Stack.Screen name="Menu">
          {() => <MenuScreen language={language} />}
        </Stack.Screen>

        {!isAuthenticated && (
          <Stack.Screen name="Auth">
            {() => <AuthNavigator language={language} />}
          </Stack.Screen>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  loader: {
    flex: 1,
    backgroundColor: '#FFF9F3',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
