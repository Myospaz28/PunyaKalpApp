// import React from 'react';
// import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
// import { ArrowLeft, Menu } from 'lucide-react-native';

// const logo = require('../../assets/images/punyakal-logo.jpeg');

// const C = {
//   dark: '#3D0C02',
//   heading: '#FFD98B',
//   cream: '#E7C9B5',
//   border: 'rgba(255,217,139,0.25)',
// };

// type Props = {
//   isLoggedIn: boolean;
//   onMenuPress: () => void;
//   onLoginPress: () => void;
//   onProfilePress: () => void;
//   onBrandPress?: () => void;
//   showBackButton?: boolean;
//   onBackPress?: () => void;
//   language?: 'en' | 'mr' | 'hi';
// };

// const DAYS = {
//   en: [
//     'Sunday',
//     'Monday',
//     'Tuesday',
//     'Wednesday',
//     'Thursday',
//     'Friday',
//     'Saturday',
//   ],
//   mr: [
//     'रविवार',
//     'सोमवार',
//     'मंगळवार',
//     'बुधवार',
//     'गुरुवार',
//     'शुक्रवार',
//     'शनिवार',
//   ],
//   hi: [
//     'रविवार',
//     'सोमवार',
//     'मंगलवार',
//     'बुधवार',
//     'गुरुवार',
//     'शुक्रवार',
//     'शनिवार',
//   ],
// };

// const MONTHS = {
//   en: [
//     'January',
//     'February',
//     'March',
//     'April',
//     'May',
//     'June',
//     'July',
//     'August',
//     'September',
//     'October',
//     'November',
//     'December',
//   ],
//   mr: [
//     'जानेवारी',
//     'फेब्रुवारी',
//     'मार्च',
//     'एप्रिल',
//     'मे',
//     'जून',
//     'जुलै',
//     'ऑगस्ट',
//     'सप्टेंबर',
//     'ऑक्टोबर',
//     'नोव्हेंबर',
//     'डिसेंबर',
//   ],
//   hi: [
//     'जनवरी',
//     'फ़रवरी',
//     'मार्च',
//     'अप्रैल',
//     'मई',
//     'जून',
//     'जुलाई',
//     'अगस्त',
//     'सितंबर',
//     'अक्टूबर',
//     'नवंबर',
//     'दिसंबर',
//   ],
// };

// export default function AppHeader({
//   onMenuPress,
//   showBackButton = false,
//   onBackPress,
//   language = 'en',
// }: Props) {
//   const now = new Date();

//   const day = DAYS[language][now.getDay()];
//   const date = `${now.getDate()} ${
//     MONTHS[language][now.getMonth()]
//   } ${now.getFullYear()}`;

//   return (
//     <View style={styles.header}>
//       {/* LEFT LOGO / BACK BUTTON */}
//       <View style={styles.logoContainer}>
//         {showBackButton ? (
//           <Pressable
//             style={styles.backButton}
//             onPress={onBackPress}
//             accessibilityRole="button"
//             accessibilityLabel="Go back"
//           >
//             <ArrowLeft size={24} color={C.heading} />
//           </Pressable>
//         ) : (
//           <View style={styles.logoWrap}>
//             <Image source={logo} style={styles.logo} resizeMode="contain" />
//           </View>
//         )}
//       </View>

//       {/* CENTER DATE AND DAY */}
//       <View style={styles.dateBlock}>
//         <Text style={styles.dayText} numberOfLines={1}>
//           {day}
//         </Text>

//         <Text style={styles.dateText} numberOfLines={1}>
//           {date}
//         </Text>
//       </View>

//       {/* RIGHT MENU */}
//       <Pressable
//         style={styles.iconButton}
//         onPress={onMenuPress}
//         accessibilityRole="button"
//         accessibilityLabel="Open menu"
//         hitSlop={8}
//       >
//         <Menu size={24} color={C.heading} strokeWidth={2.3} />
//       </Pressable>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   header: {
//     minHeight: 66,
//     paddingHorizontal: 15,
//     paddingVertical: 9,
//     backgroundColor: C.dark,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     borderBottomWidth: StyleSheet.hairlineWidth,
//     borderBottomColor: C.border,
//     elevation: 4,
//     shadowColor: C.dark,
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.15,
//     shadowRadius: 4,
//     zIndex: 10,
//   },

//   logoContainer: {
//     width: 43,
//     height: 43,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   logoWrap: {
//     width: 40,
//     height: 40,
//     borderRadius: 20,
//     backgroundColor: '#FFFFFF',
//     borderWidth: 1.5,
//     borderColor: C.heading,
//     overflow: 'hidden',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   logo: {
//     width: '100%',
//     height: '100%',
//   },

//   backButton: {
//     width: 43,
//     height: 43,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   dateBlock: {
//     flex: 1,
//     justifyContent: 'center',
//     paddingLeft: 2,
//   },

//   dayText: {
//     color: C.heading,
//     fontSize: 17,
//     lineHeight: 23,
//     fontWeight: '800',
//     letterSpacing: 0.2,
//   },

//   dateText: {
//     color: C.cream,
//     fontSize: 12,
//     lineHeight: 18,
//     fontWeight: '500',
//     marginTop: 1,
//     letterSpacing: 0.2,
//   },

//   iconButton: {
//     width: 43,
//     height: 43,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderRadius: 22,
//     borderWidth: 1,
//     borderColor: C.border,
//     backgroundColor: 'rgba(255,255,255,0.06)',
//   },
// });

import React from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import { ArrowLeft, Bell, Menu } from 'lucide-react-native';

const logo = require('../../assets/images/punyakal-logo.jpeg');

const C = {
  dark: '#3D0C02',
  heading: '#FFD98B',
  cream: '#E7C9B5',
  border: 'rgba(255,217,139,0.25)',
  notification: '#E53935',
};

type Props = {
  isLoggedIn: boolean;
  onMenuPress: () => void;
  onLoginPress: () => void;
  onProfilePress: () => void;
  onBrandPress?: () => void;

  showBackButton?: boolean;
  onBackPress?: () => void;

  onNotificationPress?: () => void;
  unreadCount?: number;

  language?: 'en' | 'mr' | 'hi';
};

const DAYS = {
  en: [
    'Sunday',
    'Monday',
    'Tuesday',
    'Wednesday',
    'Thursday',
    'Friday',
    'Saturday',
  ],
  mr: [
    'रविवार',
    'सोमवार',
    'मंगळवार',
    'बुधवार',
    'गुरुवार',
    'शुक्रवार',
    'शनिवार',
  ],
  hi: [
    'रविवार',
    'सोमवार',
    'मंगलवार',
    'बुधवार',
    'गुरुवार',
    'शुक्रवार',
    'शनिवार',
  ],
};

const MONTHS = {
  en: [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ],
  mr: [
    'जानेवारी',
    'फेब्रुवारी',
    'मार्च',
    'एप्रिल',
    'मे',
    'जून',
    'जुलै',
    'ऑगस्ट',
    'सप्टेंबर',
    'ऑक्टोबर',
    'नोव्हेंबर',
    'डिसेंबर',
  ],
  hi: [
    'जनवरी',
    'फ़रवरी',
    'मार्च',
    'अप्रैल',
    'मई',
    'जून',
    'जुलाई',
    'अगस्त',
    'सितंबर',
    'अक्टूबर',
    'नवंबर',
    'दिसंबर',
  ],
};

export default function AppHeader({
  onMenuPress,
  showBackButton = false,
  onBackPress,
  language = 'en',
  onNotificationPress,
  unreadCount = 0,
}: Props) {
  const now = new Date();

  const day = DAYS[language][now.getDay()];

  const date = `${now.getDate()} ${
    MONTHS[language][now.getMonth()]
  } ${now.getFullYear()}`;

  return (
    <View style={styles.header}>
      {/* LEFT LOGO / BACK BUTTON */}
      <View style={styles.logoContainer}>
        {showBackButton ? (
          <Pressable
            style={styles.backButton}
            onPress={onBackPress}
            accessibilityRole="button"
            accessibilityLabel="Go back"
          >
            <ArrowLeft size={24} color={C.heading} />
          </Pressable>
        ) : (
          <View style={styles.logoWrap}>
            <Image source={logo} style={styles.logo} resizeMode="contain" />
          </View>
        )}
      </View>

      {/* CENTER DATE AND DAY */}
      <View style={styles.dateBlock}>
        <Text style={styles.dayText} numberOfLines={1}>
          {day}
        </Text>

        <Text style={styles.dateText} numberOfLines={1}>
          {date}
        </Text>
      </View>

      {/* NOTIFICATION BUTTON */}
      <Pressable
        style={styles.notificationButton}
        onPress={onNotificationPress}
        accessibilityRole="button"
        accessibilityLabel={`Notifications, ${unreadCount} unread`}
        hitSlop={8}
      >
        <Bell size={22} color={C.heading} strokeWidth={2.2} />

        {unreadCount > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>
              {unreadCount > 99 ? '99+' : unreadCount}
            </Text>
          </View>
        )}
      </Pressable>

      {/* MENU BUTTON */}
      <Pressable
        style={styles.iconButton}
        onPress={onMenuPress}
        accessibilityRole="button"
        accessibilityLabel="Open menu"
        hitSlop={8}
      >
        <Menu size={24} color={C.heading} strokeWidth={2.3} />
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    minHeight: 66,
    paddingHorizontal: 12,
    paddingVertical: 9,
    backgroundColor: C.dark,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: C.border,
    elevation: 4,
    shadowColor: C.dark,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    zIndex: 10,
  },

  logoContainer: {
    width: 43,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
  },

  logoWrap: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#FFFFFF',
    borderWidth: 1.5,
    borderColor: C.heading,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
  },

  logo: {
    width: '100%',
    height: '100%',
  },

  backButton: {
    width: 43,
    height: 43,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dateBlock: {
    flex: 1,
    minWidth: 0,
    justifyContent: 'center',
    paddingLeft: 2,
  },

  dayText: {
    color: C.heading,
    fontSize: 16,
    lineHeight: 22,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  dateText: {
    color: C.cream,
    fontSize: 11,
    lineHeight: 17,
    fontWeight: '500',
    marginTop: 1,
    letterSpacing: 0.1,
  },

  notificationButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: 'rgba(255,255,255,0.06)',
    position: 'relative',
  },

  badge: {
    position: 'absolute',
    top: -4,
    right: -4,
    minWidth: 19,
    height: 19,
    paddingHorizontal: 4,
    borderRadius: 10,
    backgroundColor: C.notification,
    borderWidth: 1.5,
    borderColor: C.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },

  badgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '800',
  },

  iconButton: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 22,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: 'rgba(255,255,255,0.06)',
  },
});
