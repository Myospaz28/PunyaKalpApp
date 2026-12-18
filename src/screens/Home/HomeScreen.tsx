/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable no-dupe-keys */
// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   Image,
//   Pressable,
//   StyleSheet,
//   ActivityIndicator,
//   RefreshControl,
//   StatusBar,
// } from 'react-native';

// import { useNavigation } from '@react-navigation/native';
// import {
//   Bell,
//   Search,
//   Flame,
//   Heart,
//   Eye,
//   Flower2,
//   CalendarDays,
//   ChevronRight,
//   RefreshCw,
// } from 'lucide-react-native';

// import { useAuth } from '../../context/AuthContext';
// import { Language } from '../../types/auth.types';
// import { getHomePoojas, HomePooja } from '../../services/home.service';

// type Props = {
//   language: Language;
// };

// const COLORS = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   background: '#FFF9F5',
//   card: '#FFFBF7',
//   text: '#3D0C02',
//   muted: '#80675B',
//   border: '#EADBCF',
//   white: '#FFFFFF',
// };

// const translations = {
//   en: {
//     greeting: 'Namaste',
//     subtitle: 'Find peace through divine worship',
//     search: 'Search pooja, temple...',
//     heroTag: 'DIVINE BLESSINGS',
//     heroTitle: 'Experience the Divine Grace of Maa Varahi',
//     heroDescription: 'Book sacred poojas and receive divine blessings from the comfort of your home.',
//     explore: 'Explore Poojas',
//     upcoming: 'Upcoming Poojas',
//     seeAll: 'View All',
//     noPoojas: 'No upcoming poojas available.',
//     loading: 'Loading poojas...',
//     retry: 'Try Again',
//     details: 'View Details',
//     about: 'About Varahi Devi',
//     aboutDescription: 'Discover the divine significance of Maa Varahi Devi and experience the spiritual traditions of the temple.',
//     temple: 'Varahi Devi Temple',
//     morningAarti: 'Morning Aarti',
//     eveningAarti: 'Evening Aarti',
//     templeHours: 'Temple Hours',
//     liveDarshan: 'Live Darshan',
//     featured: 'Featured Offerings',
//     onlineDaan: 'Online Daan',
//     daanDescription: 'Offer your devotion and contribute to sacred temple activities.',
//     donate: 'Donate Now',
//     liveTitle: 'Live Darshan',
//     liveDescription: 'Connect with the divine through temple darshan.',
//     watch: 'Watch Now',
//     duration: 'Duration',
//     price: 'Price',
//     day: 'Daily',
//   },
//   mr: {
//     greeting: 'नमस्कार',
//     subtitle: 'भक्तीतून मनःशांती मिळवा',
//     search: 'पूजा, मंदिर शोधा...',
//     heroTag: 'दैवी आशीर्वाद',
//     heroTitle: 'माता वाराही देवीच्या दिव्य कृपेचा अनुभव घ्या',
//     heroDescription: 'घरबसल्या पवित्र पूजा बुक करा आणि देवीचा आशीर्वाद मिळवा.',
//     explore: 'पूजा पहा',
//     upcoming: 'आगामी पूजा',
//     seeAll: 'सर्व पहा',
//     noPoojas: 'सध्या आगामी पूजा उपलब्ध नाहीत.',
//     loading: 'पूजा लोड होत आहेत...',
//     retry: 'पुन्हा प्रयत्न करा',
//     details: 'तपशील पहा',
//     about: 'माता वाराही देवीबद्दल',
//     aboutDescription: 'माता वाराही देवीचे धार्मिक महत्त्व आणि मंदिराच्या परंपरा जाणून घ्या.',
//     temple: 'वाराही देवी मंदिर',
//     morningAarti: 'सकाळची आरती',
//     eveningAarti: 'संध्याकाळची आरती',
//     templeHours: 'मंदिराची वेळ',
//     liveDarshan: 'लाईव्ह दर्शन',
//     featured: 'विशेष सेवा',
//     onlineDaan: 'ऑनलाइन दान',
//     daanDescription: 'मंदिराच्या पवित्र कार्यात आपले योगदान द्या.',
//     donate: 'दान करा',
//     liveTitle: 'लाईव्ह दर्शन',
//     liveDescription: 'मंदिराचे थेट दर्शन घ्या.',
//     watch: 'पहा',
//     duration: 'कालावधी',
//     price: 'किंमत',
//     day: 'दररोज',
//   },
//   hi: {
//     greeting: 'नमस्ते',
//     subtitle: 'भक्ति के माध्यम से शांति पाएं',
//     search: 'पूजा, मंदिर खोजें...',
//     heroTag: 'दिव्य आशीर्वाद',
//     heroTitle: 'माता वाराही देवी की दिव्य कृपा का अनुभव करें',
//     heroDescription: 'घर बैठे पवित्र पूजा बुक करें और देवी का आशीर्वाद प्राप्त करें।',
//     explore: 'पूजा देखें',
//     upcoming: 'आगामी पूजाएं',
//     seeAll: 'सभी देखें',
//     noPoojas: 'अभी कोई आगामी पूजा उपलब्ध नहीं है।',
//     loading: 'पूजाएं लोड हो रही हैं...',
//     retry: 'फिर कोशिश करें',
//     details: 'विवरण देखें',
//     about: 'माता वाराही देवी के बारे में',
//     aboutDescription: 'माता वाराही देवी का धार्मिक महत्व और मंदिर की परंपराओं को जानें।',
//     temple: 'वाराही देवी मंदिर',
//     morningAarti: 'सुबह की आरती',
//     eveningAarti: 'शाम की आरती',
//     templeHours: 'मंदिर का समय',
//     liveDarshan: 'लाइव दर्शन',
//     featured: 'विशेष सेवाएं',
//     onlineDaan: 'ऑनलाइन दान',
//     daanDescription: 'मंदिर के पवित्र कार्यों में अपना योगदान दें।',
//     donate: 'दान करें',
//     liveTitle: 'लाइव दर्शन',
//     liveDescription: 'मंदिर के लाइव दर्शन करें।',
//     watch: 'अभी देखें',
//     duration: 'अवधि',
//     price: 'कीमत',
//     day: 'प्रतिदिन',
//   },
// };

// export default function HomeScreen({ language }: Props) {
//   const navigation = useNavigation<any>();
//   const { user } = useAuth();

//   const t = translations[language];

//   const [poojas, setPoojas] = useState<HomePooja[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');

//   const loadPoojas = useCallback(async () => {
//     try {
//       setError('');
//       const data = await getHomePoojas();
//       setPoojas(data);
//     } catch (err: any) {
//       console.log('Home pooja API error:', err);
//       setError(
//         err?.response?.data?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const onRefresh = () => {
//     setRefreshing(true);
//     loadPoojas();
//   };

//   const openPoojaTab = () => {
//     navigation.navigate('Pooja');
//   };

//   const formatPrice = (price: string) => {
//     const amount = Number(price);
//     return Number.isNaN(amount)
//       ? `₹${price}`
//       : `₹${amount.toLocaleString('en-IN')}`;
//   };

//   return (
//     <View style={styles.container}>
//       <StatusBar
//         barStyle="dark-content"
//       />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             colors={[COLORS.orange]}
//             tintColor={COLORS.orange}
//           />
//         }
//       >
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={styles.headerLeft}>
//             <Text style={styles.brandSmall}>ॐ PUNYAKAL</Text>
//             <Text style={styles.greeting}>
//               {t.greeting}, {user?.name?.split(' ')[0] || 'Devotee'} 🙏
//             </Text>
//             <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
//           </View>

//           <Pressable style={styles.notificationButton}>
//             <Bell size={22} color={COLORS.primary} />
//           </Pressable>
//         </View>

//         {/* Search */}
//         <Pressable
//           style={styles.searchBox}
//           onPress={openPoojaTab}
//         >
//           <Search size={20} color={COLORS.muted} />
//           <Text style={styles.searchPlaceholder}>{t.search}</Text>
//         </Pressable>

//         {/* Hero */}
//         <View style={styles.hero}>
//           <View style={styles.heroDecor}>
//             <Text style={styles.omSymbol}>ॐ</Text>
//           </View>

//           <Text style={styles.heroTag}>{t.heroTag}</Text>
//           <Text style={styles.heroTitle}>{t.heroTitle}</Text>
//           <Text style={styles.heroDescription}>
//             {t.heroDescription}
//           </Text>

//           <View style={styles.heroBenefits}>
//             <View style={styles.benefitItem}>
//               <Flower2 size={17} color="#FFD98B" />
//               <Text style={styles.benefitText}>Sacred Poojas</Text>
//             </View>
//             <View style={styles.benefitItem}>
//               <Heart size={17} color="#FFD98B" />
//               <Text style={styles.benefitText}>Divine Blessings</Text>
//             </View>
//           </View>

//           <Pressable
//             style={styles.heroButton}
//             onPress={openPoojaTab}
//           >
//             <Text style={styles.heroButtonText}>{t.explore}</Text>
//             <ChevronRight size={18} color={COLORS.primary} />
//           </Pressable>
//         </View>

//         {/* Upcoming Poojas */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <View>
//               <Text style={styles.sectionEyebrow}>DIVINE SERVICES</Text>
//               <Text style={styles.sectionTitle}>{t.upcoming}</Text>
//             </View>

//             <Pressable
//               style={styles.seeAllButton}
//               onPress={openPoojaTab}
//             >
//               <Text style={styles.seeAllText}>{t.seeAll}</Text>
//               <ChevronRight size={16} color={COLORS.orange} />
//             </Pressable>
//           </View>

//           {loading ? (
//             <View style={styles.stateContainer}>
//               <ActivityIndicator
//                 size="large"
//                 color={COLORS.orange}
//               />
//               <Text style={styles.stateText}>{t.loading}</Text>
//             </View>
//           ) : error ? (
//             <View style={styles.stateContainer}>
//               <Text style={styles.errorText}>{error}</Text>
//               <Pressable
//                 style={styles.retryButton}
//                 onPress={loadPoojas}
//               >
//                 <RefreshCw size={15} color={COLORS.white} />
//                 <Text style={styles.retryText}>{t.retry}</Text>
//               </Pressable>
//             </View>
//           ) : poojas.length === 0 ? (
//             <View style={styles.stateContainer}>
//               <Flower2 size={35} color={COLORS.gold} />
//               <Text style={styles.stateText}>{t.noPoojas}</Text>
//             </View>
//           ) : (
//             <ScrollView
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               contentContainerStyle={styles.poojaList}
//             >
//               {poojas.map(item => (
//                 <Pressable
//                   key={String(item.id)}
//                   style={styles.poojaCard}
//                   onPress={openPoojaTab}
//                 >
//                   {item.image ? (
//                     <Image
//                       source={{ uri: item.image }}
//                       style={styles.poojaImage}
//                       resizeMode="cover"
//                     />
//                   ) : (
//                     <View style={styles.imagePlaceholder}>
//                       <Flower2 size={38} color={COLORS.gold} />
//                     </View>
//                   )}

//                   <View style={styles.poojaContent}>
//                     <Text style={styles.poojaName} numberOfLines={2}>
//                       {item.name}
//                     </Text>

//                     <View style={styles.dateRow}>
//                       <CalendarDays
//                         size={14}
//                         color={COLORS.orange}
//                       />
//                       <Text style={styles.poojaDate}>
//                         {item.date}
//                       </Text>
//                     </View>

//                     <View style={styles.poojaFooter}>
//                       <Text style={styles.poojaPrice}>
//                         {formatPrice(item.price)}
//                       </Text>
//                       <Text style={styles.detailsText}>
//                         {t.details} →
//                       </Text>
//                     </View>
//                   </View>
//                 </Pressable>
//               ))}
//             </ScrollView>
//           )}
//         </View>

//         {/* About Varahi Devi */}
//         <View style={styles.aboutCard}>
//           <View style={styles.aboutIcon}>
//             <Flame size={28} color={COLORS.gold} />
//           </View>

//           <Text style={styles.aboutEyebrow}>DIVINE MOTHER</Text>
//           <Text style={styles.aboutTitle}>{t.about}</Text>
//           <Text style={styles.aboutDescription}>
//             {t.aboutDescription}
//           </Text>

//           <View style={styles.templeInfo}>
//             <View style={styles.infoItem}>
//               <Flame size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.morningAarti}</Text>
//               <Text style={styles.infoValue}>6:00 AM</Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Bell size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.eveningAarti}</Text>
//               <Text style={styles.infoValue}>7:00 PM</Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Flower2 size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.templeHours}</Text>
//               <Text style={styles.infoValue}>6 AM – 9 PM</Text>
//             </View>
//           </View>

//           <Text style={styles.templeName}>{t.temple}</Text>
//         </View>

//         {/* Featured Offerings */}
//         <View style={styles.section}>
//           <Text style={styles.sectionEyebrow}>EXPLORE MORE</Text>
//           <Text style={styles.sectionTitle}>{t.featured}</Text>

//           <View style={styles.featureCard}>
//             <View style={styles.featureIcon}>
//               <Heart size={27} color="#FFD98B" />
//             </View>
//             <Text style={styles.featureTitle}>{t.onlineDaan}</Text>
//             <Text style={styles.featureDescription}>
//               {t.daanDescription}
//             </Text>
//             <Pressable
//               style={styles.featureButton}
//               onPress={() =>
//                 navigation.navigate('Profile')
//               }
//             >
//               <Text style={styles.featureButtonText}>
//                 {t.donate} →
//               </Text>
//             </Pressable>
//           </View>

//           <View style={[styles.featureCard, styles.liveCard]}>
//             <View style={styles.featureIcon}>
//               <Eye size={27} color="#FFD98B" />
//             </View>
//             <Text style={styles.featureTitle}>{t.liveTitle}</Text>
//             <Text style={styles.featureDescription}>
//               {t.liveDescription}
//             </Text>
//             <View style={styles.liveStatus}>
//               <View style={styles.liveDot} />
//               <Text style={styles.liveStatusText}>{t.day}</Text>
//             </View>
//             <Pressable
//               style={styles.featureButton}
//               onPress={() =>
//                 navigation.navigate('Pooja')
//               }
//             >
//               <Text style={styles.featureButtonText}>
//                 {t.watch} →
//               </Text>
//             </Pressable>
//           </View>
//         </View>

//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>
//           <Text style={styles.footerText}>
//             May Maa Varahi bless you and your family.
//           </Text>
//           <Text style={styles.footerBrand}>PUNYAKAL</Text>
//         </View>
//       </ScrollView>
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//   },
//   header: {
//     paddingHorizontal: 20,
//     paddingTop: 15,
//     paddingBottom: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   headerLeft: {
//     flex: 1,
//   },
//   brandSmall: {
//     color: COLORS.orange,
//     fontSize: 11,
//     fontWeight: '800',
//     letterSpacing: 2,
//     marginBottom: 7,
//   },
//   greeting: {
//     fontSize: 21,
//     fontWeight: '800',
//     color: COLORS.text,
//   },
//   headerSubtitle: {
//     fontSize: 12,
//     color: COLORS.muted,
//     marginTop: 4,
//   },
//   notificationButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 15,
//     backgroundColor: COLORS.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   searchBox: {
//     marginHorizontal: 20,
//     marginBottom: 18,
//     backgroundColor: COLORS.white,
//     borderRadius: 13,
//     paddingHorizontal: 15,
//     height: 49,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   searchPlaceholder: {
//     color: '#999',
//     fontSize: 13,
//   },
//   hero: {
//     marginHorizontal: 16,
//     backgroundColor: COLORS.primary,
//     borderRadius: 22,
//     padding: 22,
//     overflow: 'hidden',
//   },
//   heroDecor: {
//     position: 'absolute',
//     right: -10,
//     top: 0,
//     opacity: 0.13,
//   },
//   omSymbol: {
//     fontSize: 145,
//     color: '#FFFFFF',
//   },
//   heroTag: {
//     color: '#FFD98B',
//     fontSize: 10,
//     fontWeight: '800',
//     letterSpacing: 2,
//   },
//   heroTitle: {
//     color: COLORS.white,
//     fontSize: 25,
//     fontWeight: '800',
//     lineHeight: 34,
//     marginTop: 14,
//     maxWidth: 290,
//   },
//   heroDescription: {
//     color: '#F8DCD0',
//     fontSize: 13,
//     lineHeight: 21,
//     marginTop: 12,
//     maxWidth: 290,
//   },
//   heroBenefits: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 16,
//     marginTop: 20,
//   },
//   benefitItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   benefitText: {
//     color: COLORS.white,
//     fontSize: 11,
//     fontWeight: '600',
//   },
//   heroButton: {
//     marginTop: 23,
//     backgroundColor: '#FFD98B',
//     borderRadius: 10,
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     alignSelf: 'flex-start',
//     gap: 8,
//   },
//   heroButtonText: {
//     color: COLORS.primary,
//     fontWeight: '800',
//     fontSize: 13,
//   },
//   section: {
//     marginTop: 29,
//   },
//   sectionHeader: {
//     paddingHorizontal: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },
//   sectionEyebrow: {
//     fontSize: 9,
//     letterSpacing: 2,
//     color: COLORS.orange,
//     fontWeight: '800',
//     marginBottom: 5,
//   },
//   sectionTitle: {
//     color: COLORS.text,
//     fontSize: 21,
//     fontWeight: '800',
//   },
//   seeAllButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   seeAllText: {
//     color: COLORS.orange,
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   stateContainer: {
//     minHeight: 140,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 25,
//     gap: 12,
//   },
//   stateText: {
//     color: COLORS.muted,
//     fontSize: 13,
//     textAlign: 'center',
//   },
//   errorText: {
//     color: '#C62828',
//     textAlign: 'center',
//     fontSize: 12,
//   },
//   retryButton: {
//     backgroundColor: COLORS.primary,
//     borderRadius: 9,
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//   },
//   retryText: {
//     color: COLORS.white,
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   poojaList: {
//     paddingHorizontal: 20,
//     paddingBottom: 5,
//     gap: 14,
//   },
//   poojaCard: {
//     width: 245,
//     backgroundColor: COLORS.card,
//     borderRadius: 16,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   poojaImage: {
//     width: '100%',
//     height: 145,
//     backgroundColor: '#F5E0CC',
//   },
//   imagePlaceholder: {
//     width: '100%',
//     height: 145,
//     backgroundColor: '#F5E0CC',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   poojaContent: {
//     padding: 13,
//   },
//   poojaName: {
//     fontSize: 15,
//     color: COLORS.text,
//     fontWeight: '800',
//     minHeight: 40,
//   },
//   dateRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginTop: 10,
//   },
//   poojaDate: {
//     fontSize: 11,
//     color: COLORS.muted,
//   },
//   poojaFooter: {
//     borderTopWidth: 1,
//     borderTopColor: COLORS.border,
//     marginTop: 12,
//     paddingTop: 11,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   poojaPrice: {
//     fontSize: 15,
//     color: COLORS.primary,
//     fontWeight: '800',
//   },
//   detailsText: {
//     color: COLORS.orange,
//     fontSize: 11,
//     fontWeight: '700',
//   },
//   aboutCard: {
//     marginHorizontal: 16,
//     marginTop: 30,
//     backgroundColor: '#FDEBDD',
//     borderRadius: 20,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: '#F0D3BD',
//   },
//   aboutIcon: {
//     width: 52,
//     height: 52,
//     borderRadius: 17,
//     backgroundColor: COLORS.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 15,
//   },
//   aboutEyebrow: {
//     color: COLORS.orange,
//     fontSize: 10,
//     fontWeight: '800',
//     letterSpacing: 2,
//   },
//   aboutTitle: {
//     color: COLORS.text,
//     fontSize: 21,
//     fontWeight: '800',
//     marginTop: 7,
//   },
//   aboutDescription: {
//     color: COLORS.muted,
//     fontSize: 13,
//     lineHeight: 21,
//     marginTop: 10,
//   },
//   templeInfo: {
//     marginTop: 18,
//     gap: 10,
//   },
//   infoItem: {
//     backgroundColor: COLORS.white,
//     borderRadius: 11,
//     padding: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//   },
//   infoLabel: {
//     flex: 1,
//     fontSize: 12,
//     color: COLORS.muted,
//   },
//   infoValue: {
//     color: COLORS.text,
//     fontSize: 12,
//     fontWeight: '800',
//   },
//   templeName: {
//     color: COLORS.primary,
//     fontSize: 13,
//     fontWeight: '800',
//     marginTop: 15,
//   },
//   featureCard: {
//     marginHorizontal: 16,
//     marginTop: 15,
//     backgroundColor: COLORS.orange,
//     borderRadius: 18,
//     padding: 20,
//   },
//   liveCard: {
//     backgroundColor: COLORS.primary,
//     marginBottom: 5,
//   },
//   featureIcon: {
//     width: 50,
//     height: 50,
//     borderRadius: 15,
//     backgroundColor: 'rgba(255,255,255,0.14)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 14,
//   },
//   featureTitle: {
//     color: COLORS.white,
//     fontSize: 20,
//     fontWeight: '800',
//   },
//   featureDescription: {
//     color: '#FFFFFF',
//     opacity: 0.85,
//     fontSize: 12,
//     lineHeight: 20,
//     marginTop: 7,
//   },
//   featureButton: {
//     backgroundColor: COLORS.white,
//     borderRadius: 9,
//     paddingHorizontal: 15,
//     paddingVertical: 11,
//     alignSelf: 'flex-start',
//     marginTop: 16,
//   },
//   featureButtonText: {
//     color: COLORS.primary,
//     fontSize: 12,
//     fontWeight: '800',
//   },
//   liveStatus: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     marginTop: 13,
//   },
//   liveDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#43D17A',
//   },
//   liveStatusText: {
//     color: COLORS.white,
//     fontSize: 11,
//   },
//   footer: {
//     alignItems: 'center',
//     paddingVertical: 30,
//     paddingHorizontal: 20,
//   },
//   footerOm: {
//     color: COLORS.gold,
//     fontSize: 35,
//   },
//   footerText: {
//     color: COLORS.muted,
//     fontSize: 11,
//     marginTop: 5,
//     textAlign: 'center',
//   },
//   footerBrand: {
//     color: COLORS.primary,
//     fontSize: 11,
//     fontWeight: '900',
//     letterSpacing: 4,
//     marginTop: 12,
//   },
// });

// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   Image,
//   Pressable,
//   StyleSheet,
//   ActivityIndicator,
//   RefreshControl,
//   StatusBar,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// import { useNavigation } from '@react-navigation/native';
// import {
//   Bell,
//   Search,
//   Flame,
//   Heart,
//   Eye,
//   Flower2,
//   CalendarDays,
//   ChevronRight,
//   RefreshCw,
// } from 'lucide-react-native';

// import { useAuth } from '../../context/AuthContext';
// import { Language } from '../../types/auth.types';
// import { getHomePoojas, HomePooja } from '../../services/home.service';

// type Props = {
//   language: Language;
// };

// const COLORS = {
//   primary: '#8B1A1A',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   background: '#FFF9F5',
//   card: '#FFFBF7',
//   text: '#3D0C02',
//   muted: '#80675B',
//   border: '#EADBCF',
//   white: '#FFFFFF',
// };

// const translations = {
//   en: {
//     greeting: 'Namaste',
//     subtitle: 'Find peace through divine worship',
//     search: 'Search pooja, temple...',
//     heroTag: 'DIVINE BLESSINGS',
//     heroTitle: 'Experience the Divine Grace of Maa Varahi',
//     heroDescription:
//       'Book sacred poojas and receive divine blessings from the comfort of your home.',
//     explore: 'Explore Poojas',
//     upcoming: 'Upcoming Poojas',
//     seeAll: 'View All',
//     noPoojas: 'No upcoming poojas available.',
//     loading: 'Loading poojas...',
//     retry: 'Try Again',
//     details: 'View Details',
//     about: 'About Varahi Devi',
//     aboutDescription:
//       'Discover the divine significance of Maa Varahi Devi and experience the spiritual traditions of the temple.',
//     temple: 'Varahi Devi Temple',
//     morningAarti: 'Morning Aarti',
//     eveningAarti: 'Evening Aarti',
//     templeHours: 'Temple Hours',
//     liveDarshan: 'Live Darshan',
//     featured: 'Featured Offerings',
//     onlineDaan: 'Online Daan',
//     daanDescription:
//       'Offer your devotion and contribute to sacred temple activities.',
//     donate: 'Donate Now',
//     liveTitle: 'Live Darshan',
//     liveDescription: 'Connect with the divine through temple darshan.',
//     watch: 'Watch Now',
//     duration: 'Duration',
//     price: 'Price',
//     day: 'Daily',
//   },
//   mr: {
//     greeting: 'नमस्कार',
//     subtitle: 'भक्तीतून मनःशांती मिळवा',
//     search: 'पूजा, मंदिर शोधा...',
//     heroTag: 'दैवी आशीर्वाद',
//     heroTitle: 'माता वाराही देवीच्या दिव्य कृपेचा अनुभव घ्या',
//     heroDescription: 'घरबसल्या पवित्र पूजा बुक करा आणि देवीचा आशीर्वाद मिळवा.',
//     explore: 'पूजा पहा',
//     upcoming: 'आगामी पूजा',
//     seeAll: 'सर्व पहा',
//     noPoojas: 'सध्या आगामी पूजा उपलब्ध नाहीत.',
//     loading: 'पूजा लोड होत आहेत...',
//     retry: 'पुन्हा प्रयत्न करा',
//     details: 'तपशील पहा',
//     about: 'माता वाराही देवीबद्दल',
//     aboutDescription:
//       'माता वाराही देवीचे धार्मिक महत्त्व आणि मंदिराच्या परंपरा जाणून घ्या.',
//     temple: 'वाराही देवी मंदिर',
//     morningAarti: 'सकाळची आरती',
//     eveningAarti: 'संध्याकाळची आरती',
//     templeHours: 'मंदिराची वेळ',
//     liveDarshan: 'लाईव्ह दर्शन',
//     featured: 'विशेष सेवा',
//     onlineDaan: 'ऑनलाइन दान',
//     daanDescription: 'मंदिराच्या पवित्र कार्यात आपले योगदान द्या.',
//     donate: 'दान करा',
//     liveTitle: 'लाईव्ह दर्शन',
//     liveDescription: 'मंदिराचे थेट दर्शन घ्या.',
//     watch: 'पहा',
//     duration: 'कालावधी',
//     price: 'किंमत',
//     day: 'दररोज',
//   },
//   hi: {
//     greeting: 'नमस्ते',
//     subtitle: 'भक्ति के माध्यम से शांति पाएं',
//     search: 'पूजा, मंदिर खोजें...',
//     heroTag: 'दिव्य आशीर्वाद',
//     heroTitle: 'माता वाराही देवी की दिव्य कृपा का अनुभव करें',
//     heroDescription:
//       'घर बैठे पवित्र पूजा बुक करें और देवी का आशीर्वाद प्राप्त करें।',
//     explore: 'पूजा देखें',
//     upcoming: 'आगामी पूजाएं',
//     seeAll: 'सभी देखें',
//     noPoojas: 'अभी कोई आगामी पूजा उपलब्ध नहीं है।',
//     loading: 'पूजाएं लोड हो रही हैं...',
//     retry: 'फिर कोशिश करें',
//     details: 'विवरण देखें',
//     about: 'माता वाराही देवी के बारे में',
//     aboutDescription:
//       'माता वाराही देवी का धार्मिक महत्व और मंदिर की परंपराओं को जानें।',
//     temple: 'वाराही देवी मंदिर',
//     morningAarti: 'सुबह की आरती',
//     eveningAarti: 'शाम की आरती',
//     templeHours: 'मंदिर का समय',
//     liveDarshan: 'लाइव दर्शन',
//     featured: 'विशेष सेवाएं',
//     onlineDaan: 'ऑनलाइन दान',
//     daanDescription: 'मंदिर के पवित्र कार्यों में अपना योगदान दें।',
//     donate: 'दान करें',
//     liveTitle: 'लाइव दर्शन',
//     liveDescription: 'मंदिर के लाइव दर्शन करें।',
//     watch: 'अभी देखें',
//     duration: 'अवधि',
//     price: 'कीमत',
//     day: 'प्रतिदिन',
//   },
// };

// export default function HomeScreen({ language }: Props) {
//   const navigation = useNavigation<any>();
//   const { user } = useAuth();

//   const t = translations[language];

//   const [poojas, setPoojas] = useState<HomePooja[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');

//   const loadPoojas = useCallback(async () => {
//     try {
//       setError('');
//       const data = await getHomePoojas();
//       setPoojas(data);
//     } catch (err: any) {
//       console.log('Home pooja API error:', err);
//       setError(
//         err?.response?.data?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const onRefresh = () => {
//     setRefreshing(true);
//     loadPoojas();
//   };

//   const openPoojaTab = () => {
//     navigation.navigate('Pooja');
//   };

//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   const formatPrice = (price: string) => {
//     const amount = Number(price);
//     return Number.isNaN(amount)
//       ? `₹${price}`
//       : `₹${amount.toLocaleString('en-IN')}`;
//   };

//   return (
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <StatusBar barStyle="dark-content" />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             colors={[COLORS.orange]}
//             tintColor={COLORS.orange}
//           />
//         }
//       >
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={styles.headerLeft}>
//             <Text style={styles.brandSmall}>ॐ PUNYAKALP</Text>
//             <Text style={styles.greeting}>
//               {t.greeting}, {user?.name?.split(' ')[0] || 'Devotee'} 🙏
//             </Text>
//             <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
//           </View>

//           <Pressable style={styles.notificationButton}>
//             <Bell size={22} color={COLORS.primary} />
//           </Pressable>
//         </View>

//         {/* Search */}
//         <Pressable style={styles.searchBox} onPress={openPoojaTab}>
//           <Search size={20} color={COLORS.muted} />
//           <Text style={styles.searchPlaceholder}>{t.search}</Text>
//         </Pressable>

//         {/* Hero */}
//         <View style={styles.hero}>
//           <View style={styles.heroDecor}>
//             <Text style={styles.omSymbol}>ॐ</Text>
//           </View>

//           <Text style={styles.heroTag}>{t.heroTag}</Text>
//           <Text style={styles.heroTitle}>{t.heroTitle}</Text>
//           <Text style={styles.heroDescription}>{t.heroDescription}</Text>

//           <View style={styles.heroBenefits}>
//             <View style={styles.benefitItem}>
//               <Flower2 size={17} color="#FFD98B" />
//               <Text style={styles.benefitText}>Sacred Poojas</Text>
//             </View>
//             <View style={styles.benefitItem}>
//               <Heart size={17} color="#FFD98B" />
//               <Text style={styles.benefitText}>Divine Blessings</Text>
//             </View>
//           </View>

//           <Pressable style={styles.heroButton} onPress={openPoojaTab}>
//             <Text style={styles.heroButtonText}>{t.explore}</Text>
//             <ChevronRight size={18} color={COLORS.primary} />
//           </Pressable>
//         </View>

//         {/* Upcoming Poojas */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <View>
//               <Text style={styles.sectionEyebrow}>DIVINE SERVICES</Text>
//               <Text style={styles.sectionTitle}>{t.upcoming}</Text>
//             </View>

//             <Pressable style={styles.seeAllButton} onPress={openPoojaTab}>
//               <Text style={styles.seeAllText}>{t.seeAll}</Text>
//               <ChevronRight size={16} color={COLORS.orange} />
//             </Pressable>
//           </View>

//           {loading ? (
//             <View style={styles.stateContainer}>
//               <ActivityIndicator size="large" color={COLORS.orange} />
//               <Text style={styles.stateText}>{t.loading}</Text>
//             </View>
//           ) : error ? (
//             <View style={styles.stateContainer}>
//               <Text style={styles.errorText}>{error}</Text>
//               <Pressable style={styles.retryButton} onPress={loadPoojas}>
//                 <RefreshCw size={15} color={COLORS.white} />
//                 <Text style={styles.retryText}>{t.retry}</Text>
//               </Pressable>
//             </View>
//           ) : poojas.length === 0 ? (
//             <View style={styles.stateContainer}>
//               <Flower2 size={35} color={COLORS.gold} />
//               <Text style={styles.stateText}>{t.noPoojas}</Text>
//             </View>
//           ) : (
//             <ScrollView
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               contentContainerStyle={styles.poojaList}
//             >
//               {poojas.map(item => (
//                 <Pressable
//                   key={String(item.id)}
//                   style={styles.poojaCard}
//                   onPress={openPoojaTab}
//                 >
//                   {item.image ? (
//                     <Image
//                       source={{ uri: item.image }}
//                       style={styles.poojaImage}
//                       resizeMode="cover"
//                     />
//                   ) : (
//                     <View style={styles.imagePlaceholder}>
//                       <Flower2 size={38} color={COLORS.gold} />
//                     </View>
//                   )}

//                   <View style={styles.poojaContent}>
//                     <Text style={styles.poojaName} numberOfLines={2}>
//                       {item.name}
//                     </Text>

//                     <View style={styles.dateRow}>
//                       <CalendarDays size={14} color={COLORS.orange} />
//                       <Text style={styles.poojaDate}>{item.date}</Text>
//                     </View>

//                     <View style={styles.poojaFooter}>
//                       <Text style={styles.detailsText}>{t.details} →</Text>
//                     </View>
//                   </View>
//                 </Pressable>
//               ))}
//             </ScrollView>
//           )}
//         </View>

//         {/* About Varahi Devi */}
//         <View style={styles.aboutCard}>
//           <View style={styles.aboutIcon}>
//             <Flame size={28} color={COLORS.gold} />
//           </View>

//           <Text style={styles.aboutEyebrow}>DIVINE MOTHER</Text>
//           <Text style={styles.aboutTitle}>{t.about}</Text>
//           <Text style={styles.aboutDescription}>{t.aboutDescription}</Text>

//           <View style={styles.templeInfo}>
//             <View style={styles.infoItem}>
//               <Flame size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.morningAarti}</Text>
//               <Text style={styles.infoValue}>6:00 AM</Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Bell size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.eveningAarti}</Text>
//               <Text style={styles.infoValue}>7:00 PM</Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Flower2 size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.templeHours}</Text>
//               <Text style={styles.infoValue}>6 AM – 9 PM</Text>
//             </View>
//           </View>

//           <Text style={styles.templeName}>{t.temple}</Text>
//         </View>

//         {/* Featured Offerings */}
//         <View style={styles.section}>
//           <Text style={styles.sectionEyebrow}>EXPLORE MORE</Text>
//           <Text style={styles.sectionTitle}>{t.featured}</Text>

//           <View style={styles.featureCard}>
//             <View style={styles.featureIcon}>
//               <Heart size={27} color="#FFD98B" />
//             </View>
//             <Text style={styles.featureTitle}>{t.onlineDaan}</Text>
//             <Text style={styles.featureDescription}>{t.daanDescription}</Text>
//             <Pressable
//               style={styles.featureButton}
//               onPress={() => navigation.navigate('Profile')}
//             >
//               <Text style={styles.featureButtonText}>{t.donate} →</Text>
//             </Pressable>
//           </View>

//           <View style={[styles.featureCard, styles.liveCard]}>
//             <View style={styles.featureIcon}>
//               <Eye size={27} color="#FFD98B" />
//             </View>
//             <Text style={styles.featureTitle}>{t.liveTitle}</Text>
//             <Text style={styles.featureDescription}>{t.liveDescription}</Text>
//             <View style={styles.liveStatus}>
//               <View style={styles.liveDot} />
//               <Text style={styles.liveStatusText}>{t.day}</Text>
//             </View>
//             <Pressable
//               style={styles.featureButton}
//               onPress={() => navigation.navigate('Pooja')}
//             >
//               <Text style={styles.featureButtonText}>{t.watch} →</Text>
//             </Pressable>
//           </View>
//         </View>

//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>
//           <Text style={styles.footerText}>
//             May Maa Varahi bless you and your family.
//           </Text>
//           <Text style={styles.footerBrand}>PUNYAKALP</Text>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     flex: 1,
//     backgroundColor: COLORS.background,
//   },
//   header: {
//     paddingHorizontal: 20,
//     paddingTop: 15,
//     paddingBottom: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//   },
//   headerLeft: {
//     flex: 1,
//   },
//   brandSmall: {
//     color: COLORS.orange,
//     fontSize: 11,
//     fontWeight: '800',
//     letterSpacing: 2,
//     marginBottom: 7,
//   },
//   greeting: {
//     fontSize: 21,
//     fontWeight: '800',
//     color: COLORS.text,
//   },
//   headerSubtitle: {
//     fontSize: 12,
//     color: COLORS.muted,
//     marginTop: 4,
//   },
//   notificationButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 15,
//     backgroundColor: COLORS.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   searchBox: {
//     marginHorizontal: 20,
//     marginBottom: 18,
//     backgroundColor: COLORS.white,
//     borderRadius: 13,
//     paddingHorizontal: 15,
//     height: 49,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   searchPlaceholder: {
//     color: '#999',
//     fontSize: 13,
//   },
//   hero: {
//     marginHorizontal: 16,
//     backgroundColor: COLORS.primary,
//     borderRadius: 22,
//     padding: 22,
//     overflow: 'hidden',
//   },
//   heroDecor: {
//     position: 'absolute',
//     right: -10,
//     top: 0,
//     opacity: 0.13,
//   },
//   omSymbol: {
//     fontSize: 145,
//     color: '#FFFFFF',
//   },
//   heroTag: {
//     color: '#FFD98B',
//     fontSize: 10,
//     fontWeight: '800',
//     letterSpacing: 2,
//   },
//   heroTitle: {
//     color: COLORS.white,
//     fontSize: 25,
//     fontWeight: '800',
//     lineHeight: 34,
//     marginTop: 14,
//     maxWidth: 290,
//   },
//   heroDescription: {
//     color: '#F8DCD0',
//     fontSize: 13,
//     lineHeight: 21,
//     marginTop: 12,
//     maxWidth: 290,
//   },
//   heroBenefits: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 16,
//     marginTop: 20,
//   },
//   benefitItem: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },
//   benefitText: {
//     color: COLORS.white,
//     fontSize: 11,
//     fontWeight: '600',
//   },
//   heroButton: {
//     marginTop: 23,
//     backgroundColor: '#FFD98B',
//     borderRadius: 10,
//     paddingHorizontal: 16,
//     paddingVertical: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     alignSelf: 'flex-start',
//     gap: 8,
//   },
//   heroButtonText: {
//     color: COLORS.primary,
//     fontWeight: '800',
//     fontSize: 13,
//   },
//   section: {
//     marginTop: 29,
//   },
//   sectionHeader: {
//     paddingHorizontal: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 16,
//   },
//   sectionEyebrow: {
//     fontSize: 9,
//     letterSpacing: 2,
//     color: COLORS.orange,
//     fontWeight: '800',
//     marginBottom: 5,
//   },
//   sectionTitle: {
//     color: COLORS.text,
//     fontSize: 21,
//     fontWeight: '800',
//   },
//   seeAllButton: {
//     flexDirection: 'row',
//     alignItems: 'center',
//   },
//   seeAllText: {
//     color: COLORS.orange,
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   stateContainer: {
//     minHeight: 140,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 25,
//     gap: 12,
//   },
//   stateText: {
//     color: COLORS.muted,
//     fontSize: 13,
//     textAlign: 'center',
//   },
//   errorText: {
//     color: '#C62828',
//     textAlign: 'center',
//     fontSize: 12,
//   },
//   retryButton: {
//     backgroundColor: COLORS.primary,
//     borderRadius: 9,
//     paddingHorizontal: 15,
//     paddingVertical: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//   },
//   retryText: {
//     color: COLORS.white,
//     fontSize: 12,
//     fontWeight: '700',
//   },
//   poojaList: {
//     paddingHorizontal: 20,
//     paddingBottom: 5,
//     gap: 14,
//   },
//   poojaCard: {
//     width: 245,
//     backgroundColor: COLORS.card,
//     borderRadius: 16,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   poojaImage: {
//     width: '100%',
//     height: 145,
//     backgroundColor: '#F5E0CC',
//   },
//   imagePlaceholder: {
//     width: '100%',
//     height: 145,
//     backgroundColor: '#F5E0CC',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   poojaContent: {
//     padding: 13,
//   },
//   poojaName: {
//     fontSize: 15,
//     color: COLORS.text,
//     fontWeight: '800',
//     minHeight: 40,
//   },
//   dateRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginTop: 10,
//   },
//   poojaDate: {
//     fontSize: 11,
//     color: COLORS.muted,
//   },
//   poojaFooter: {
//     borderTopWidth: 1,
//     borderTopColor: COLORS.border,
//     marginTop: 12,
//     paddingTop: 11,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   poojaPrice: {
//     fontSize: 15,
//     color: COLORS.primary,
//     fontWeight: '800',
//   },
//   detailsText: {
//     color: COLORS.orange,
//     fontSize: 11,
//     fontWeight: '700',
//   },
//   aboutCard: {
//     marginHorizontal: 16,
//     marginTop: 30,
//     backgroundColor: '#FDEBDD',
//     borderRadius: 20,
//     padding: 20,
//     borderWidth: 1,
//     borderColor: '#F0D3BD',
//   },
//   aboutIcon: {
//     width: 52,
//     height: 52,
//     borderRadius: 17,
//     backgroundColor: COLORS.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 15,
//   },
//   aboutEyebrow: {
//     color: COLORS.orange,
//     fontSize: 10,
//     fontWeight: '800',
//     letterSpacing: 2,
//   },
//   aboutTitle: {
//     color: COLORS.text,
//     fontSize: 21,
//     fontWeight: '800',
//     marginTop: 7,
//   },
//   aboutDescription: {
//     color: COLORS.muted,
//     fontSize: 13,
//     lineHeight: 21,
//     marginTop: 10,
//   },
//   templeInfo: {
//     marginTop: 18,
//     gap: 10,
//   },
//   infoItem: {
//     backgroundColor: COLORS.white,
//     borderRadius: 11,
//     padding: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//   },
//   infoLabel: {
//     flex: 1,
//     fontSize: 12,
//     color: COLORS.muted,
//   },
//   infoValue: {
//     color: COLORS.text,
//     fontSize: 12,
//     fontWeight: '800',
//   },
//   templeName: {
//     color: COLORS.primary,
//     fontSize: 13,
//     fontWeight: '800',
//     marginTop: 15,
//   },
//   featureCard: {
//     marginHorizontal: 16,
//     marginTop: 15,
//     backgroundColor: COLORS.orange,
//     borderRadius: 18,
//     padding: 20,
//   },
//   liveCard: {
//     backgroundColor: COLORS.primary,
//     marginBottom: 5,
//   },
//   featureIcon: {
//     width: 50,
//     height: 50,
//     borderRadius: 15,
//     backgroundColor: 'rgba(255,255,255,0.14)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 14,
//   },
//   featureTitle: {
//     color: COLORS.white,
//     fontSize: 20,
//     fontWeight: '800',
//   },
//   featureDescription: {
//     color: '#FFFFFF',
//     opacity: 0.85,
//     fontSize: 12,
//     lineHeight: 20,
//     marginTop: 7,
//   },
//   featureButton: {
//     backgroundColor: COLORS.white,
//     borderRadius: 9,
//     paddingHorizontal: 15,
//     paddingVertical: 11,
//     alignSelf: 'flex-start',
//     marginTop: 16,
//   },
//   featureButtonText: {
//     color: COLORS.primary,
//     fontSize: 12,
//     fontWeight: '800',
//   },
//   liveStatus: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     marginTop: 13,
//   },
//   liveDot: {
//     width: 8,
//     height: 8,
//     borderRadius: 4,
//     backgroundColor: '#43D17A',
//   },
//   liveStatusText: {
//     color: COLORS.white,
//     fontSize: 11,
//   },
//   footer: {
//     alignItems: 'center',
//     paddingVertical: 30,
//     paddingHorizontal: 20,
//   },
//   footerOm: {
//     color: COLORS.gold,
//     fontSize: 35,
//   },
//   footerText: {
//     color: COLORS.muted,
//     fontSize: 11,
//     marginTop: 5,
//     textAlign: 'center',
//   },
//   footerBrand: {
//     color: COLORS.primary,
//     fontSize: 11,
//     fontWeight: '900',
//     letterSpacing: 4,
//     marginTop: 12,
//   },
// });

// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   View,
//   Text,
//   ScrollView,
//   Image,
//   Pressable,
//   StyleSheet,
//   ActivityIndicator,
//   RefreshControl,
//   StatusBar,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';

// import { useNavigation } from '@react-navigation/native';
// import {
//   Bell,
//   Search,
//   Flame,
//   Heart,
//   Eye,
//   Flower2,
//   CalendarDays,
//   ChevronRight,
//   RefreshCw,
// } from 'lucide-react-native';

// import { useAuth } from '../../context/AuthContext';
// import { Language } from '../../types/auth.types';
// import { getHomePoojas, HomePooja } from '../../services/home.service';

// type Props = {
//   language: Language;
// };

// const COLORS = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   background: '#FFF9F5',
//   card: '#FFFBF7',
//   text: '#3D0C02',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.12)',
//   white: '#FFFFFF',
// };

// const translations = {
//   en: {
//     greeting: 'Namaste',
//     subtitle: 'Find peace through divine worship',
//     search: 'Search pooja, temple...',
//     heroTag: 'DIVINE BLESSINGS',
//     heroTitle: 'Experience the Divine Grace of Maa Varahi',
//     heroDescription:
//       'Book sacred poojas and receive divine blessings from the comfort of your home.',
//     explore: 'Explore Poojas',
//     upcoming: 'Upcoming Poojas',
//     seeAll: 'View All',
//     noPoojas: 'No upcoming poojas available.',
//     loading: 'Loading poojas...',
//     retry: 'Try Again',
//     details: 'View Details',
//     about: 'About Varahi Devi',
//     aboutDescription:
//       'Discover the divine significance of Maa Varahi Devi and experience the spiritual traditions of the temple.',
//     temple: 'Varahi Devi Temple',
//     morningAarti: 'Morning Aarti',
//     eveningAarti: 'Evening Aarti',
//     templeHours: 'Temple Hours',
//     liveDarshan: 'Live Darshan',
//     featured: 'Featured Offerings',
//     onlineDaan: 'Online Daan',
//     daanDescription:
//       'Offer your devotion and contribute to sacred temple activities.',
//     donate: 'Donate Now',
//     liveTitle: 'Live Darshan',
//     liveDescription: 'Connect with the divine through temple darshan.',
//     watch: 'Watch Now',
//     duration: 'Duration',
//     price: 'Price',
//     day: 'Daily',
//   },
//   mr: {
//     greeting: 'नमस्कार',
//     subtitle: 'भक्तीतून मनःशांती मिळवा',
//     search: 'पूजा, मंदिर शोधा...',
//     heroTag: 'दैवी आशीर्वाद',
//     heroTitle: 'माता वाराही देवीच्या दिव्य कृपेचा अनुभव घ्या',
//     heroDescription: 'घरबसल्या पवित्र पूजा बुक करा आणि देवीचा आशीर्वाद मिळवा.',
//     explore: 'पूजा पहा',
//     upcoming: 'आगामी पूजा',
//     seeAll: 'सर्व पहा',
//     noPoojas: 'सध्या आगामी पूजा उपलब्ध नाहीत.',
//     loading: 'पूजा लोड होत आहेत...',
//     retry: 'पुन्हा प्रयत्न करा',
//     details: 'तपशील पहा',
//     about: 'माता वाराही देवीबद्दल',
//     aboutDescription:
//       'माता वाराही देवीचे धार्मिक महत्त्व आणि मंदिराच्या परंपरा जाणून घ्या.',
//     temple: 'वाराही देवी मंदिर',
//     morningAarti: 'सकाळची आरती',
//     eveningAarti: 'संध्याकाळची आरती',
//     templeHours: 'मंदिराची वेळ',
//     liveDarshan: 'लाईव्ह दर्शन',
//     featured: 'विशेष सेवा',
//     onlineDaan: 'ऑनलाइन दान',
//     daanDescription: 'मंदिराच्या पवित्र कार्यात आपले योगदान द्या.',
//     donate: 'दान करा',
//     liveTitle: 'लाईव्ह दर्शन',
//     liveDescription: 'मंदिराचे थेट दर्शन घ्या.',
//     watch: 'पहा',
//     duration: 'कालावधी',
//     price: 'किंमत',
//     day: 'दररोज',
//   },
//   hi: {
//     greeting: 'नमस्ते',
//     subtitle: 'भक्ति के माध्यम से शांति पाएं',
//     search: 'पूजा, मंदिर खोजें...',
//     heroTag: 'दिव्य आशीर्वाद',
//     heroTitle: 'माता वाराही देवी की दिव्य कृपा का अनुभव करें',
//     heroDescription:
//       'घर बैठे पवित्र पूजा बुक करें और देवी का आशीर्वाद प्राप्त करें।',
//     explore: 'पूजा देखें',
//     upcoming: 'आगामी पूजाएं',
//     seeAll: 'सभी देखें',
//     noPoojas: 'अभी कोई आगामी पूजा उपलब्ध नहीं है।',
//     loading: 'पूजाएं लोड हो रही हैं...',
//     retry: 'फिर कोशिश करें',
//     details: 'विवरण देखें',
//     about: 'माता वाराही देवी के बारे में',
//     aboutDescription:
//       'माता वाराही देवी का धार्मिक महत्व और मंदिर की परंपराओं को जानें।',
//     temple: 'वाराही देवी मंदिर',
//     morningAarti: 'सुबह की आरती',
//     eveningAarti: 'शाम की आरती',
//     templeHours: 'मंदिर का समय',
//     liveDarshan: 'लाइव दर्शन',
//     featured: 'विशेष सेवाएं',
//     onlineDaan: 'ऑनलाइन दान',
//     daanDescription: 'मंदिर के पवित्र कार्यों में अपना योगदान दें।',
//     donate: 'दान करें',
//     liveTitle: 'लाइव दर्शन',
//     liveDescription: 'मंदिर के लाइव दर्शन करें।',
//     watch: 'अभी देखें',
//     duration: 'अवधि',
//     price: 'कीमत',
//     day: 'प्रतिदिन',
//   },
// };

// export default function HomeScreen({ language }: Props) {
//   const navigation = useNavigation<any>();
//   const { user } = useAuth();

//   const t = translations[language];

//   const [poojas, setPoojas] = useState<HomePooja[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');

//   const loadPoojas = useCallback(async () => {
//     try {
//       setError('');
//       const data = await getHomePoojas();
//       setPoojas(data);
//     } catch (err: any) {
//       console.log('Home pooja API error:', err);
//       setError(
//         err?.response?.data?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const onRefresh = () => {
//     setRefreshing(true);
//     loadPoojas();
//   };

//   const openPoojaTab = () => {
//     navigation.navigate('Pooja');
//   };

//   // eslint-disable-next-line @typescript-eslint/no-unused-vars
//   const formatPrice = (price: string) => {
//     const amount = Number(price);
//     return Number.isNaN(amount)
//       ? `₹${price}`
//       : `₹${amount.toLocaleString('en-IN')}`;
//   };

//   return (
//     <SafeAreaView style={styles.container} edges={['top']}>
//       <StatusBar barStyle="dark-content" />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={onRefresh}
//             colors={[COLORS.orange]}
//             tintColor={COLORS.orange}
//           />
//         }
//       >
//         {/* Header */}
//         <View style={styles.header}>
//           <View style={styles.headerLeft}>
//             <Text style={styles.brandSmall}>ॐ PUNYAKALP</Text>
//             <Text style={styles.greeting}>
//               {t.greeting}, {user?.name?.split(' ')[0] || 'Devotee'} 🙏
//             </Text>
//             <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
//           </View>

//           <Pressable style={styles.notificationButton}>
//             <Bell size={22} color={COLORS.primary} />
//           </Pressable>
//         </View>

//         {/* Search */}
//         <Pressable style={styles.searchBox} onPress={openPoojaTab}>
//           <Search size={20} color={COLORS.muted} />
//           <Text style={styles.searchPlaceholder}>{t.search}</Text>
//         </Pressable>

//         {/* Hero */}
//         <View style={styles.hero}>
//           <View style={styles.heroDecor}>
//             <Text style={styles.omSymbol}>ॐ</Text>
//           </View>

//           <Text style={styles.heroTag}>{t.heroTag}</Text>
//           <Text style={styles.heroTitle}>{t.heroTitle}</Text>
//           <Text style={styles.heroDescription}>{t.heroDescription}</Text>

//           <View style={styles.heroBenefits}>
//             <View style={styles.benefitItem}>
//               <Flower2 size={17} color="#FFD98B" />
//               <Text style={styles.benefitText}>Sacred Poojas</Text>
//             </View>
//             <View style={styles.benefitItem}>
//               <Heart size={17} color="#FFD98B" />
//               <Text style={styles.benefitText}>Divine Blessings</Text>
//             </View>
//           </View>

//           <Pressable style={styles.heroButton} onPress={openPoojaTab}>
//             <Text style={styles.heroButtonText}>{t.explore}</Text>
//             <ChevronRight size={18} color={COLORS.primary} />
//           </Pressable>
//         </View>

//         {/* Upcoming Poojas */}
//         <View style={styles.section}>
//           <View style={styles.sectionHeader}>
//             <View>
//               <Text style={styles.sectionEyebrow}>DIVINE SERVICES</Text>
//               <Text style={styles.sectionTitle}>{t.upcoming}</Text>
//             </View>

//             <Pressable style={styles.seeAllButton} onPress={openPoojaTab}>
//               <Text style={styles.seeAllText}>{t.seeAll}</Text>
//               <ChevronRight size={16} color={COLORS.orange} />
//             </Pressable>
//           </View>

//           {loading ? (
//             <View style={styles.stateContainer}>
//               <ActivityIndicator size="large" color={COLORS.orange} />
//               <Text style={styles.stateText}>{t.loading}</Text>
//             </View>
//           ) : error ? (
//             <View style={styles.stateContainer}>
//               <Text style={styles.errorText}>{error}</Text>
//               <Pressable style={styles.retryButton} onPress={loadPoojas}>
//                 <RefreshCw size={15} color={COLORS.white} />
//                 <Text style={styles.retryText}>{t.retry}</Text>
//               </Pressable>
//             </View>
//           ) : poojas.length === 0 ? (
//             <View style={styles.stateContainer}>
//               <Flower2 size={35} color={COLORS.gold} />
//               <Text style={styles.stateText}>{t.noPoojas}</Text>
//             </View>
//           ) : (
//             <ScrollView
//               horizontal
//               showsHorizontalScrollIndicator={false}
//               contentContainerStyle={styles.poojaList}
//             >
//               {poojas.map(item => (
//                 <Pressable
//                   key={String(item.id)}
//                   style={styles.poojaCard}
//                   onPress={openPoojaTab}
//                 >
//                   {item.image ? (
//                     <Image
//                       source={{ uri: item.image }}
//                       style={styles.poojaImage}
//                       resizeMode="cover"
//                     />
//                   ) : (
//                     <View style={styles.imagePlaceholder}>
//                       <Flower2 size={38} color={COLORS.gold} />
//                     </View>
//                   )}

//                   <View style={styles.poojaContent}>
//                     <Text style={styles.poojaName} numberOfLines={2}>
//                       {item.name}
//                     </Text>

//                     <View style={styles.dateRow}>
//                       <CalendarDays size={14} color={COLORS.orange} />
//                       <Text style={styles.poojaDate}>{item.date}</Text>
//                     </View>

//                     <View style={styles.poojaFooter}>
//                       <Text style={styles.detailsText}>{t.details} →</Text>
//                     </View>
//                   </View>
//                 </Pressable>
//               ))}
//             </ScrollView>
//           )}
//         </View>

//         {/* About Varahi Devi */}
//         <View style={styles.aboutCard}>
//           <View style={styles.aboutIcon}>
//             <Flame size={28} color={COLORS.gold} />
//           </View>

//           <Text style={styles.aboutEyebrow}>DIVINE MOTHER</Text>
//           <Text style={styles.aboutTitle}>{t.about}</Text>
//           <Text style={styles.aboutDescription}>{t.aboutDescription}</Text>

//           <View style={styles.templeInfo}>
//             <View style={styles.infoItem}>
//               <Flame size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.morningAarti}</Text>
//               <Text style={styles.infoValue}>6:00 AM</Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Bell size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.eveningAarti}</Text>
//               <Text style={styles.infoValue}>7:00 PM</Text>
//             </View>

//             <View style={styles.infoItem}>
//               <Flower2 size={18} color={COLORS.orange} />
//               <Text style={styles.infoLabel}>{t.templeHours}</Text>
//               <Text style={styles.infoValue}>6 AM – 9 PM</Text>
//             </View>
//           </View>

//           <Text style={styles.templeName}>{t.temple}</Text>
//         </View>

//         {/* Featured Offerings */}
//         <View style={styles.section}>
//           <Text style={styles.sectionEyebrow}>EXPLORE MORE</Text>
//           <Text style={styles.sectionTitle}>{t.featured}</Text>

//           <View style={styles.featureCard}>
//             <View style={styles.featureIcon}>
//               <Heart size={27} color="#FFD98B" />
//             </View>
//             <Text style={styles.featureTitle}>{t.onlineDaan}</Text>
//             <Text style={styles.featureDescription}>{t.daanDescription}</Text>
//             <Pressable
//               style={styles.featureButton}
//               onPress={() => navigation.navigate('Profile')}
//             >
//               <Text style={styles.featureButtonText}>{t.donate} →</Text>
//             </Pressable>
//           </View>

//           <View style={[styles.featureCard, styles.liveCard]}>
//             <View style={styles.featureIcon}>
//               <Eye size={27} color="#FFD98B" />
//             </View>
//             <Text style={styles.featureTitle}>{t.liveTitle}</Text>
//             <Text style={styles.featureDescription}>{t.liveDescription}</Text>
//             <View style={styles.liveStatus}>
//               <View style={styles.liveDot} />
//               <Text style={styles.liveStatusText}>{t.day}</Text>
//             </View>
//             <Pressable
//               style={styles.featureButton}
//               onPress={() => navigation.navigate('Pooja')}
//             >
//               <Text style={styles.featureButtonText}>{t.watch} →</Text>
//             </Pressable>
//           </View>
//         </View>

//         {/* Footer */}
//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>
//           <Text style={styles.footerText}>
//             May Maa Varahi bless you and your family.
//           </Text>
//           <Text style={styles.footerBrand}>PUNYAKALP</Text>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   container: { flex: 1, backgroundColor: COLORS.background },
//   header: {
//     paddingHorizontal: 20,
//     paddingTop: 15,
//     paddingBottom: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     backgroundColor: COLORS.primary,
//     borderBottomLeftRadius: 22,
//     borderBottomRightRadius: 22,
//   },
//   headerLeft: { flex: 1 },
//   brandSmall: {
//     color: '#F6D58A',
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 2,
//     marginBottom: 6,
//   },
//   greeting: { fontSize: 22, fontWeight: '900', color: COLORS.white },
//   headerSubtitle: { fontSize: 12, color: '#F7DDD2', marginTop: 4 },
//   notificationButton: {
//     width: 44,
//     height: 44,
//     borderRadius: 22,
//     backgroundColor: 'rgba(255,255,255,0.10)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     borderWidth: 1,
//     borderColor: 'rgba(255,255,255,0.32)',
//   },
//   searchBox: {
//     marginHorizontal: 18,
//     marginTop: 16,
//     marginBottom: 18,
//     backgroundColor: COLORS.white,
//     borderRadius: 28,
//     paddingHorizontal: 16,
//     height: 51,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     elevation: 2,
//   },
//   searchPlaceholder: { color: '#927D72', fontSize: 13 },
//   hero: {
//     marginHorizontal: 16,
//     backgroundColor: COLORS.primary,
//     borderRadius: 22,
//     padding: 21,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: 'rgba(200,150,12,0.5)',
//     elevation: 3,
//   },
//   heroDecor: { position: 'absolute', right: -10, top: 0, opacity: 0.13 },
//   omSymbol: { fontSize: 145, color: '#FFFFFF' },
//   heroTag: {
//     color: '#FFD98B',
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 2,
//   },
//   heroTitle: {
//     color: COLORS.white,
//     fontSize: 25,
//     fontWeight: '900',
//     lineHeight: 34,
//     marginTop: 14,
//     maxWidth: 290,
//   },
//   heroDescription: {
//     color: '#F8DCD0',
//     fontSize: 13,
//     lineHeight: 21,
//     marginTop: 12,
//     maxWidth: 290,
//   },
//   heroBenefits: {
//     flexDirection: 'row',
//     flexWrap: 'wrap',
//     gap: 16,
//     marginTop: 20,
//   },
//   benefitItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
//   benefitText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
//   heroButton: {
//     marginTop: 22,
//     backgroundColor: '#FFD98B',
//     borderRadius: 25,
//     paddingHorizontal: 17,
//     paddingVertical: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     alignSelf: 'flex-start',
//     gap: 8,
//   },
//   heroButtonText: { color: COLORS.dark, fontWeight: '900', fontSize: 13 },
//   section: { marginTop: 27 },
//   sectionHeader: {
//     paddingHorizontal: 20,
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     marginBottom: 15,
//   },
//   sectionEyebrow: {
//     fontSize: 9,
//     letterSpacing: 1.8,
//     color: COLORS.orange,
//     fontWeight: '900',
//     marginBottom: 5,
//   },
//   sectionTitle: { color: COLORS.text, fontSize: 21, fontWeight: '900' },
//   seeAllButton: { flexDirection: 'row', alignItems: 'center' },
//   seeAllText: { color: COLORS.orange, fontSize: 12, fontWeight: '800' },
//   stateContainer: {
//     minHeight: 140,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingHorizontal: 25,
//     gap: 12,
//   },
//   stateText: {
//     color: COLORS.muted,
//     fontSize: 13,
//     textAlign: 'center',
//     lineHeight: 20,
//   },
//   errorText: { color: '#C62828', textAlign: 'center', fontSize: 12 },
//   retryButton: {
//     backgroundColor: COLORS.primary,
//     borderRadius: 22,
//     paddingHorizontal: 16,
//     paddingVertical: 10,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//   },
//   retryText: { color: COLORS.white, fontSize: 12, fontWeight: '800' },
//   poojaList: { paddingHorizontal: 18, paddingBottom: 5, gap: 13 },
//   poojaCard: {
//     width: 245,
//     backgroundColor: COLORS.card,
//     borderRadius: 17,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: COLORS.border,
//     elevation: 2,
//   },
//   poojaImage: { width: '100%', height: 145, backgroundColor: '#F5E0CC' },
//   imagePlaceholder: {
//     width: '100%',
//     height: 145,
//     backgroundColor: '#F5E0CC',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   poojaContent: { padding: 13 },
//   poojaName: {
//     fontSize: 15,
//     color: COLORS.text,
//     fontWeight: '900',
//     minHeight: 40,
//   },
//   dateRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//     marginTop: 10,
//   },
//   poojaDate: { fontSize: 11, color: COLORS.muted },
//   poojaFooter: {
//     borderTopWidth: 1,
//     borderTopColor: COLORS.border,
//     marginTop: 12,
//     paddingTop: 11,
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//   },
//   poojaPrice: { fontSize: 15, color: COLORS.primary, fontWeight: '900' },
//   detailsText: { color: COLORS.orange, fontSize: 11, fontWeight: '800' },
//   aboutCard: {
//     marginHorizontal: 16,
//     marginTop: 27,
//     backgroundColor: '#FDEBDD',
//     borderRadius: 20,
//     padding: 19,
//     borderWidth: 1,
//     borderColor: '#F0D3BD',
//   },
//   aboutIcon: {
//     width: 50,
//     height: 50,
//     borderRadius: 16,
//     backgroundColor: COLORS.white,
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 14,
//   },
//   aboutEyebrow: {
//     color: COLORS.orange,
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 2,
//   },
//   aboutTitle: {
//     color: COLORS.text,
//     fontSize: 21,
//     fontWeight: '900',
//     marginTop: 7,
//   },
//   aboutDescription: {
//     color: COLORS.muted,
//     fontSize: 13,
//     lineHeight: 21,
//     marginTop: 10,
//   },
//   templeInfo: { marginTop: 17, gap: 9 },
//   infoItem: {
//     backgroundColor: COLORS.white,
//     borderRadius: 12,
//     padding: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//     borderWidth: 1,
//     borderColor: COLORS.border,
//   },
//   infoLabel: { flex: 1, fontSize: 12, color: COLORS.muted },
//   infoValue: { color: COLORS.text, fontSize: 12, fontWeight: '900' },
//   templeName: {
//     color: COLORS.primary,
//     fontSize: 13,
//     fontWeight: '900',
//     marginTop: 15,
//   },
//   featureCard: {
//     marginHorizontal: 16,
//     marginTop: 13,
//     backgroundColor: COLORS.orange,
//     borderRadius: 18,
//     padding: 19,
//     elevation: 2,
//   },
//   liveCard: { backgroundColor: COLORS.primary, marginBottom: 5 },
//   featureIcon: {
//     width: 49,
//     height: 49,
//     borderRadius: 15,
//     backgroundColor: 'rgba(255,255,255,0.15)',
//     alignItems: 'center',
//     justifyContent: 'center',
//     marginBottom: 13,
//   },
//   featureTitle: { color: COLORS.white, fontSize: 20, fontWeight: '900' },
//   featureDescription: {
//     color: '#FFFFFF',
//     opacity: 0.9,
//     fontSize: 12,
//     lineHeight: 20,
//     marginTop: 7,
//   },
//   featureButton: {
//     backgroundColor: COLORS.white,
//     borderRadius: 22,
//     paddingHorizontal: 16,
//     paddingVertical: 11,
//     alignSelf: 'flex-start',
//     marginTop: 16,
//   },
//   featureButtonText: { color: COLORS.primary, fontSize: 12, fontWeight: '900' },
//   liveStatus: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//     marginTop: 13,
//   },
//   liveDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#43D17A' },
//   liveStatusText: { color: COLORS.white, fontSize: 11, fontWeight: '700' },
//   footer: { alignItems: 'center', paddingVertical: 28, paddingHorizontal: 20 },
//   footerOm: { color: COLORS.gold, fontSize: 35 },
//   footerText: {
//     color: COLORS.muted,
//     fontSize: 11,
//     marginTop: 5,
//     textAlign: 'center',
//   },
//   footerBrand: {
//     color: COLORS.primary,
//     fontSize: 11,
//     fontWeight: '900',
//     letterSpacing: 4,
//     marginTop: 12,
//   },
// });

// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Image,
//   Pressable,
//   RefreshControl,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   TextInput,
//   View,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useNavigation } from '@react-navigation/native';
// import {
//   Bell,
//   Search,
//   UserRound,
//   Menu,
//   Grid2X2,
//   Flame,
//   ShoppingBag,
//   Landmark,
//   ScrollText,
//   ChevronRight,
//   Flower2,
//   Heart,
//   Eye,
//   Sparkles,
//   BookOpen,
//   AlarmClock,
// } from 'lucide-react-native';

// import { useAuth } from '../../context/AuthContext';
// import type { Language } from '../../types/auth.types';
// import { getHomePoojas, type HomePooja } from '../../services/home.service';

// type Props = { language: Language };

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   card: '#FFFBF7',
//   pale: '#F5E0CC',
//   text: '#3D0C02',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.14)',
//   white: '#FFFFFF',
// };

// const translations = {
//   en: {
//     greeting: 'Jai Shri Hari 🙏',
//     subtitle: 'Shukla Ashtami · Mangalvaar',
//     search: 'Search for Maha Mrityunjaya',
//     all: 'All',
//     pooja: 'Puja',
//     chadhawa: 'Chadhawa',
//     darshan: 'Darshan',
//     reports: 'Reports',
//     festivalDate: '20TH NOVEMBER',
//     festival: 'Dev Uthani Ekadashi',
//     countdown: 'Dev Uthani is coming soon',
//     light: '🪔  Light it up',
//     special: 'Kaal Jayanti Special',
//     book: 'Book now',
//     starts: 'Starts at',
//     upcoming: 'Upcoming Poojas',
//     seeAll: 'View all',
//     loading: 'Loading sacred poojas...',
//     empty: 'No upcoming poojas available right now.',
//     retry: 'Try again',
//     live: 'LIVE',
//     alarm: 'ALARM',
//     alarmText: 'Wake up to aarti',
//     rashifal: 'RASHIFAL',
//     kundli: 'KUNDLI',
//     about: 'A sacred experience, closer to home',
//     aboutText:
//       'Explore poojas, offer your devotion and stay connected with temple traditions.',
//     liveTitle: 'Live Darshan',
//     liveText: 'Feel connected with the divine every day.',
//     offerings: 'Explore devotional services',
//     onlineDaan: 'Online Daan',
//     donateText: 'Contribute to sacred temple activities.',
//     products: 'Puja Essentials',
//     productsText: 'Discover devotional essentials for your home.',
//   },
//   mr: {
//     greeting: 'जय श्री हरि 🙏',
//     subtitle: 'शुक्ल अष्टमी · मंगळवार',
//     search: 'महामृत्युंजय पूजा शोधा',
//     all: 'सर्व',
//     pooja: 'पूजा',
//     chadhawa: 'चढावा',
//     darshan: 'दर्शन',
//     reports: 'अहवाल',
//     festivalDate: '२० नोव्हेंबर',
//     festival: 'देवउठनी एकादशी',
//     countdown: 'देवउठनी एकादशी लवकरच',
//     light: '🪔  दिवा लावा',
//     special: 'काल जयंती विशेष',
//     book: 'आता बुक करा',
//     starts: 'सुरुवात',
//     upcoming: 'आगामी पूजा',
//     seeAll: 'सर्व पहा',
//     loading: 'पूजा लोड होत आहेत...',
//     empty: 'सध्या आगामी पूजा उपलब्ध नाहीत.',
//     retry: 'पुन्हा प्रयत्न करा',
//     live: 'थेट',
//     alarm: 'आरती अलार्म',
//     alarmText: 'आरतीसाठी जागे व्हा',
//     rashifal: 'राशिभविष्य',
//     kundli: 'कुंडली',
//     about: 'पवित्र अनुभव आता घराजवळ',
//     aboutText: 'पूजा पहा, भक्ती अर्पण करा आणि मंदिर परंपरांशी जोडलेले राहा.',
//     liveTitle: 'थेट दर्शन',
//     liveText: 'दररोज दैवी दर्शनाचा अनुभव घ्या.',
//     offerings: 'भक्ती सेवा',
//     onlineDaan: 'ऑनलाइन दान',
//     donateText: 'मंदिराच्या पवित्र कार्यात योगदान द्या.',
//     products: 'पूजा साहित्य',
//     productsText: 'घरासाठी भक्ती साहित्य पहा.',
//   },
//   hi: {
//     greeting: 'जय श्री हरि 🙏',
//     subtitle: 'शुक्ल अष्टमी · मंगलवार',
//     search: 'महामृत्युंजय पूजा खोजें',
//     all: 'सभी',
//     pooja: 'पूजा',
//     chadhawa: 'चढ़ावा',
//     darshan: 'दर्शन',
//     reports: 'रिपोर्ट',
//     festivalDate: '20 नवंबर',
//     festival: 'देवउठनी एकादशी',
//     countdown: 'देवउठनी एकादशी जल्द आ रही है',
//     light: '🪔  दीप जलाएं',
//     special: 'काल जयंती विशेष',
//     book: 'अभी बुक करें',
//     starts: 'शुरुआत',
//     upcoming: 'आगामी पूजाएं',
//     seeAll: 'सभी देखें',
//     loading: 'पूजाएं लोड हो रही हैं...',
//     empty: 'अभी कोई आगामी पूजा उपलब्ध नहीं है।',
//     retry: 'फिर कोशिश करें',
//     live: 'लाइव',
//     alarm: 'आरती अलार्म',
//     alarmText: 'आरती के लिए जागें',
//     rashifal: 'राशिफल',
//     kundli: 'कुंडली',
//     about: 'पवित्र अनुभव अब आपके करीब',
//     aboutText:
//       'पूजाएं देखें, भक्ति अर्पित करें और मंदिर परंपराओं से जुड़े रहें।',
//     liveTitle: 'लाइव दर्शन',
//     liveText: 'हर दिन दिव्य दर्शन से जुड़ें।',
//     offerings: 'भक्ति सेवाएं',
//     onlineDaan: 'ऑनलाइन दान',
//     donateText: 'मंदिर के पवित्र कार्यों में योगदान दें।',
//     products: 'पूजा सामग्री',
//     productsText: 'घर के लिए पूजा सामग्री देखें।',
//   },
// };

// export default function HomeScreen({ language }: Props) {
//   const navigation = useNavigation<any>();
//   const { user } = useAuth();
//   const t = translations[language] || translations.en;
//   const [poojas, setPoojas] = useState<HomePooja[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');
//   const [search, setSearch] = useState('');

//   const loadPoojas = useCallback(async () => {
//     try {
//       setError('');
//       const data = await getHomePoojas();
//       setPoojas(Array.isArray(data) ? data : []);
//     } catch (err: any) {
//       console.log('Home pooja API error:', err?.response?.data || err);
//       setError(
//         err?.response?.data?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const openTab = (name: string) => navigation.navigate(name);
//   const featured = poojas[0];
//   const formatPrice = (value?: string) => {
//     if (!value) return '—';
//     const amount = Number(value);
//     return Number.isNaN(amount)
//       ? `₹${value}`
//       : `₹${amount.toLocaleString('en-IN')}`;
//   };

//   const categories = [
//     { label: t.all, icon: Grid2X2, route: 'Home' },
//     { label: t.pooja, icon: Flame, route: 'Pooja' },
//     { label: t.chadhawa, icon: ShoppingBag, route: 'Chadhawa' },
//     { label: t.darshan, icon: Landmark, route: 'Darshan' },
//     { label: t.reports, icon: ScrollText, route: 'Reports' },
//   ];

//   return (
//     <SafeAreaView style={styles.safe} edges={['top']}>
//       <StatusBar barStyle="light-content" />
//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={() => {
//               setRefreshing(true);
//               loadPoojas();
//             }}
//             tintColor={C.gold}
//             colors={[C.orange]}
//           />
//         }
//       >
//         <View style={styles.topArea}>
//           <View style={styles.header}>
//             <View style={styles.headerText}>
//               <Text style={styles.greeting}>{t.greeting}</Text>
//               <Text style={styles.subtitle}>
//                 {user?.name
//                   ? `Namaste, ${user.name.split(' ')[0]}`
//                   : t.subtitle}
//               </Text>
//             </View>
//             <Pressable
//               accessibilityRole="button"
//               accessibilityLabel="Profile"
//               style={styles.headerAction}
//               onPress={() => openTab('Profile')}
//             >
//               <UserRound size={22} color={C.cream} />
//             </Pressable>
//             <Pressable
//               accessibilityRole="button"
//               accessibilityLabel="Menu"
//               style={styles.headerAction}
//               onPress={() => openTab('Profile')}
//             >
//               <Menu size={23} color={C.cream} />
//             </Pressable>
//           </View>

//           <Pressable style={styles.searchBox} onPress={() => openTab('Pooja')}>
//             <Search size={21} color={C.gold} />
//             <TextInput
//               value={search}
//               onChangeText={setSearch}
//               editable={false}
//               placeholder={t.search}
//               placeholderTextColor="#E9CBAA"
//               style={styles.searchInput}
//               pointerEvents="none"
//             />
//           </Pressable>

//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.categoryRow}
//           >
//             {categories.map((item, index) => {
//               const Icon = item.icon;
//               return (
//                 <Pressable
//                   key={item.route}
//                   style={styles.category}
//                   onPress={() => openTab(item.route)}
//                 >
//                   <Icon
//                     size={25}
//                     color={index === 0 ? C.gold : '#E6C8B1'}
//                     strokeWidth={2}
//                   />
//                   <Text
//                     style={[
//                       styles.categoryText,
//                       index === 0 && styles.categoryTextActive,
//                     ]}
//                   >
//                     {item.label}
//                   </Text>
//                   {index === 0 ? (
//                     <View style={styles.categoryUnderline} />
//                   ) : (
//                     <View style={styles.categorySpacer} />
//                   )}
//                 </Pressable>
//               );
//             })}
//           </ScrollView>
//         </View>

//         <View style={styles.festival}>
//           <View style={styles.festivalTopLine}>
//             <View style={styles.rule} />
//             <Text style={styles.festivalDate}>✦ {t.festivalDate} ✦</Text>
//             <View style={styles.rule} />
//           </View>
//           <Text style={styles.festivalTitle}>{t.festival}</Text>
//           <Text style={styles.countdown}>{t.countdown}</Text>
//           <Pressable
//             style={styles.lightButton}
//             onPress={() => openTab('Pooja')}
//           >
//             <Text style={styles.lightButtonText}>{t.light}</Text>
//           </Pressable>
//         </View>

//         <View style={styles.sectionTitleRow}>
//           <View style={styles.rule} />
//           <Text style={styles.sectionTitle}>{t.special}</Text>
//           <View style={styles.rule} />
//         </View>

//         <Pressable style={styles.featureCard} onPress={() => openTab('Pooja')}>
//           {featured?.image ? (
//             <Image
//               source={{ uri: featured.image }}
//               style={styles.featureImage}
//               resizeMode="cover"
//             />
//           ) : (
//             <View style={styles.featureFallback}>
//               <Flower2 size={52} color={C.gold} />
//               <Text style={styles.fallbackText}>
//                 PUNYAKALP · DIVINE SERVICES
//               </Text>
//             </View>
//           )}
//           <View style={styles.featureContent}>
//             <View style={styles.featurePill}>
//               <Text style={styles.featurePillText}>{t.special}</Text>
//             </View>
//             <Text style={styles.featureName} numberOfLines={3}>
//               {featured?.name || 'Sacred Pooja at Divine Temples'}
//             </Text>
//             <Text style={styles.featureDescription}>
//               {featured?.date ||
//                 'Choose a sacred ritual and receive divine blessings.'}
//             </Text>
//             <View style={styles.featureFooter}>
//               <View>
//                 <Text style={styles.startLabel}>{t.starts}</Text>
//                 <Text style={styles.price}>{formatPrice(featured?.price)}</Text>
//               </View>
//               <View style={styles.bookButton}>
//                 <Text style={styles.bookText}>{t.book}</Text>
//                 <ChevronRight size={18} color={C.dark} />
//               </View>
//             </View>
//           </View>
//         </Pressable>

//         <View style={styles.quickGrid}>
//           <Pressable
//             style={[styles.quickCard, styles.darshanCard]}
//             onPress={() => openTab('Darshan')}
//           >
//             <View style={styles.quickHeader}>
//               <Text style={styles.quickHeading}>{t.darshan}</Text>
//               <View style={styles.liveBadge}>
//                 <View style={styles.liveDot} />
//                 <Text style={styles.liveBadgeText}>{t.live}</Text>
//               </View>
//             </View>
//             <View style={styles.quickIllustration}>
//               <Eye size={55} color={C.gold} />
//             </View>
//             <Text style={styles.quickCaption}>{t.liveTitle}</Text>
//             <Text style={styles.quickDescription}>{t.liveText}</Text>
//           </Pressable>
//           <View style={styles.quickColumn}>
//             <Pressable
//               style={[styles.quickCard, styles.chadhawaCard]}
//               onPress={() => openTab('Chadhawa')}
//             >
//               <Text style={styles.quickHeading}>{t.chadhawa}</Text>
//               <Flower2 size={39} color={C.cream} />
//               <Text style={styles.quickDescription}>Offer sacred items</Text>
//             </Pressable>
//             <Pressable
//               style={[styles.quickCard, styles.alarmCard]}
//               onPress={() => openTab('Reports')}
//             >
//               <Text style={styles.quickHeading}>{t.alarm}</Text>
//               <AlarmClock size={37} color={C.cream} />
//               <Text style={styles.quickDescription}>{t.alarmText}</Text>
//             </Pressable>
//           </View>
//         </View>

//         <View style={styles.tileRow}>
//           <Pressable
//             style={styles.smallTile}
//             onPress={() => openTab('Reports')}
//           >
//             <Sparkles size={27} color={C.orange} />
//             <Text style={styles.tileTitle}>{t.rashifal}</Text>
//           </Pressable>
//           <Pressable
//             style={styles.smallTile}
//             onPress={() => openTab('Reports')}
//           >
//             <BookOpen size={27} color={C.orange} />
//             <Text style={styles.tileTitle}>{t.kundli}</Text>
//           </Pressable>
//         </View>

//         <View style={styles.infoCard}>
//           <View style={styles.infoIcon}>
//             <Flower2 size={26} color={C.gold} />
//           </View>
//           <Text style={styles.infoTitle}>{t.about}</Text>
//           <Text style={styles.infoText}>{t.aboutText}</Text>
//           <View style={styles.infoDivider} />
//           <View style={styles.aartiRow}>
//             <View style={styles.aartiItem}>
//               <Flame size={18} color={C.orange} />
//               <Text style={styles.aartiLabel}>Morning Aarti</Text>
//               <Text style={styles.aartiTime}>6:00 AM</Text>
//             </View>
//             <View style={styles.aartiItem}>
//               <Bell size={18} color={C.orange} />
//               <Text style={styles.aartiLabel}>Evening Aarti</Text>
//               <Text style={styles.aartiTime}>7:00 PM</Text>
//             </View>
//           </View>
//         </View>

//         <View style={styles.sectionBlock}>
//           <Text style={styles.blockEyebrow}>{t.offerings}</Text>
//           <Pressable
//             style={styles.offeringCard}
//             onPress={() => openTab('Products')}
//           >
//             <Heart size={28} color={C.gold} />
//             <View style={styles.offeringCopy}>
//               <Text style={styles.offeringTitle}>{t.onlineDaan}</Text>
//               <Text style={styles.offeringText}>{t.donateText}</Text>
//             </View>
//             <ChevronRight size={20} color={C.gold} />
//           </Pressable>
//           <Pressable
//             style={styles.offeringCard}
//             onPress={() => openTab('Products')}
//           >
//             <ShoppingBag size={28} color={C.gold} />
//             <View style={styles.offeringCopy}>
//               <Text style={styles.offeringTitle}>{t.products}</Text>
//               <Text style={styles.offeringText}>{t.productsText}</Text>
//             </View>
//             <ChevronRight size={20} color={C.gold} />
//           </Pressable>
//         </View>

//         {loading && (
//           <View style={styles.loading}>
//             <ActivityIndicator color={C.orange} />
//             <Text style={styles.loadingText}>{t.loading}</Text>
//           </View>
//         )}
//         {!!error && (
//           <Pressable style={styles.retry} onPress={loadPoojas}>
//             <Text style={styles.retryText}>
//               {error} · {t.retry}
//             </Text>
//           </Pressable>
//         )}
//         {!loading && !error && poojas.length === 0 && (
//           <Text style={styles.empty}>{t.empty}</Text>
//         )}

//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>
//           <Text style={styles.footerBrand}>PUNYAKALP</Text>
//           <Text style={styles.footerText}>
//             A journey towards divine blessings
//           </Text>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: { flex: 1, backgroundColor: C.cream },
//   topArea: {
//     backgroundColor: C.dark,
//     paddingBottom: 10,
//     borderBottomLeftRadius: 28,
//     borderBottomRightRadius: 28,
//     overflow: 'hidden',
//   },
//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 18,
//     paddingTop: 12,
//     paddingBottom: 17,
//     gap: 10,
//   },
//   headerText: { flex: 1 },
//   greeting: { color: C.cream, fontSize: 22, fontWeight: '900' },
//   subtitle: { color: '#E7C9B5', fontSize: 13, marginTop: 5 },
//   headerAction: {
//     width: 45,
//     height: 45,
//     borderRadius: 24,
//     borderWidth: 1.2,
//     borderColor: 'rgba(245,224,204,0.55)',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   searchBox: {
//     marginHorizontal: 17,
//     height: 51,
//     borderRadius: 28,
//     borderWidth: 1.4,
//     borderColor: C.gold,
//     backgroundColor: '#6D2415',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     gap: 10,
//   },
//   searchInput: { flex: 1, color: C.cream, fontSize: 14, paddingVertical: 0 },
//   categoryRow: { paddingHorizontal: 14, paddingTop: 18, gap: 8 },
//   category: { width: 68, alignItems: 'center', gap: 7 },
//   categoryText: { color: '#D8BCA8', fontSize: 11, fontWeight: '700' },
//   categoryTextActive: { color: C.cream },
//   categoryUnderline: {
//     width: 40,
//     height: 3,
//     borderRadius: 3,
//     backgroundColor: C.gold,
//     marginTop: 2,
//   },
//   categorySpacer: { height: 5 },
//   festival: {
//     marginHorizontal: 16,
//     marginTop: 20,
//     paddingTop: 18,
//     paddingBottom: 21,
//     alignItems: 'center',
//     backgroundColor: C.primary,
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: 'rgba(200,150,12,0.42)',
//   },
//   festivalTopLine: {
//     width: '88%',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//   },
//   rule: { flex: 1, height: 1, backgroundColor: 'rgba(200,150,12,0.65)' },
//   festivalDate: {
//     color: '#F3D49A',
//     fontSize: 10,
//     letterSpacing: 2,
//     fontWeight: '900',
//   },
//   festivalTitle: {
//     color: '#FFD98B',
//     fontSize: 31,
//     lineHeight: 38,
//     textAlign: 'center',
//     fontWeight: '900',
//     marginTop: 13,
//     textShadowColor: '#3D0C02',
//     textShadowRadius: 2,
//     textShadowOffset: { width: 1, height: 2 },
//   },
//   countdown: { color: C.cream, fontSize: 13, fontWeight: '700', marginTop: 13 },
//   lightButton: {
//     backgroundColor: C.cream,
//     borderRadius: 28,
//     borderWidth: 2,
//     borderColor: C.gold,
//     paddingHorizontal: 23,
//     paddingVertical: 12,
//     marginTop: 16,
//   },
//   lightButtonText: { color: C.dark, fontSize: 15, fontWeight: '900' },
//   sectionTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     marginHorizontal: 17,
//     marginTop: 23,
//     marginBottom: 15,
//   },
//   sectionTitle: { color: C.orange, fontSize: 20, fontWeight: '900' },
//   featureCard: {
//     marginHorizontal: 17,
//     backgroundColor: C.card,
//     borderRadius: 22,
//     overflow: 'hidden',
//     borderWidth: 1.2,
//     borderColor: C.gold,
//     elevation: 4,
//     shadowColor: C.dark,
//     shadowOpacity: 0.12,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//   },
//   featureImage: { width: '100%', height: 215, backgroundColor: C.pale },
//   featureFallback: {
//     height: 215,
//     backgroundColor: C.pale,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 9,
//   },
//   fallbackText: {
//     color: C.primary,
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 2,
//   },
//   featureContent: { padding: 16 },
//   featurePill: {
//     alignSelf: 'flex-start',
//     backgroundColor: C.primary,
//     borderRadius: 18,
//     paddingHorizontal: 12,
//     paddingVertical: 6,
//   },
//   featurePillText: { color: C.cream, fontSize: 10, fontWeight: '900' },
//   featureName: {
//     color: C.dark,
//     fontSize: 20,
//     lineHeight: 27,
//     fontWeight: '900',
//     marginTop: 12,
//   },
//   featureDescription: { color: C.muted, fontSize: 12, marginTop: 8 },
//   featureFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     paddingTop: 14,
//     marginTop: 15,
//   },
//   startLabel: { color: C.muted, fontSize: 10, fontWeight: '800' },
//   price: { color: C.primary, fontSize: 24, fontWeight: '900', marginTop: 2 },
//   bookButton: {
//     backgroundColor: '#F4D17E',
//     borderRadius: 27,
//     paddingHorizontal: 17,
//     paddingVertical: 12,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },
//   bookText: { color: C.dark, fontSize: 13, fontWeight: '900' },
//   quickGrid: {
//     flexDirection: 'row',
//     marginHorizontal: 17,
//     marginTop: 17,
//     gap: 11,
//   },
//   quickCard: {
//     borderRadius: 19,
//     padding: 13,
//     borderWidth: 1,
//     borderColor: 'rgba(200,150,12,0.45)',
//     overflow: 'hidden',
//   },
//   darshanCard: {
//     flex: 1,
//     minHeight: 230,
//     backgroundColor: C.dark,
//     justifyContent: 'space-between',
//   },
//   quickColumn: { flex: 1, gap: 11 },
//   chadhawaCard: {
//     flex: 1,
//     minHeight: 109,
//     backgroundColor: C.orange,
//     justifyContent: 'space-between',
//   },
//   alarmCard: {
//     flex: 1,
//     minHeight: 109,
//     backgroundColor: C.primary,
//     justifyContent: 'space-between',
//   },
//   quickHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     flexWrap: 'wrap',
//     gap: 5,
//   },
//   quickHeading: {
//     color: C.cream,
//     fontSize: 13,
//     fontWeight: '900',
//     letterSpacing: 1,
//   },
//   liveBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//     backgroundColor: 'rgba(0,0,0,0.25)',
//     paddingHorizontal: 7,
//     paddingVertical: 4,
//     borderRadius: 12,
//   },
//   liveDot: { width: 6, height: 6, borderRadius: 4, backgroundColor: '#42C878' },
//   liveBadgeText: { color: C.white, fontSize: 9, fontWeight: '900' },
//   quickIllustration: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   quickCaption: { color: C.cream, fontSize: 15, fontWeight: '900' },
//   quickDescription: {
//     color: '#F7E1D0',
//     fontSize: 11,
//     marginTop: 5,
//     lineHeight: 15,
//   },
//   tileRow: {
//     flexDirection: 'row',
//     marginHorizontal: 17,
//     marginTop: 11,
//     gap: 11,
//   },
//   smallTile: {
//     flex: 1,
//     backgroundColor: '#F5E0CC',
//     minHeight: 94,
//     borderRadius: 17,
//     borderWidth: 1,
//     borderColor: C.border,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 7,
//   },
//   tileTitle: { color: C.dark, fontWeight: '900', fontSize: 12 },
//   infoCard: {
//     margin: 17,
//     marginTop: 22,
//     backgroundColor: '#F5E0CC',
//     borderRadius: 20,
//     borderWidth: 1,
//     borderColor: C.border,
//     padding: 17,
//   },
//   infoIcon: {
//     width: 46,
//     height: 46,
//     borderRadius: 15,
//     backgroundColor: C.cream,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },
//   infoTitle: { color: C.dark, fontSize: 18, fontWeight: '900', marginTop: 12 },
//   infoText: { color: C.muted, fontSize: 12, lineHeight: 19, marginTop: 7 },
//   infoDivider: { height: 1, backgroundColor: C.border, marginVertical: 14 },
//   aartiRow: { flexDirection: 'row', gap: 10 },
//   aartiItem: {
//     flex: 1,
//     backgroundColor: C.cream,
//     borderRadius: 12,
//     padding: 11,
//     gap: 5,
//   },
//   aartiLabel: { color: C.muted, fontSize: 10 },
//   aartiTime: { color: C.dark, fontWeight: '900', fontSize: 13 },
//   sectionBlock: { marginHorizontal: 17, marginTop: 5 },
//   blockEyebrow: {
//     color: C.orange,
//     fontSize: 10,
//     fontWeight: '900',
//     letterSpacing: 1.4,
//     marginBottom: 11,
//   },
//   offeringCard: {
//     backgroundColor: C.card,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 15,
//     padding: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     marginBottom: 10,
//   },
//   offeringCopy: { flex: 1 },
//   offeringTitle: { color: C.dark, fontWeight: '900', fontSize: 14 },
//   offeringText: { color: C.muted, fontSize: 11, marginTop: 4, lineHeight: 16 },
//   loading: { alignItems: 'center', paddingVertical: 18, gap: 8 },
//   loadingText: { color: C.muted, fontSize: 12 },
//   retry: {
//     margin: 17,
//     padding: 12,
//     backgroundColor: '#FDE8E5',
//     borderRadius: 12,
//   },
//   retryText: { color: C.primary, textAlign: 'center', fontSize: 12 },
//   empty: { textAlign: 'center', color: C.muted, padding: 18, fontSize: 12 },
//   footer: { alignItems: 'center', paddingVertical: 25 },
//   footerOm: { color: C.gold, fontSize: 31 },
//   footerBrand: {
//     color: C.primary,
//     fontSize: 11,
//     fontWeight: '900',
//     letterSpacing: 4,
//     marginTop: 4,
//   },
//   footerText: { color: C.muted, fontSize: 10, marginTop: 5 },
// });

// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Image,
//   Pressable,
//   RefreshControl,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   View,
//   useWindowDimensions,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useNavigation } from '@react-navigation/native';
// import {
//   Bell,
//   // Search,
//   UserRound,
//   Menu,
//   Grid2X2,
//   Flame,
//   ShoppingBag,
//   Landmark,
//   // ScrollText,
//   ChevronRight,
//   Flower2,
//   Heart,
//   Eye,
//   Sparkles,
//   // BookOpen,
//   AlarmClock,
//   Crown,
// } from 'lucide-react-native';

// import { useAuth } from '../../context/AuthContext';
// import type { Language } from '../../types/auth.types';
// import { getHomePoojas, type HomePooja } from '../../services/home.service';

// type Props = { language: Language };

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   card: '#FFFBF7',
//   pale: '#F5E0CC',
//   text: '#3D0C02',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.14)',
//   white: '#FFFFFF',
// };

// const translations = {
//   en: {
//     greeting: 'Jai Shri Hari 🙏',
//     subtitle: 'Shukla Ashtami · Mangalvaar',
//     search: 'Search for Maha Mrityunjaya',
//     all: 'All',
//     pooja: 'Puja',
//     vipPooja: 'VIP Pooja',
//     chadhawa: 'Chadhawa',
//     darshan: 'Darshan',
//     reports: 'Reports',
//     festivalDate: '20TH NOVEMBER',
//     festival: 'Dev Uthani Ekadashi',
//     countdown: 'Dev Uthani is coming soon',
//     light: '🪔 Light it up',
//     special: 'Kaal Jayanti Special',
//     book: 'Book now',
//     starts: 'Starts at',
//     upcoming: 'Upcoming Poojas',
//     seeAll: 'View all',
//     loading: 'Loading sacred poojas...',
//     empty: 'No upcoming poojas available right now.',
//     retry: 'Try again',
//     live: 'LIVE',
//     alarm: 'ALARM',
//     alarmText: 'Wake up to aarti',
//     rashifal: 'RASHIFAL',
//     kundli: 'KUNDLI',
//     about: 'A sacred experience, closer to home',
//     aboutText:
//       'Explore poojas, offer your devotion and stay connected with temple traditions.',
//     liveTitle: 'Live Darshan',
//     liveText: 'Feel connected with the divine every day.',
//     offerings: 'Explore devotional services',
//     onlineDaan: 'Online Daan',
//     donateText: 'Contribute to sacred temple activities.',
//     products: 'Puja Essentials',
//     productsText: 'Discover devotional essentials for your home.',
//   },
//   mr: {
//     greeting: 'जय श्री हरि 🙏',
//     subtitle: 'शुक्ल अष्टमी · मंगळवार',
//     search: 'महामृत्युंजय पूजा शोधा',
//     all: 'सर्व',
//     pooja: 'पूजा',
//     vipPooja: 'वीआईपी पूजा',
//     chadhawa: 'चढावा',
//     darshan: 'दर्शन',
//     reports: 'अहवाल',
//     festivalDate: '२० नोव्हेंबर',
//     festival: 'देवउठनी एकादशी',
//     countdown: 'देवउठनी एकादशी लवकरच',
//     light: '🪔 दिवा लावा',
//     special: 'काल जयंती विशेष',
//     book: 'आता बुक करा',
//     starts: 'सुरुवात',
//     upcoming: 'आगामी पूजा',
//     seeAll: 'सर्व पहा',
//     loading: 'पूजा लोड होत आहेत...',
//     empty: 'सध्या आगामी पूजा उपलब्ध नाहीत.',
//     retry: 'पुन्हा प्रयत्न करा',
//     live: 'थेट',
//     alarm: 'आरती अलार्म',
//     alarmText: 'आरतीसाठी जागे व्हा',
//     rashifal: 'राशिभविष्य',
//     kundli: 'कुंडली',
//     about: 'पवित्र अनुभव आता घराजवळ',
//     aboutText: 'पूजा पहा, भक्ती अर्पण करा आणि मंदिर परंपरांशी जोडलेले राहा.',
//     liveTitle: 'थेट दर्शन',
//     liveText: 'दररोज दैवी दर्शनाचा अनुभव घ्या.',
//     offerings: 'भक्ती सेवा',
//     onlineDaan: 'ऑनलाइन दान',
//     donateText: 'मंदिराच्या पवित्र कार्यात योगदान द्या.',
//     products: 'पूजा साहित्य',
//     productsText: 'घरासाठी भक्ती साहित्य पहा.',
//   },
//   hi: {
//     greeting: 'जय श्री हरि 🙏',
//     subtitle: 'शुक्ल अष्टमी · मंगलवार',
//     search: 'महामृत्युंजय पूजा खोजें',
//     all: 'सभी',
//     pooja: 'पूजा',
//     vipPooja: 'वीआईपी पूजा',
//     chadhawa: 'चढ़ावा',
//     darshan: 'दर्शन',
//     reports: 'रिपोर्ट',
//     festivalDate: '20 नवंबर',
//     festival: 'देवउठनी एकादशी',
//     countdown: 'देवउठनी एकादशी जल्द आ रही है',
//     light: '🪔 दीप जलाएं',
//     special: 'काल जयंती विशेष',
//     book: 'अभी बुक करें',
//     starts: 'शुरुआत',
//     upcoming: 'आगामी पूजाएं',
//     seeAll: 'सभी देखें',
//     loading: 'पूजाएं लोड हो रही हैं...',
//     empty: 'अभी कोई आगामी पूजा उपलब्ध नहीं है।',
//     retry: 'फिर कोशिश करें',
//     live: 'लाइव',
//     alarm: 'आरती अलार्म',
//     alarmText: 'आरती के लिए जागें',
//     rashifal: 'राशिफल',
//     kundli: 'कुंडली',
//     about: 'पवित्र अनुभव अब आपके करीब',
//     aboutText:
//       'पूजाएं देखें, भक्ति अर्पित करें और मंदिर परंपराओं से जुड़े रहें।',
//     liveTitle: 'लाइव दर्शन',
//     liveText: 'हर दिन दिव्य दर्शन से जुड़ें।',
//     offerings: 'भक्ति सेवाएं',
//     onlineDaan: 'ऑनलाइन दान',
//     donateText: 'मंदिर के पवित्र कार्यों में योगदान दें।',
//     products: 'पूजा सामग्री',
//     productsText: 'घर के लिए पूजा सामग्री देखें.',
//   },
// };

// export default function HomeScreen({ language }: Props) {
//   const navigation = useNavigation<any>();
//   const { user } = useAuth();
//   const { width } = useWindowDimensions();

//   const t = translations[language] || translations.en;

//   const [poojas, setPoojas] = useState<HomePooja[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');

//   const compact = width < 360;

//   const loadPoojas = useCallback(async () => {
//     try {
//       setError('');
//       const data = await getHomePoojas();
//       setPoojas(Array.isArray(data) ? data : []);
//     } catch (err: any) {
//       console.log('Home pooja API error:', err?.response?.data || err);
//       setError(
//         err?.response?.data?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const openTab = (name: string) => navigation.navigate(name);

//   const featured = poojas[0];

//   // const formatPrice = (value?: string) => {
//   //   if (!value) return '—';
//   //   const amount = Number(value);

//   //   return Number.isNaN(amount)
//   //     ? `₹${value}`
//   //     : `₹${amount.toLocaleString('en-IN')}`;
//   // };

//   const categories = [
//     { label: t.all, icon: Grid2X2, route: 'Home' },
//     { label: t.pooja, icon: Flame, route: 'Pooja' },
//     { label: t.chadhawa, icon: ShoppingBag, route: 'Chadhawa' },
//     { label: t.darshan, icon: Landmark, route: 'Darshan' },
//     { label: t.vipPooja, icon: Crown, route: 'VIP Pooja' },
//   ];

//   return (
//     <SafeAreaView style={styles.safe} edges={['top']}>
//       <StatusBar barStyle="light-content" />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={() => {
//               setRefreshing(true);
//               loadPoojas();
//             }}
//             tintColor={C.gold}
//             colors={[C.orange]}
//           />
//         }
//       >
//         {/* HEADER */}

//         <View style={styles.topArea}>
//           <View style={styles.header}>
//             <View style={styles.headerText}>
//               <Text style={styles.greeting}>{t.greeting}</Text>

//               <Text style={styles.subtitle}>
//                 {user?.name
//                   ? `Namaste, ${user.name.split(' ')[0]}`
//                   : t.subtitle}
//               </Text>
//             </View>

//             <Pressable
//               style={styles.headerAction}
//               onPress={() => openTab('Profile')}
//             >
//               <UserRound size={22} color={C.cream} />
//             </Pressable>

//             <Pressable
//               style={styles.headerAction}
//               onPress={() => openTab('Menu')}
//             >
//               <Menu size={23} color={C.cream} />
//             </Pressable>
//           </View>

//           {/* SEARCH */}

//           {/* <Pressable style={styles.searchBox} onPress={() => openTab('Pooja')}>
//             <Search size={21} color={C.gold} />

//             <Text style={styles.searchText}>{t.search}</Text>

//             <ChevronRight size={18} color="#E9CBAA" />
//           </Pressable> */}

//           {/* CATEGORIES */}

//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.categoryRow}
//           >
//             {categories.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <Pressable
//                   key={item.route}
//                   style={styles.category}
//                   onPress={() => openTab(item.route)}
//                 >
//                   <View
//                     style={[
//                       styles.categoryIcon,
//                       index === 0 && styles.categoryIconActive,
//                     ]}
//                   >
//                     <Icon
//                       size={23}
//                       color={index === 0 ? C.gold : '#E6C8B1'}
//                       strokeWidth={2}
//                     />
//                   </View>

//                   <Text
//                     style={[
//                       styles.categoryText,
//                       index === 0 && styles.categoryTextActive,
//                     ]}
//                   >
//                     {item.label}
//                   </Text>

//                   {index === 0 ? (
//                     <View style={styles.categoryUnderline} />
//                   ) : (
//                     <View style={styles.categorySpacer} />
//                   )}
//                 </Pressable>
//               );
//             })}
//           </ScrollView>
//         </View>

//         {/* FESTIVAL SECTION */}

//         <View style={styles.festival}>
//           <View style={styles.festivalTopLine}>
//             <View style={styles.rule} />
//             <Text style={styles.festivalDate}>✦ {t.festivalDate} ✦</Text>
//             <View style={styles.rule} />
//           </View>

//           <Text style={[styles.festivalTitle, compact && { fontSize: 25 }]}>
//             {t.festival}
//           </Text>

//           <Text style={styles.countdown}>{t.countdown}</Text>

//           <Pressable
//             style={styles.lightButton}
//             onPress={() => openTab('Pooja')}
//           >
//             <Text style={styles.lightButtonText}>{t.light}</Text>
//             <ChevronRight size={18} color={C.dark} />
//           </Pressable>
//         </View>

//         {/* FEATURED SECTION */}

//         <View style={styles.sectionTitleRow}>
//           <View style={styles.rule} />

//           <Text style={styles.sectionTitle}>{t.special}</Text>

//           <View style={styles.rule} />
//         </View>

//         <Pressable style={styles.featureCard} onPress={() => openTab('Pooja')}>
//           {featured?.image ? (
//             <Image
//               source={{ uri: featured.image }}
//               style={styles.featureImage}
//               resizeMode="cover"
//             />
//           ) : (
//             <View style={styles.featureFallback}>
//               <Flower2 size={58} color={C.gold} />
//               <Text style={styles.fallbackText}>
//                 PUNYAKALP · DIVINE SERVICES
//               </Text>
//             </View>
//           )}

//           <View style={styles.featureContent}>
//             <View style={styles.featurePill}>
//               <Sparkles size={13} color="#F4D17E" />
//               <Text style={styles.featurePillText}>{t.special}</Text>
//             </View>

//             <Text style={styles.featureName} numberOfLines={3}>
//               {featured?.name || 'Sacred Pooja at Divine Temples'}
//             </Text>

//             <Text style={styles.featureDescription} numberOfLines={2}>
//               {featured?.date ||
//                 'Choose a sacred ritual and receive divine blessings.'}
//             </Text>

//             <View style={styles.featureFooter}>
//               {/* <View>
//                 <Text style={styles.startLabel}>{t.starts}</Text>

//                 <Text style={styles.price}>{formatPrice(featured?.price)}</Text>
//               </View> */}

//               <View style={styles.bookButton}>
//                 <Text style={styles.bookText}>{t.book}</Text>
//                 <ChevronRight size={19} color={C.dark} />
//               </View>
//             </View>
//           </View>
//         </Pressable>

//         {/* QUICK SERVICES */}

//         <View style={styles.quickGrid}>
//           <Pressable
//             style={[styles.quickCard, styles.darshanCard]}
//             onPress={() => openTab('Darshan')}
//           >
//             <View style={styles.quickHeader}>
//               <Text style={styles.quickHeading}>{t.darshan}</Text>

//               <View style={styles.liveBadge}>
//                 <View style={styles.liveDot} />
//                 <Text style={styles.liveBadgeText}>{t.live}</Text>
//               </View>
//             </View>

//             <View style={styles.quickIllustration}>
//               <Eye size={58} color={C.gold} strokeWidth={1.5} />
//             </View>

//             <Text style={styles.quickCaption}>{t.liveTitle}</Text>

//             <Text style={styles.quickDescription}>{t.liveText}</Text>
//           </Pressable>

//           <View style={styles.quickColumn}>
//             <Pressable
//               style={[styles.quickCard, styles.chadhawaCard]}
//               onPress={() => openTab('Chadhawa')}
//             >
//               <Text style={styles.quickHeading}>{t.chadhawa}</Text>

//               <Flower2 size={42} color={C.cream} strokeWidth={1.5} />

//               <Text style={styles.quickDescription}>Offer sacred items</Text>
//             </Pressable>

//             <Pressable
//               style={[styles.quickCard, styles.alarmCard]}
//               onPress={() => openTab('Reports')}
//             >
//               <Text style={styles.quickHeading}>{t.alarm}</Text>

//               <AlarmClock size={40} color={C.cream} strokeWidth={1.5} />

//               <Text style={styles.quickDescription}>{t.alarmText}</Text>
//             </Pressable>
//           </View>
//         </View>

//         {/* REPORT TILES */}

//         {/* <View style={styles.tileRow}>
//           <Pressable
//             style={styles.smallTile}
//             onPress={() => openTab('Reports')}
//           >
//             <Sparkles size={29} color={C.orange} />
//             <Text style={styles.tileTitle}>{t.rashifal}</Text>
//           </Pressable>

//           <Pressable
//             style={styles.smallTile}
//             onPress={() => openTab('Reports')}
//           >
//             <BookOpen size={29} color={C.orange} />
//             <Text style={styles.tileTitle}>{t.kundli}</Text>
//           </Pressable>
//         </View> */}

//         {/* ABOUT SECTION */}

//         <View style={styles.infoCard}>
//           <View style={styles.infoIcon}>
//             <Flower2 size={28} color={C.gold} />
//           </View>

//           <Text style={styles.infoTitle}>{t.about}</Text>

//           <Text style={styles.infoText}>{t.aboutText}</Text>

//           <View style={styles.infoDivider} />

//           <View style={styles.aartiRow}>
//             <View style={styles.aartiItem}>
//               <Flame size={19} color={C.orange} />

//               <Text style={styles.aartiLabel}>Morning Aarti</Text>

//               <Text style={styles.aartiTime}>6:00 AM</Text>
//             </View>

//             <View style={styles.aartiItem}>
//               <Bell size={19} color={C.orange} />

//               <Text style={styles.aartiLabel}>Evening Aarti</Text>

//               <Text style={styles.aartiTime}>7:00 PM</Text>
//             </View>
//           </View>
//         </View>

//         {/* OFFERINGS */}

//         <View style={styles.sectionBlock}>
//           <Text style={styles.blockEyebrow}>{t.offerings}</Text>

//           <Pressable
//             style={styles.offeringCard}
//             onPress={() => openTab('Products')}
//           >
//             <View style={styles.offeringIcon}>
//               <Heart size={25} color={C.gold} />
//             </View>

//             <View style={styles.offeringCopy}>
//               <Text style={styles.offeringTitle}>{t.onlineDaan}</Text>
//               <Text style={styles.offeringText}>{t.donateText}</Text>
//             </View>

//             <ChevronRight size={21} color={C.gold} />
//           </Pressable>

//           <Pressable
//             style={styles.offeringCard}
//             onPress={() => openTab('Products')}
//           >
//             <View style={styles.offeringIcon}>
//               <ShoppingBag size={25} color={C.gold} />
//             </View>

//             <View style={styles.offeringCopy}>
//               <Text style={styles.offeringTitle}>{t.products}</Text>
//               <Text style={styles.offeringText}>{t.productsText}</Text>
//             </View>

//             <ChevronRight size={21} color={C.gold} />
//           </Pressable>
//         </View>

//         {/* API STATES */}

//         {loading && (
//           <View style={styles.loading}>
//             <ActivityIndicator color={C.orange} size="small" />
//             <Text style={styles.loadingText}>{t.loading}</Text>
//           </View>
//         )}

//         {!!error && (
//           <Pressable style={styles.retry} onPress={loadPoojas}>
//             <Text style={styles.retryText}>
//               {error} · {t.retry}
//             </Text>
//           </Pressable>
//         )}

//         {!loading && !error && poojas.length === 0 && (
//           <Text style={styles.empty}>{t.empty}</Text>
//         )}

//         {/* FOOTER */}

//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>
//           <Text style={styles.footerBrand}>PUNYAKALP</Text>
//           <Text style={styles.footerText}>
//             A journey towards divine blessings
//           </Text>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: C.cream,
//   },

//   scrollContent: {
//     paddingBottom: 25,
//   },

//   // HEADER

//   topArea: {
//     backgroundColor: C.dark,
//     paddingBottom: 12,
//     borderBottomLeftRadius: 28,
//     borderBottomRightRadius: 28,
//     overflow: 'hidden',
//   },

//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 19,
//     paddingTop: 13,
//     paddingBottom: 19,
//     gap: 11,
//   },

//   headerText: {
//     flex: 1,
//   },

//   greeting: {
//     color: C.cream,
//     fontSize: 25,
//     lineHeight: 32,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.5,
//   },

//   subtitle: {
//     color: '#E7C9B5',
//     fontSize: 14,
//     fontWeight: '500',
//     marginTop: 5,
//     letterSpacing: 0.2,
//   },

//   headerAction: {
//     width: 44,
//     height: 44,
//     borderRadius: 23,
//     borderWidth: 1.2,
//     borderColor: 'rgba(245,224,204,0.55)',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   // SEARCH

//   searchBox: {
//     marginHorizontal: 17,
//     height: 53,
//     borderRadius: 16,
//     borderWidth: 1.4,
//     borderColor: C.gold,
//     backgroundColor: '#6D2415',
//     flexDirection: 'row',
//     alignItems: 'center',
//     paddingHorizontal: 16,
//     gap: 11,
//   },

//   searchText: {
//     flex: 1,
//     color: '#E9CBAA',
//     fontSize: 14,
//     fontWeight: '500',
//   },

//   // CATEGORIES

//   categoryRow: {
//     paddingHorizontal: 15,
//     paddingTop: 19,
//     gap: 13,
//   },

//   category: {
//     width: 68,
//     alignItems: 'center',
//     gap: 6,
//   },

//   categoryIcon: {
//     width: 43,
//     height: 39,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   categoryIconActive: {
//     backgroundColor: 'rgba(200,150,12,0.13)',
//     borderRadius: 13,
//   },

//   categoryText: {
//     color: '#D8BCA8',
//     fontSize: 12,
//     fontWeight: '700',
//     letterSpacing: 0.1,
//   },

//   categoryTextActive: {
//     color: C.cream,
//     fontWeight: '900',
//   },

//   categoryUnderline: {
//     width: 35,
//     height: 3,
//     borderRadius: 3,
//     backgroundColor: C.gold,
//     marginTop: 3,
//   },

//   categorySpacer: {
//     height: 6,
//   },

//   // FESTIVAL

//   festival: {
//     marginHorizontal: 16,
//     marginTop: 21,
//     paddingHorizontal: 18,
//     paddingTop: 21,
//     paddingBottom: 23,
//     alignItems: 'center',
//     backgroundColor: C.primary,
//     borderRadius: 23,
//     borderWidth: 1,
//     borderColor: 'rgba(200,150,12,0.55)',
//   },

//   festivalTopLine: {
//     width: '100%',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//   },

//   rule: {
//     flex: 1,
//     height: 1,
//     backgroundColor: 'rgba(200,150,12,0.65)',
//   },

//   festivalDate: {
//     color: '#F3D49A',
//     fontSize: 11,
//     letterSpacing: 1.5,
//     fontWeight: '900',
//   },

//   festivalTitle: {
//     color: '#FFD98B',
//     fontSize: 30,
//     lineHeight: 39,
//     textAlign: 'center',
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.6,
//     marginTop: 17,
//     textShadowColor: '#3D0C02',
//     textShadowRadius: 2,
//     textShadowOffset: { width: 1, height: 2 },
//   },

//   countdown: {
//     color: C.cream,
//     fontSize: 14,
//     fontWeight: '600',
//     marginTop: 13,
//     textAlign: 'center',
//   },

//   lightButton: {
//     backgroundColor: C.cream,
//     borderRadius: 30,
//     borderWidth: 2,
//     borderColor: C.gold,
//     paddingHorizontal: 22,
//     paddingVertical: 13,
//     marginTop: 18,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//   },

//   lightButtonText: {
//     color: C.dark,
//     fontSize: 15,
//     fontWeight: '900',
//   },

//   // FEATURED TITLE

//   sectionTitleRow: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//     marginHorizontal: 17,
//     marginTop: 27,
//     marginBottom: 17,
//   },

//   sectionTitle: {
//     color: C.orange,
//     fontSize: 21,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.4,
//   },

//   // FEATURE CARD

//   featureCard: {
//     marginHorizontal: 17,
//     backgroundColor: C.card,
//     borderRadius: 21,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: C.gold,
//     elevation: 4,
//     shadowColor: C.dark,
//     shadowOpacity: 0.12,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//   },

//   featureImage: {
//     width: '100%',
//     height: 235,
//     backgroundColor: C.pale,
//   },

//   featureFallback: {
//     height: 235,
//     backgroundColor: C.pale,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 12,
//   },

//   fallbackText: {
//     color: C.primary,
//     fontSize: 12,
//     fontWeight: '900',
//     letterSpacing: 2,
//   },

//   featureContent: {
//     paddingHorizontal: 17,
//     paddingVertical: 17,
//   },

//   featurePill: {
//     alignSelf: 'flex-start',
//     backgroundColor: C.primary,
//     borderRadius: 20,
//     paddingHorizontal: 12,
//     paddingVertical: 7,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 6,
//   },

//   featurePillText: {
//     color: C.cream,
//     fontSize: 12,
//     fontWeight: '900',
//     letterSpacing: 0.1,
//   },

//   featureName: {
//     color: C.dark,
//     fontSize: 22,
//     lineHeight: 29,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.45,
//     marginTop: 14,
//   },

//   featureDescription: {
//     color: C.muted,
//     fontSize: 14,
//     lineHeight: 21,
//     fontWeight: '500',
//     marginTop: 8,
//   },

//   featureFooter: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     paddingTop: 16,
//     marginTop: 17,
//     gap: 10,
//   },

//   startLabel: {
//     color: C.muted,
//     fontSize: 13,
//     fontWeight: '600',
//   },

//   price: {
//     color: C.primary,
//     fontSize: 27,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     marginTop: 3,
//   },

//   bookButton: {
//     backgroundColor: '#F4D17E',
//     borderRadius: 28,
//     paddingHorizontal: 17,
//     paddingVertical: 13,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },

//   bookText: {
//     color: C.dark,
//     fontSize: 14,
//     fontWeight: '900',
//   },

//   // QUICK SERVICES

//   quickGrid: {
//     flexDirection: 'row',
//     marginHorizontal: 17,
//     marginTop: 18,
//     gap: 12,
//   },

//   quickCard: {
//     borderRadius: 19,
//     padding: 14,
//     borderWidth: 1,
//     borderColor: 'rgba(200,150,12,0.45)',
//     overflow: 'hidden',
//   },

//   darshanCard: {
//     flex: 1,
//     minHeight: 235,
//     backgroundColor: C.dark,
//     justifyContent: 'space-between',
//   },

//   quickColumn: {
//     flex: 1,
//     gap: 12,
//   },

//   chadhawaCard: {
//     flex: 1,
//     minHeight: 110,
//     backgroundColor: C.orange,
//     justifyContent: 'space-between',
//   },

//   alarmCard: {
//     flex: 1,
//     minHeight: 110,
//     backgroundColor: C.primary,
//     justifyContent: 'space-between',
//   },

//   quickHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     flexWrap: 'wrap',
//     gap: 5,
//   },

//   quickHeading: {
//     color: C.cream,
//     fontSize: 14,
//     fontWeight: '900',
//     letterSpacing: 0.7,
//   },

//   liveBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//     backgroundColor: 'rgba(0,0,0,0.25)',
//     paddingHorizontal: 8,
//     paddingVertical: 5,
//     borderRadius: 13,
//   },

//   liveDot: {
//     width: 7,
//     height: 7,
//     borderRadius: 4,
//     backgroundColor: '#42C878',
//   },

//   liveBadgeText: {
//     color: C.white,
//     fontSize: 10,
//     fontWeight: '900',
//   },

//   quickIllustration: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 13,
//   },

//   quickCaption: {
//     color: C.cream,
//     fontSize: 17,
//     fontWeight: '900',
//     letterSpacing: -0.2,
//   },

//   quickDescription: {
//     color: '#F7E1D0',
//     fontSize: 12,
//     fontWeight: '500',
//     marginTop: 5,
//     lineHeight: 18,
//   },

//   // SMALL TILES

//   tileRow: {
//     flexDirection: 'row',
//     marginHorizontal: 17,
//     marginTop: 12,
//     gap: 12,
//   },

//   smallTile: {
//     flex: 1,
//     backgroundColor: '#F5E0CC',
//     minHeight: 105,
//     borderRadius: 17,
//     borderWidth: 1,
//     borderColor: C.border,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 9,
//   },

//   tileTitle: {
//     color: C.dark,
//     fontWeight: '900',
//     fontSize: 13,
//     letterSpacing: 0.5,
//   },

//   // ABOUT

//   infoCard: {
//     margin: 17,
//     marginTop: 23,
//     backgroundColor: '#F5E0CC',
//     borderRadius: 21,
//     borderWidth: 1,
//     borderColor: C.border,
//     padding: 18,
//   },

//   infoIcon: {
//     width: 49,
//     height: 49,
//     borderRadius: 16,
//     backgroundColor: C.cream,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   infoTitle: {
//     color: C.dark,
//     fontSize: 21,
//     lineHeight: 28,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.4,
//     marginTop: 14,
//   },

//   infoText: {
//     color: C.muted,
//     fontSize: 14,
//     lineHeight: 22,
//     fontWeight: '500',
//     marginTop: 8,
//   },

//   infoDivider: {
//     height: 1,
//     backgroundColor: C.border,
//     marginVertical: 16,
//   },

//   aartiRow: {
//     flexDirection: 'row',
//     gap: 10,
//   },

//   aartiItem: {
//     flex: 1,
//     backgroundColor: C.cream,
//     borderRadius: 13,
//     padding: 12,
//     gap: 6,
//   },

//   aartiLabel: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '600',
//   },

//   aartiTime: {
//     color: C.dark,
//     fontWeight: '900',
//     fontSize: 16,
//   },

//   // OFFERINGS

//   sectionBlock: {
//     marginHorizontal: 17,
//     marginTop: 5,
//   },

//   blockEyebrow: {
//     color: C.orange,
//     fontSize: 15,
//     fontWeight: '900',
//     letterSpacing: 0.5,
//     marginBottom: 13,
//   },

//   offeringCard: {
//     backgroundColor: C.card,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 16,
//     padding: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     marginBottom: 11,
//   },

//   offeringIcon: {
//     width: 46,
//     height: 46,
//     borderRadius: 14,
//     backgroundColor: C.pale,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   offeringCopy: {
//     flex: 1,
//   },

//   offeringTitle: {
//     color: C.dark,
//     fontWeight: '900',
//     fontSize: 15,
//     letterSpacing: -0.2,
//   },

//   offeringText: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '500',
//     marginTop: 5,
//     lineHeight: 18,
//   },

//   // API STATES

//   loading: {
//     alignItems: 'center',
//     paddingVertical: 22,
//     gap: 9,
//   },

//   loadingText: {
//     color: C.muted,
//     fontSize: 13,
//     fontWeight: '600',
//   },

//   retry: {
//     margin: 17,
//     padding: 14,
//     backgroundColor: '#FDE8E5',
//     borderRadius: 13,
//   },

//   retryText: {
//     color: C.primary,
//     textAlign: 'center',
//     fontSize: 13,
//     fontWeight: '700',
//   },

//   empty: {
//     textAlign: 'center',
//     color: C.muted,
//     padding: 20,
//     fontSize: 13,
//     fontWeight: '600',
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

// import React, { useCallback, useEffect, useState } from 'react';
// import {
//   ActivityIndicator,
//   Image,
//   Pressable,
//   RefreshControl,
//   ScrollView,
//   StatusBar,
//   StyleSheet,
//   Text,
//   View,
//   useWindowDimensions,
// } from 'react-native';
// import { SafeAreaView } from 'react-native-safe-area-context';
// import { useNavigation } from '@react-navigation/native';
// import {
//   Bell,
//   // UserRound,
//   Menu,
//   Grid2X2,
//   Flame,
//   ShoppingBag,
//   Landmark,
//   ChevronRight,
//   Flower2,
//   Heart,
//   Eye,
//   AlarmClock,
//   Crown,
// } from 'lucide-react-native';

// import type { Language } from '../../types/auth.types';
// import { getHomePoojas, type HomePooja } from '../../services/home.service';

// const logo = require('../../assets/images/punyakal-logo.jpeg');

// type Props = { language: Language };

// const C = {
//   primary: '#8B1A1A',
//   dark: '#3D0C02',
//   orange: '#E8620A',
//   gold: '#C8960C',
//   cream: '#FFF9F5',
//   card: '#FFFBF7',
//   pale: '#F5E0CC',
//   text: '#3D0C02',
//   muted: '#80675B',
//   border: 'rgba(61,12,2,0.14)',
//   white: '#FFFFFF',
// };

// const translations = {
//   en: {
//     all: 'All',
//     pooja: 'Puja',
//     vipPooja: 'VIP Pooja',
//     chadhawa: 'Chadhawa',
//     darshan: 'Darshan',
//     festivalDate: '20TH NOVEMBER',
//     festival: 'Dev Uthani Ekadashi',
//     countdown: 'Dev Uthani is coming soon',
//     light: '🪔 Light it up',
//     book: 'Book now',
//     loading: 'Loading sacred poojas...',
//     empty: 'No upcoming poojas available right now.',
//     retry: 'Try again',
//     live: 'LIVE',
//     alarm: 'ALARM',
//     alarmText: 'Wake up to aarti',
//     about: 'A sacred experience, closer to home',
//     aboutText:
//       'Explore poojas, offer your devotion and stay connected with temple traditions.',
//     liveTitle: 'Live Darshan',
//     liveText: 'Feel connected with the divine every day.',
//     offerings: 'Explore devotional services',
//     onlineDaan: 'Online Daan',
//     donateText: 'Contribute to sacred temple activities.',
//     products: 'Puja Essentials',
//     productsText: 'Discover devotional essentials for your home.',
//   },
//   mr: {
//     all: 'सर्व',
//     pooja: 'पूजा',
//     vipPooja: 'वीआईपी पूजा',
//     chadhawa: 'चढावा',
//     darshan: 'दर्शन',
//     festivalDate: '२० नोव्हेंबर',
//     festival: 'देवउठनी एकादशी',
//     countdown: 'देवउठनी एकादशी लवकरच',
//     light: '🪔 दिवा लावा',
//     book: 'आता बुक करा',
//     loading: 'पूजा लोड होत आहेत...',
//     empty: 'सध्या आगामी पूजा उपलब्ध नाहीत.',
//     retry: 'पुन्हा प्रयत्न करा',
//     live: 'थेट',
//     alarm: 'आरती अलार्म',
//     alarmText: 'आरतीसाठी जागे व्हा',
//     about: 'पवित्र अनुभव आता घराजवळ',
//     aboutText: 'पूजा पहा, भक्ती अर्पण करा आणि मंदिर परंपरांशी जोडलेले राहा.',
//     liveTitle: 'थेट दर्शन',
//     liveText: 'दररोज दैवी दर्शनाचा अनुभव घ्या.',
//     offerings: 'भक्ती सेवा',
//     onlineDaan: 'ऑनलाइन दान',
//     donateText: 'मंदिराच्या पवित्र कार्यात योगदान द्या.',
//     products: 'पूजा साहित्य',
//     productsText: 'घरासाठी भक्ती साहित्य पहा.',
//   },
//   hi: {
//     all: 'सभी',
//     pooja: 'पूजा',
//     vipPooja: 'वीआईपी पूजा',
//     chadhawa: 'चढ़ावा',
//     darshan: 'दर्शन',
//     festivalDate: '20 नवंबर',
//     festival: 'देवउठनी एकादशी',
//     countdown: 'देवउठनी एकादशी जल्द आ रही है',
//     light: '🪔 दीप जलाएं',
//     book: 'अभी बुक करें',
//     loading: 'पूजाएं लोड हो रही हैं...',
//     empty: 'अभी कोई आगामी पूजा उपलब्ध नहीं है।',
//     retry: 'फिर कोशिश करें',
//     live: 'लाइव',
//     alarm: 'आरती अलार्म',
//     alarmText: 'आरती के लिए जागें',
//     about: 'पवित्र अनुभव अब आपके करीब',
//     aboutText:
//       'पूजाएं देखें, भक्ति अर्पित करें और मंदिर परंपराओं से जुड़े रहें।',
//     liveTitle: 'लाइव दर्शन',
//     liveText: 'हर दिन दिव्य दर्शन से जुड़ें।',
//     offerings: 'भक्ति सेवाएं',
//     onlineDaan: 'ऑनलाइन दान',
//     donateText: 'मंदिर के पवित्र कार्यों में योगदान दें।',
//     products: 'पूजा सामग्री',
//     productsText: 'घर के लिए पूजा सामग्री देखें।',
//   },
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

// const getToday = (language: Language) => {
//   const lang = (DAYS as any)[language] ? language : 'en';
//   const now = new Date();

//   return {
//     day: (DAYS as any)[lang][now.getDay()] as string,
//     date: `${now.getDate()} ${
//       (MONTHS as any)[lang][now.getMonth()]
//     } ${now.getFullYear()}`,
//   };
// };

// export default function HomeScreen({ language }: Props) {
//   const navigation = useNavigation<any>();
//   const { width } = useWindowDimensions();

//   const t = translations[language] || translations.en;

//   const [poojas, setPoojas] = useState<HomePooja[]>([]);
//   const [loading, setLoading] = useState(true);
//   const [refreshing, setRefreshing] = useState(false);
//   const [error, setError] = useState('');

//   const compact = width < 360;

//   const today = getToday(language);

//   const loadPoojas = useCallback(async () => {
//     try {
//       setError('');
//       const data = await getHomePoojas();
//       setPoojas(Array.isArray(data) ? data : []);
//     } catch (err: any) {
//       console.log('Home pooja API error:', err?.response?.data || err);
//       setError(
//         err?.response?.data?.message ||
//           'Unable to load poojas. Please check your connection.',
//       );
//     } finally {
//       setLoading(false);
//       setRefreshing(false);
//     }
//   }, []);

//   useEffect(() => {
//     loadPoojas();
//   }, [loadPoojas]);

//   const openTab = (name: string) => navigation.navigate(name);

//   const featured = poojas[0];

//   const categories = [
//     { label: t.all, icon: Grid2X2, route: 'Home' },
//     { label: t.pooja, icon: Flame, route: 'Pooja' },
//     { label: t.chadhawa, icon: ShoppingBag, route: 'ChadhavaPoojaList' },
//     { label: t.darshan, icon: Landmark, route: 'Darshan' },
//     { label: t.vipPooja, icon: Crown, route: 'VipPoojaList' },
//   ];

//   return (
//     <SafeAreaView style={styles.safe} edges={['top']}>
//       <StatusBar barStyle="light-content" />

//       <ScrollView
//         showsVerticalScrollIndicator={false}
//         contentContainerStyle={styles.scrollContent}
//         refreshControl={
//           <RefreshControl
//             refreshing={refreshing}
//             onRefresh={() => {
//               setRefreshing(true);
//               loadPoojas();
//             }}
//             tintColor={C.gold}
//             colors={[C.orange]}
//           />
//         }
//       >
//         {/* HEADER */}

//         <View style={styles.topArea}>
//           <View style={styles.header}>
//             <View style={styles.brandRow}>
//               <View style={styles.logoWrap}>
//                 <Image source={logo} style={styles.logo} resizeMode="contain" />
//               </View>

//               <View style={styles.dateBlock}>
//                 <Text style={styles.dayText} numberOfLines={1}>
//                   {today.day}
//                 </Text>
//                 <Text style={styles.dateText} numberOfLines={1}>
//                   {today.date}
//                 </Text>
//               </View>
//             </View>

//             <View style={styles.actions}>
//               {/* <Pressable
//                 style={styles.headerAction}
//                 onPress={() => openTab('Profile')}
//               >
//                 <UserRound size={21} color={C.cream} />
//               </Pressable> */}

//               <Pressable
//                 style={styles.headerAction}
//                 onPress={() => openTab('Menu')}
//               >
//                 <Menu size={22} color={C.cream} />
//               </Pressable>
//             </View>
//           </View>

//           {/* CATEGORIES */}

//           <ScrollView
//             horizontal
//             showsHorizontalScrollIndicator={false}
//             contentContainerStyle={styles.categoryRow}
//           >
//             {categories.map((item, index) => {
//               const Icon = item.icon;

//               return (
//                 <Pressable
//                   key={item.route}
//                   style={styles.category}
//                   onPress={() => {
//                     if (
//                       item.route === 'VipPoojaList' ||
//                       item.route === 'ChadhavaPoojaList' ||
//                       item.route === 'Darshan'
//                     ) {
//                       navigation.navigate('Pooja', {
//                         screen: item.route,
//                       });
//                       return;
//                     }

//                     openTab(item.route);
//                   }}
//                 >
//                   <View
//                     style={[
//                       styles.categoryIcon,
//                       index === 0 && styles.categoryIconActive,
//                     ]}
//                   >
//                     <Icon
//                       size={23}
//                       color={index === 0 ? C.gold : '#E6C8B1'}
//                       strokeWidth={2}
//                     />
//                   </View>

//                   <Text
//                     style={[
//                       styles.categoryText,
//                       index === 0 && styles.categoryTextActive,
//                     ]}
//                   >
//                     {item.label}
//                   </Text>

//                   {index === 0 ? (
//                     <View style={styles.categoryUnderline} />
//                   ) : (
//                     <View style={styles.categorySpacer} />
//                   )}
//                 </Pressable>
//               );
//             })}
//           </ScrollView>
//         </View>

//         {/* FESTIVAL SECTION */}

//         <View style={styles.festival}>
//           <View style={styles.festivalTopLine}>
//             <View style={styles.rule} />
//             <Text style={styles.festivalDate}>✦ {t.festivalDate} ✦</Text>
//             <View style={styles.rule} />
//           </View>

//           <Text style={[styles.festivalTitle, compact && { fontSize: 25 }]}>
//             {t.festival}
//           </Text>

//           <Text style={styles.countdown}>{t.countdown}</Text>

//           <Pressable
//             style={styles.lightButton}
//             onPress={() => openTab('Pooja')}
//           >
//             <Text style={styles.lightButtonText}>{t.light}</Text>
//             <ChevronRight size={18} color={C.dark} />
//           </Pressable>
//         </View>

//         {/* FEATURED CARD */}

//         <Pressable style={styles.featureCard} onPress={() => openTab('Pooja')}>
//           {featured?.image ? (
//             <Image
//               source={{ uri: featured.image }}
//               style={styles.featureImage}
//               resizeMode="cover"
//             />
//           ) : (
//             <View style={styles.featureFallback}>
//               <Flower2 size={58} color={C.gold} />
//               <Text style={styles.fallbackText}>
//                 PUNYAKALP · DIVINE SERVICES
//               </Text>
//             </View>
//           )}

//           <View style={styles.featureContent}>
//             <Text style={styles.featureName} numberOfLines={3}>
//               {featured?.name || 'Sacred Pooja at Divine Temples'}
//             </Text>

//             <Text style={styles.featureDescription} numberOfLines={2}>
//               {featured?.date ||
//                 'Choose a sacred ritual and receive divine blessings.'}
//             </Text>

//             <View style={styles.featureFooter}>
//               <View style={styles.bookButton}>
//                 <Text style={styles.bookText}>{t.book}</Text>
//                 <ChevronRight size={19} color={C.dark} />
//               </View>
//             </View>
//           </View>
//         </Pressable>

//         {/* QUICK SERVICES */}

//         <View style={styles.quickGrid}>
//           <Pressable
//             style={[styles.quickCard, styles.darshanCard]}
//             onPress={() => openTab('Darshan')}
//           >
//             <View style={styles.quickHeader}>
//               <Text style={styles.quickHeading}>{t.darshan}</Text>

//               <View style={styles.liveBadge}>
//                 <View style={styles.liveDot} />
//                 <Text style={styles.liveBadgeText}>{t.live}</Text>
//               </View>
//             </View>

//             <View style={styles.quickIllustration}>
//               <Eye size={58} color={C.gold} strokeWidth={1.5} />
//             </View>

//             <Text style={styles.quickCaption}>{t.liveTitle}</Text>

//             <Text style={styles.quickDescription}>{t.liveText}</Text>
//           </Pressable>

//           <View style={styles.quickColumn}>
//             <Pressable
//               style={[styles.quickCard, styles.chadhawaCard]}
//               onPress={() => openTab('Chadhawa')}
//             >
//               <Text style={styles.quickHeading}>{t.chadhawa}</Text>

//               <Flower2 size={42} color={C.cream} strokeWidth={1.5} />

//               <Text style={styles.quickDescription}>Offer sacred items</Text>
//             </Pressable>

//             <Pressable
//               style={[styles.quickCard, styles.alarmCard]}
//               onPress={() => openTab('Reports')}
//             >
//               <Text style={styles.quickHeading}>{t.alarm}</Text>

//               <AlarmClock size={40} color={C.cream} strokeWidth={1.5} />

//               <Text style={styles.quickDescription}>{t.alarmText}</Text>
//             </Pressable>
//           </View>
//         </View>

//         {/* ABOUT SECTION */}

//         <View style={styles.infoCard}>
//           <View style={styles.infoIcon}>
//             <Flower2 size={28} color={C.gold} />
//           </View>

//           <Text style={styles.infoTitle}>{t.about}</Text>

//           <Text style={styles.infoText}>{t.aboutText}</Text>

//           <View style={styles.infoDivider} />

//           <View style={styles.aartiRow}>
//             <View style={styles.aartiItem}>
//               <Flame size={19} color={C.orange} />

//               <Text style={styles.aartiLabel}>Morning Aarti</Text>

//               <Text style={styles.aartiTime}>6:00 AM</Text>
//             </View>

//             <View style={styles.aartiItem}>
//               <Bell size={19} color={C.orange} />

//               <Text style={styles.aartiLabel}>Evening Aarti</Text>

//               <Text style={styles.aartiTime}>7:00 PM</Text>
//             </View>
//           </View>
//         </View>

//         {/* OFFERINGS */}

//         <View style={styles.sectionBlock}>
//           <Text style={styles.blockEyebrow}>{t.offerings}</Text>

//           <Pressable
//             style={styles.offeringCard}
//             onPress={() => openTab('Products')}
//           >
//             <View style={styles.offeringIcon}>
//               <Heart size={25} color={C.gold} />
//             </View>

//             <View style={styles.offeringCopy}>
//               <Text style={styles.offeringTitle}>{t.onlineDaan}</Text>
//               <Text style={styles.offeringText}>{t.donateText}</Text>
//             </View>

//             <ChevronRight size={21} color={C.gold} />
//           </Pressable>

//           <Pressable
//             style={styles.offeringCard}
//             onPress={() => openTab('Products')}
//           >
//             <View style={styles.offeringIcon}>
//               <ShoppingBag size={25} color={C.gold} />
//             </View>

//             <View style={styles.offeringCopy}>
//               <Text style={styles.offeringTitle}>{t.products}</Text>
//               <Text style={styles.offeringText}>{t.productsText}</Text>
//             </View>

//             <ChevronRight size={21} color={C.gold} />
//           </Pressable>
//         </View>

//         {/* API STATES */}

//         {loading && (
//           <View style={styles.loading}>
//             <ActivityIndicator color={C.orange} size="small" />
//             <Text style={styles.loadingText}>{t.loading}</Text>
//           </View>
//         )}

//         {!!error && (
//           <Pressable style={styles.retry} onPress={loadPoojas}>
//             <Text style={styles.retryText}>
//               {error} · {t.retry}
//             </Text>
//           </Pressable>
//         )}

//         {!loading && !error && poojas.length === 0 && (
//           <Text style={styles.empty}>{t.empty}</Text>
//         )}

//         {/* FOOTER */}

//         <View style={styles.footer}>
//           <Text style={styles.footerOm}>ॐ</Text>
//           <Text style={styles.footerBrand}>PUNYAKALP</Text>
//           <Text style={styles.footerText}>
//             A journey towards divine blessings
//           </Text>
//         </View>
//       </ScrollView>
//     </SafeAreaView>
//   );
// }

// const styles = StyleSheet.create({
//   safe: {
//     flex: 1,
//     backgroundColor: C.dark,
//   },

//   scrollContent: {
//     paddingBottom: 25,
//     backgroundColor: C.cream,
//   },

//   // HEADER

//   topArea: {
//     backgroundColor: C.dark,
//     paddingBottom: 12,
//     borderBottomLeftRadius: 28,
//     borderBottomRightRadius: 28,
//     overflow: 'hidden',
//   },

//   header: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     justifyContent: 'space-between',
//     paddingHorizontal: 17,
//     paddingTop: 14,
//     paddingBottom: 6,
//     gap: 10,
//   },

//   brandRow: {
//     flex: 1,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//   },

//   logoWrap: {
//     width: 60,
//     height: 60,
//     borderRadius: 30,
//     backgroundColor: C.cream,
//     borderWidth: 2,
//     borderColor: C.gold,
//     alignItems: 'center',
//     justifyContent: 'center',
//     overflow: 'hidden',
//     padding: 4,
//   },

//   logo: {
//     width: '100%',
//     height: '100%',
//   },

//   dateBlock: {
//     flex: 1,
//     justifyContent: 'center',
//   },

//   dayText: {
//     color: '#FFD98B',
//     fontSize: 18,
//     lineHeight: 24,
//     fontWeight: '800',
//     letterSpacing: 0.2,
//   },

//   dateText: {
//     color: '#E7C9B5',
//     fontSize: 13,
//     lineHeight: 18,
//     fontWeight: '500',
//     marginTop: 2,
//     letterSpacing: 0.2,
//   },

//   actions: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 10,
//   },

//   headerAction: {
//     width: 42,
//     height: 42,
//     borderRadius: 21,
//     borderWidth: 1.2,
//     borderColor: 'rgba(245,224,204,0.55)',
//     backgroundColor: 'rgba(255,255,255,0.06)',
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   // CATEGORIES

//   categoryRow: {
//     paddingHorizontal: 15,
//     paddingTop: 16,
//     gap: 13,
//   },

//   category: {
//     width: 68,
//     alignItems: 'center',
//     gap: 6,
//   },

//   categoryIcon: {
//     width: 43,
//     height: 39,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   categoryIconActive: {
//     backgroundColor: 'rgba(200,150,12,0.13)',
//     borderRadius: 13,
//   },

//   categoryText: {
//     color: '#D8BCA8',
//     fontSize: 12,
//     fontWeight: '700',
//     letterSpacing: 0.1,
//   },

//   categoryTextActive: {
//     color: C.cream,
//     fontWeight: '900',
//   },

//   categoryUnderline: {
//     width: 35,
//     height: 3,
//     borderRadius: 3,
//     backgroundColor: C.gold,
//     marginTop: 3,
//   },

//   categorySpacer: {
//     height: 6,
//   },

//   // FESTIVAL

//   festival: {
//     marginHorizontal: 16,
//     marginTop: 21,
//     paddingHorizontal: 18,
//     paddingTop: 21,
//     paddingBottom: 23,
//     alignItems: 'center',
//     backgroundColor: C.primary,
//     borderRadius: 23,
//     borderWidth: 1,
//     borderColor: 'rgba(200,150,12,0.55)',
//   },

//   festivalTopLine: {
//     width: '100%',
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 9,
//   },

//   rule: {
//     flex: 1,
//     height: 1,
//     backgroundColor: 'rgba(200,150,12,0.65)',
//   },

//   festivalDate: {
//     color: '#F3D49A',
//     fontSize: 11,
//     letterSpacing: 1.5,
//     fontWeight: '900',
//   },

//   festivalTitle: {
//     color: '#FFD98B',
//     fontSize: 30,
//     lineHeight: 39,
//     textAlign: 'center',
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.6,
//     marginTop: 17,
//     textShadowColor: '#3D0C02',
//     textShadowRadius: 2,
//     textShadowOffset: { width: 1, height: 2 },
//   },

//   countdown: {
//     color: C.cream,
//     fontSize: 14,
//     fontWeight: '600',
//     marginTop: 13,
//     textAlign: 'center',
//   },

//   lightButton: {
//     backgroundColor: C.cream,
//     borderRadius: 30,
//     borderWidth: 2,
//     borderColor: C.gold,
//     paddingHorizontal: 22,
//     paddingVertical: 13,
//     marginTop: 18,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 7,
//   },

//   lightButtonText: {
//     color: C.dark,
//     fontSize: 15,
//     fontWeight: '900',
//   },

//   // FEATURE CARD

//   featureCard: {
//     marginHorizontal: 17,
//     marginTop: 22,
//     backgroundColor: C.card,
//     borderRadius: 21,
//     overflow: 'hidden',
//     borderWidth: 1,
//     borderColor: C.gold,
//     elevation: 4,
//     shadowColor: C.dark,
//     shadowOpacity: 0.12,
//     shadowRadius: 8,
//     shadowOffset: { width: 0, height: 3 },
//   },

//   featureImage: {
//     width: '100%',
//     height: 235,
//     backgroundColor: C.pale,
//   },

//   featureFallback: {
//     height: 235,
//     backgroundColor: C.pale,
//     alignItems: 'center',
//     justifyContent: 'center',
//     gap: 12,
//   },

//   fallbackText: {
//     color: C.primary,
//     fontSize: 12,
//     fontWeight: '900',
//     letterSpacing: 2,
//   },

//   featureContent: {
//     paddingHorizontal: 17,
//     paddingVertical: 17,
//   },

//   featureName: {
//     color: C.dark,
//     fontSize: 22,
//     lineHeight: 29,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.45,
//   },

//   featureDescription: {
//     color: C.muted,
//     fontSize: 14,
//     lineHeight: 21,
//     fontWeight: '500',
//     marginTop: 8,
//   },

//   featureFooter: {
//     flexDirection: 'row',
//     justifyContent: 'flex-end',
//     alignItems: 'center',
//     borderTopWidth: 1,
//     borderTopColor: C.border,
//     paddingTop: 16,
//     marginTop: 17,
//     gap: 10,
//   },

//   bookButton: {
//     backgroundColor: '#F4D17E',
//     borderRadius: 28,
//     paddingHorizontal: 17,
//     paddingVertical: 13,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 4,
//   },

//   bookText: {
//     color: C.dark,
//     fontSize: 14,
//     fontWeight: '900',
//   },

//   // QUICK SERVICES

//   quickGrid: {
//     flexDirection: 'row',
//     marginHorizontal: 17,
//     marginTop: 18,
//     gap: 12,
//   },

//   quickCard: {
//     borderRadius: 19,
//     padding: 14,
//     borderWidth: 1,
//     borderColor: 'rgba(200,150,12,0.45)',
//     overflow: 'hidden',
//   },

//   darshanCard: {
//     flex: 1,
//     minHeight: 235,
//     backgroundColor: C.dark,
//     justifyContent: 'space-between',
//   },

//   quickColumn: {
//     flex: 1,
//     gap: 12,
//   },

//   chadhawaCard: {
//     flex: 1,
//     minHeight: 110,
//     backgroundColor: C.orange,
//     justifyContent: 'space-between',
//   },

//   alarmCard: {
//     flex: 1,
//     minHeight: 110,
//     backgroundColor: C.primary,
//     justifyContent: 'space-between',
//   },

//   quickHeader: {
//     flexDirection: 'row',
//     justifyContent: 'space-between',
//     alignItems: 'center',
//     flexWrap: 'wrap',
//     gap: 5,
//   },

//   quickHeading: {
//     color: C.cream,
//     fontSize: 14,
//     fontWeight: '900',
//     letterSpacing: 0.7,
//   },

//   liveBadge: {
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 5,
//     backgroundColor: 'rgba(0,0,0,0.25)',
//     paddingHorizontal: 8,
//     paddingVertical: 5,
//     borderRadius: 13,
//   },

//   liveDot: {
//     width: 7,
//     height: 7,
//     borderRadius: 4,
//     backgroundColor: '#42C878',
//   },

//   liveBadgeText: {
//     color: C.white,
//     fontSize: 10,
//     fontWeight: '900',
//   },

//   quickIllustration: {
//     flex: 1,
//     alignItems: 'center',
//     justifyContent: 'center',
//     paddingVertical: 13,
//   },

//   quickCaption: {
//     color: C.cream,
//     fontSize: 17,
//     fontWeight: '900',
//     letterSpacing: -0.2,
//   },

//   quickDescription: {
//     color: '#F7E1D0',
//     fontSize: 12,
//     fontWeight: '500',
//     marginTop: 5,
//     lineHeight: 18,
//   },

//   // ABOUT

//   infoCard: {
//     margin: 17,
//     marginTop: 23,
//     backgroundColor: '#F5E0CC',
//     borderRadius: 21,
//     borderWidth: 1,
//     borderColor: C.border,
//     padding: 18,
//   },

//   infoIcon: {
//     width: 49,
//     height: 49,
//     borderRadius: 16,
//     backgroundColor: C.cream,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   infoTitle: {
//     color: C.dark,
//     fontSize: 21,
//     lineHeight: 28,
//     fontWeight: '900',
//     fontFamily: 'sans-serif',
//     letterSpacing: -0.4,
//     marginTop: 14,
//   },

//   infoText: {
//     color: C.muted,
//     fontSize: 14,
//     lineHeight: 22,
//     fontWeight: '500',
//     marginTop: 8,
//   },

//   infoDivider: {
//     height: 1,
//     backgroundColor: C.border,
//     marginVertical: 16,
//   },

//   aartiRow: {
//     flexDirection: 'row',
//     gap: 10,
//   },

//   aartiItem: {
//     flex: 1,
//     backgroundColor: C.cream,
//     borderRadius: 13,
//     padding: 12,
//     gap: 6,
//   },

//   aartiLabel: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '600',
//   },

//   aartiTime: {
//     color: C.dark,
//     fontWeight: '900',
//     fontSize: 16,
//   },

//   // OFFERINGS

//   sectionBlock: {
//     marginHorizontal: 17,
//     marginTop: 5,
//   },

//   blockEyebrow: {
//     color: C.orange,
//     fontSize: 15,
//     fontWeight: '900',
//     letterSpacing: 0.5,
//     marginBottom: 13,
//   },

//   offeringCard: {
//     backgroundColor: C.card,
//     borderWidth: 1,
//     borderColor: C.border,
//     borderRadius: 16,
//     padding: 14,
//     flexDirection: 'row',
//     alignItems: 'center',
//     gap: 12,
//     marginBottom: 11,
//   },

//   offeringIcon: {
//     width: 46,
//     height: 46,
//     borderRadius: 14,
//     backgroundColor: C.pale,
//     alignItems: 'center',
//     justifyContent: 'center',
//   },

//   offeringCopy: {
//     flex: 1,
//   },

//   offeringTitle: {
//     color: C.dark,
//     fontWeight: '900',
//     fontSize: 15,
//     letterSpacing: -0.2,
//   },

//   offeringText: {
//     color: C.muted,
//     fontSize: 12,
//     fontWeight: '500',
//     marginTop: 5,
//     lineHeight: 18,
//   },

//   // API STATES

//   loading: {
//     alignItems: 'center',
//     paddingVertical: 22,
//     gap: 9,
//   },

//   loadingText: {
//     color: C.muted,
//     fontSize: 13,
//     fontWeight: '600',
//   },

//   retry: {
//     margin: 17,
//     padding: 14,
//     backgroundColor: '#FDE8E5',
//     borderRadius: 13,
//   },

//   retryText: {
//     color: C.primary,
//     textAlign: 'center',
//     fontSize: 13,
//     fontWeight: '700',
//   },

//   empty: {
//     textAlign: 'center',
//     color: C.muted,
//     padding: 20,
//     fontSize: 13,
//     fontWeight: '600',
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

import React, { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  Pressable,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useNavigation } from '@react-navigation/native';
import {
  Bell,
  // UserRound,
  Menu,
  // Grid2X2,
  Flame,
  ShoppingBag,
  Landmark,
  ChevronRight,
  Flower2,
  Heart,
  Eye,
  AlarmClock,
  Crown,
} from 'lucide-react-native';

import type { Language } from '../../types/auth.types';
import { getHomePoojas, type HomePooja } from '../../services/home.service';
import { useNotifications } from '../../context/NotificationContext';
import { useAuth } from '../../context/AuthContext';

const logo = require('../../assets/images/punyakal-logo.jpeg');

type Props = { language: Language };

const C = {
  primary: '#8B1A1A',
  dark: '#3D0C02',
  orange: '#E8620A',
  gold: '#C8960C',
  cream: '#FFF9F5',
  card: '#FFFBF7',
  pale: '#F5E0CC',
  text: '#3D0C02',
  muted: '#80675B',
  border: 'rgba(61,12,2,0.14)',
  white: '#FFFFFF',
};

const translations = {
  en: {
    all: 'All',
    pooja: 'Puja',
    vipPooja: 'VIP Pooja',
    chadhawa: 'Chadhawa',
    darshan: 'Darshan',
    festivalDate: '20TH NOVEMBER',
    festival: 'Dev Uthani Ekadashi',
    countdown: 'Dev Uthani is coming soon',
    light: '🪔 Light it up',
    book: 'Book now',
    loading: 'Loading sacred poojas...',
    empty: 'No upcoming poojas available right now.',
    retry: 'Try again',
    live: 'LIVE',
    alarm: 'ALARM',
    alarmText: 'Wake up to aarti',
    about: 'A sacred experience, closer to home',
    aboutText:
      'Explore poojas, offer your devotion and stay connected with temple traditions.',
    liveTitle: 'Live Darshan',
    liveText: 'Feel connected with the divine every day.',
    offerings: 'Explore devotional services',
    onlineDaan: 'Online Daan',
    donateText: 'Contribute to sacred temple activities.',
    products: 'Puja Essentials',
    productsText: 'Discover devotional essentials for your home.',
  },
  mr: {
    all: 'सर्व',
    pooja: 'पूजा',
    vipPooja: 'वीआईपी पूजा',
    chadhawa: 'चढावा',
    darshan: 'दर्शन',
    festivalDate: '२० नोव्हेंबर',
    festival: 'देवउठनी एकादशी',
    countdown: 'देवउठनी एकादशी लवकरच',
    light: '🪔 दिवा लावा',
    book: 'आता बुक करा',
    loading: 'पूजा लोड होत आहेत...',
    empty: 'सध्या आगामी पूजा उपलब्ध नाहीत.',
    retry: 'पुन्हा प्रयत्न करा',
    live: 'थेट',
    alarm: 'आरती अलार्म',
    alarmText: 'आरतीसाठी जागे व्हा',
    about: 'पवित्र अनुभव आता घराजवळ',
    aboutText: 'पूजा पहा, भक्ती अर्पण करा आणि मंदिर परंपरांशी जोडलेले राहा.',
    liveTitle: 'थेट दर्शन',
    liveText: 'दररोज दैवी दर्शनाचा अनुभव घ्या.',
    offerings: 'भक्ती सेवा',
    onlineDaan: 'ऑनलाइन दान',
    donateText: 'मंदिराच्या पवित्र कार्यात योगदान द्या.',
    products: 'पूजा साहित्य',
    productsText: 'घरासाठी भक्ती साहित्य पहा.',
  },
  hi: {
    all: 'सभी',
    pooja: 'पूजा',
    vipPooja: 'वीआईपी पूजा',
    chadhawa: 'चढ़ावा',
    darshan: 'दर्शन',
    festivalDate: '20 नवंबर',
    festival: 'देवउठनी एकादशी',
    countdown: 'देवउठनी एकादशी जल्द आ रही है',
    light: '🪔 दीप जलाएं',
    book: 'अभी बुक करें',
    loading: 'पूजाएं लोड हो रही हैं...',
    empty: 'अभी कोई आगामी पूजा उपलब्ध नहीं है।',
    retry: 'फिर कोशिश करें',
    live: 'लाइव',
    alarm: 'आरती अलार्म',
    alarmText: 'आरती के लिए जागें',
    about: 'पवित्र अनुभव अब आपके करीब',
    aboutText:
      'पूजाएं देखें, भक्ति अर्पित करें और मंदिर परंपराओं से जुड़े रहें।',
    liveTitle: 'लाइव दर्शन',
    liveText: 'हर दिन दिव्य दर्शन से जुड़ें।',
    offerings: 'भक्ति सेवाएं',
    onlineDaan: 'ऑनलाइन दान',
    donateText: 'मंदिर के पवित्र कार्यों में योगदान दें।',
    products: 'पूजा सामग्री',
    productsText: 'घर के लिए पूजा सामग्री देखें।',
  },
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

const getToday = (language: Language) => {
  const lang = (DAYS as any)[language] ? language : 'en';
  const now = new Date();

  return {
    day: (DAYS as any)[lang][now.getDay()] as string,
    date: `${now.getDate()} ${
      (MONTHS as any)[lang][now.getMonth()]
    } ${now.getFullYear()}`,
  };
};

export default function HomeScreen({ language }: Props) {
  const { isAuthenticated } = useAuth();

  const { unreadCount, refreshNotifications } = useNotifications();
  const navigation = useNavigation<any>();
  const { width } = useWindowDimensions();

  const t = translations[language] || translations.en;

  const [poojas, setPoojas] = useState<HomePooja[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');

  const compact = width < 360;

  const today = getToday(language);

  const loadPoojas = useCallback(async () => {
    try {
      setError('');
      const data = await getHomePoojas();
      setPoojas(Array.isArray(data) ? data : []);
    } catch (err: any) {
      console.log('Home pooja API error:', err?.response?.data || err);
      setError(
        err?.response?.data?.message ||
          'Unable to load poojas. Please check your connection.',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadPoojas();
  }, [loadPoojas]);

  // ============================================
  // NAVIGATION HELPERS
  // ============================================

  // Normal bottom tabs: Home, Pooja, Bookings, Profile
  const openTab = (name: string) => navigation.navigate(name);

  // Always open normal PoojaList (stack purani screen pe nahi atkegi)
  const openPoojaList = () =>
    navigation.navigate('Pooja', { screen: 'PoojaList' });

  // Screens that live INSIDE the Pooja stack
  const openPoojaStackScreen = (
    screen: 'Darshan' | 'ChadhavaPoojaList' | 'VipPoojaList',
  ) =>
    navigation.navigate('Pooja', {
      screen,
      // PoojaList neeche bana rahe, Darshan/VIP/Chadhawa uske upar khule
      initial: false,
    });

  const openNotifications = () => {
    if (!isAuthenticated) {
      navigation.navigate('Auth');
      return;
    }

    navigation.navigate('Notifications');
  };

  const featured = poojas[0];

  const categories = [
    { label: t.pooja, icon: Flame, route: 'Pooja' },
    { label: t.chadhawa, icon: ShoppingBag, route: 'ChadhavaPoojaList' },
    { label: t.darshan, icon: Landmark, route: 'Darshan' },
    { label: t.vipPooja, icon: Crown, route: 'VipPoojaList' },
  ];

  const onCategoryPress = (route: string) => {
    if (route === 'Pooja') {
      openPoojaList();
      return;
    }

    if (
      route === 'VipPoojaList' ||
      route === 'ChadhavaPoojaList' ||
      route === 'Darshan'
    ) {
      openPoojaStackScreen(route);
      return;
    }

    openTab(route);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => {
              setRefreshing(true);
              loadPoojas();
            }}
            tintColor={C.gold}
            colors={[C.orange]}
          />
        }
      >
        {/* HEADER */}

        <View style={styles.topArea}>
          <View style={styles.header}>
            <View style={styles.brandRow}>
              <View style={styles.logoWrap}>
                <Image source={logo} style={styles.logo} resizeMode="contain" />
              </View>

              <View style={styles.dateBlock}>
                <Text style={styles.dayText} numberOfLines={1}>
                  {today.day}
                </Text>
                <Text style={styles.dateText} numberOfLines={1}>
                  {today.date}
                </Text>
              </View>
            </View>

            <View style={styles.actions}>
              {/* NOTIFICATION BUTTON */}
              <Pressable
                style={styles.headerAction}
                onPress={openNotifications}
                accessibilityRole="button"
                accessibilityLabel={
                  isAuthenticated
                    ? `Notifications, ${unreadCount} unread`
                    : 'Login to view notifications'
                }
                hitSlop={8}
              >
                <Bell size={22} color="#FFD98B" strokeWidth={2.2} />

                {isAuthenticated && unreadCount > 0 && (
                  <View style={styles.notificationBadge}>
                    <Text style={styles.notificationBadgeText}>
                      {unreadCount > 99 ? '99+' : unreadCount}
                    </Text>
                  </View>
                )}
              </Pressable>

              {/* MENU BUTTON */}
              <Pressable
                style={styles.headerAction}
                onPress={() => navigation.navigate('Menu')}
                accessibilityRole="button"
                accessibilityLabel="Open Menu"
              >
                <Menu size={22} color="#FFD98B" strokeWidth={2.3} />
              </Pressable>
            </View>
          </View>

          {/* CATEGORIES */}

          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={[
              styles.categoryRow,
              {
                justifyContent:
                  categories.length <= 4 ? 'space-between' : 'flex-start',
                flexGrow: 1,
              },
            ]}
          >
            {categories.map((item, index) => {
              const Icon = item.icon;
              const active = index === 0;

              return (
                <Pressable
                  key={item.route}
                  style={[
                    styles.category,
                    categories.length <= 4 && {
                      flex: 1,
                    },
                    active && styles.categoryActive,
                  ]}
                  onPress={() => onCategoryPress(item.route)}
                >
                  <View
                    style={[
                      styles.categoryIcon,
                      active && styles.categoryIconActive,
                    ]}
                  >
                    <Icon
                      size={21}
                      color={active ? '#FFD98B' : '#E6C8B1'}
                      strokeWidth={2.1}
                    />
                  </View>

                  <Text
                    numberOfLines={1}
                    adjustsFontSizeToFit
                    style={[
                      styles.categoryText,
                      active && styles.categoryTextActive,
                    ]}
                  >
                    {item.label}
                  </Text>

                  <View
                    style={[
                      styles.categoryIndicator,
                      active && styles.categoryIndicatorActive,
                    ]}
                  />
                </Pressable>
              );
            })}
          </ScrollView>
        </View>

        {/* FESTIVAL SECTION */}

        <View style={styles.festival}>
          <View style={styles.festivalTopLine}>
            <View style={styles.rule} />
            <Text style={styles.festivalDate}>✦ {t.festivalDate} ✦</Text>
            <View style={styles.rule} />
          </View>

          <Text style={[styles.festivalTitle, compact && { fontSize: 25 }]}>
            {t.festival}
          </Text>

          <Text style={styles.countdown}>{t.countdown}</Text>

          <Pressable style={styles.lightButton} onPress={openPoojaList}>
            <Text style={styles.lightButtonText}>{t.light}</Text>
            <ChevronRight size={18} color={C.dark} />
          </Pressable>
        </View>

        {/* FEATURED CARD */}

        <Pressable style={styles.featureCard} onPress={openPoojaList}>
          {featured?.image ? (
            <Image
              source={{ uri: featured.image }}
              style={styles.featureImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.featureFallback}>
              <Flower2 size={58} color={C.gold} />
              <Text style={styles.fallbackText}>
                PUNYAKALP · DIVINE SERVICES
              </Text>
            </View>
          )}

          <View style={styles.featureContent}>
            <Text style={styles.featureName} numberOfLines={3}>
              {featured?.name || 'Sacred Pooja at Divine Temples'}
            </Text>

            <Text style={styles.featureDescription} numberOfLines={2}>
              {featured?.date ||
                'Choose a sacred ritual and receive divine blessings.'}
            </Text>

            <View style={styles.featureFooter}>
              <View style={styles.bookButton}>
                <Text style={styles.bookText}>{t.book}</Text>
                <ChevronRight size={19} color={C.dark} />
              </View>
            </View>
          </View>
        </Pressable>

        {/* QUICK SERVICES */}

        <View style={styles.quickGrid}>
          <Pressable
            style={[styles.quickCard, styles.darshanCard]}
            onPress={() => openPoojaStackScreen('Darshan')}
          >
            <View style={styles.quickHeader}>
              <Text style={styles.quickHeading}>{t.darshan}</Text>

              <View style={styles.liveBadge}>
                <View style={styles.liveDot} />
                <Text style={styles.liveBadgeText}>{t.live}</Text>
              </View>
            </View>

            <View style={styles.quickIllustration}>
              <Eye size={58} color={C.gold} strokeWidth={1.5} />
            </View>

            <Text style={styles.quickCaption}>{t.liveTitle}</Text>

            <Text style={styles.quickDescription}>{t.liveText}</Text>
          </Pressable>

          <View style={styles.quickColumn}>
            <Pressable
              style={[styles.quickCard, styles.chadhawaCard]}
              onPress={() => openPoojaStackScreen('ChadhavaPoojaList')}
            >
              <Text style={styles.quickHeading}>{t.chadhawa}</Text>

              <Flower2 size={42} color={C.cream} strokeWidth={1.5} />

              <Text style={styles.quickDescription}>Offer sacred items</Text>
            </Pressable>

            {/* TODO: 'Reports' tab registered nahi hai.
                Alarm screen banane ke baad yaha navigate lagao. */}
            <Pressable
              style={[styles.quickCard, styles.alarmCard]}
              onPress={() => {}}
            >
              <Text style={styles.quickHeading}>{t.alarm}</Text>

              <AlarmClock size={40} color={C.cream} strokeWidth={1.5} />

              <Text style={styles.quickDescription}>{t.alarmText}</Text>
            </Pressable>
          </View>
        </View>

        {/* ABOUT SECTION */}

        <View style={styles.infoCard}>
          <View style={styles.infoIcon}>
            <Flower2 size={28} color={C.gold} />
          </View>

          <Text style={styles.infoTitle}>{t.about}</Text>

          <Text style={styles.infoText}>{t.aboutText}</Text>

          <View style={styles.infoDivider} />

          <View style={styles.aartiRow}>
            <View style={styles.aartiItem}>
              <Flame size={19} color={C.orange} />

              <Text style={styles.aartiLabel}>Morning Aarti</Text>

              <Text style={styles.aartiTime}>6:00 AM</Text>
            </View>

            <View style={styles.aartiItem}>
              <Bell size={19} color={C.orange} />

              <Text style={styles.aartiLabel}>Evening Aarti</Text>

              <Text style={styles.aartiTime}>7:00 PM</Text>
            </View>
          </View>
        </View>

        {/* OFFERINGS */}

        {/* TODO: 'Products' tab registered nahi hai.
            Daan / Products screens banane ke baad navigate lagao. */}
        <View style={styles.sectionBlock}>
          <Text style={styles.blockEyebrow}>{t.offerings}</Text>

          <Pressable style={styles.offeringCard} onPress={() => {}}>
            <View style={styles.offeringIcon}>
              <Heart size={25} color={C.gold} />
            </View>

            <View style={styles.offeringCopy}>
              <Text style={styles.offeringTitle}>{t.onlineDaan}</Text>
              <Text style={styles.offeringText}>{t.donateText}</Text>
            </View>

            <ChevronRight size={21} color={C.gold} />
          </Pressable>

          <Pressable style={styles.offeringCard} onPress={() => {}}>
            <View style={styles.offeringIcon}>
              <ShoppingBag size={25} color={C.gold} />
            </View>

            <View style={styles.offeringCopy}>
              <Text style={styles.offeringTitle}>{t.products}</Text>
              <Text style={styles.offeringText}>{t.productsText}</Text>
            </View>

            <ChevronRight size={21} color={C.gold} />
          </Pressable>
        </View>

        {/* API STATES */}

        {loading && (
          <View style={styles.loading}>
            <ActivityIndicator color={C.orange} size="small" />
            <Text style={styles.loadingText}>{t.loading}</Text>
          </View>
        )}

        {!!error && (
          <Pressable style={styles.retry} onPress={loadPoojas}>
            <Text style={styles.retryText}>
              {error} · {t.retry}
            </Text>
          </Pressable>
        )}

        {!loading && !error && poojas.length === 0 && (
          <Text style={styles.empty}>{t.empty}</Text>
        )}

        {/* FOOTER */}

        <View style={styles.footer}>
          <Text style={styles.footerOm}>ॐ</Text>
          <Text style={styles.footerBrand}>PUNYAKALP</Text>
          <Text style={styles.footerText}>
            A journey towards divine blessings
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: C.dark,
  },

  scrollContent: {
    paddingBottom: 25,
    backgroundColor: C.cream,
  },

  // HEADER

  topArea: {
    backgroundColor: C.dark,
    paddingBottom: 12,
    borderBottomLeftRadius: 28,
    borderBottomRightRadius: 28,
    overflow: 'hidden',
  },

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 17,
    paddingTop: 14,
    paddingBottom: 6,
    gap: 10,
  },

  brandRow: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },

  logoWrap: {
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: C.cream,
    borderWidth: 2,
    borderColor: C.gold,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
    padding: 4,
  },

  logo: {
    width: '100%',
    height: '100%',
  },

  dateBlock: {
    flex: 1,
    justifyContent: 'center',
  },

  dayText: {
    color: '#FFD98B',
    fontSize: 18,
    lineHeight: 24,
    fontWeight: '800',
    letterSpacing: 0.2,
  },

  dateText: {
    color: '#E7C9B5',
    fontSize: 13,
    lineHeight: 18,
    fontWeight: '500',
    marginTop: 2,
    letterSpacing: 0.2,
  },

  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },

  headerAction: {
    width: 42,
    height: 42,
    borderRadius: 21,
    borderWidth: 1.2,
    borderColor: 'rgba(245,224,204,0.55)',
    backgroundColor: 'rgba(255,255,255,0.06)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  // CATEGORIES

  // CATEGORIES

  categoryRow: {
    paddingHorizontal: 15,
    paddingTop: 15,
    paddingBottom: 5,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  category: {
    minWidth: 0,
    height: 75,
    paddingHorizontal: 5,
    paddingVertical: 6,
    alignItems: 'center',
    justifyContent: 'space-between',
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.035)',
    borderWidth: 1,
    borderColor: 'rgba(245,224,204,0.10)',
    overflow: 'hidden',
  },

  categoryActive: {
    backgroundColor: 'rgba(200,150,12,0.14)',
    borderColor: 'rgba(255,217,139,0.45)',
  },

  categoryIcon: {
    width: 35,
    height: 35,
    alignItems: 'center',
    justifyContent: 'center',
  },

  categoryIconActive: {
    backgroundColor: 'rgba(200,150,12,0.18)',
    borderRadius: 11,
  },

  categoryText: {
    color: '#D8BCA8',
    fontSize: 11,
    fontWeight: '700',
    textAlign: 'center',
    includeFontPadding: false,
  },

  categoryTextActive: {
    color: '#FFD98B',
    fontWeight: '900',
  },

  categoryIndicator: {
    width: 20,
    height: 3,
    borderRadius: 5,
    backgroundColor: 'transparent',
  },

  categoryIndicatorActive: {
    width: 25,
    backgroundColor: C.gold,
  },

  // FESTIVAL

  festival: {
    marginHorizontal: 16,
    marginTop: 21,
    paddingHorizontal: 18,
    paddingTop: 21,
    paddingBottom: 23,
    alignItems: 'center',
    backgroundColor: C.primary,
    borderRadius: 23,
    borderWidth: 1,
    borderColor: 'rgba(200,150,12,0.55)',
  },

  festivalTopLine: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },

  rule: {
    flex: 1,
    height: 1,
    backgroundColor: 'rgba(200,150,12,0.65)',
  },

  festivalDate: {
    color: '#F3D49A',
    fontSize: 11,
    letterSpacing: 1.5,
    fontWeight: '900',
  },

  festivalTitle: {
    color: '#FFD98B',
    fontSize: 30,
    lineHeight: 39,
    textAlign: 'center',
    fontWeight: '900',
    fontFamily: 'sans-serif',
    letterSpacing: -0.6,
    marginTop: 17,
    textShadowColor: '#3D0C02',
    textShadowRadius: 2,
    textShadowOffset: { width: 1, height: 2 },
  },

  countdown: {
    color: C.cream,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 13,
    textAlign: 'center',
  },

  lightButton: {
    backgroundColor: C.cream,
    borderRadius: 30,
    borderWidth: 2,
    borderColor: C.gold,
    paddingHorizontal: 22,
    paddingVertical: 13,
    marginTop: 18,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },

  lightButtonText: {
    color: C.dark,
    fontSize: 15,
    fontWeight: '900',
  },

  // FEATURE CARD

  featureCard: {
    marginHorizontal: 17,
    marginTop: 22,
    backgroundColor: C.card,
    borderRadius: 21,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: C.gold,
    elevation: 4,
    shadowColor: C.dark,
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 3 },
  },

  featureImage: {
    width: '100%',
    height: 235,
    backgroundColor: C.pale,
  },

  featureFallback: {
    height: 235,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 12,
  },

  fallbackText: {
    color: C.primary,
    fontSize: 12,
    fontWeight: '900',
    letterSpacing: 2,
  },

  featureContent: {
    paddingHorizontal: 17,
    paddingVertical: 17,
  },

  featureName: {
    color: C.dark,
    fontSize: 22,
    lineHeight: 29,
    fontWeight: '900',
    fontFamily: 'sans-serif',
    letterSpacing: -0.45,
  },

  featureDescription: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '500',
    marginTop: 8,
  },

  featureFooter: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    alignItems: 'center',
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 16,
    marginTop: 17,
    gap: 10,
  },

  bookButton: {
    backgroundColor: '#F4D17E',
    borderRadius: 28,
    paddingHorizontal: 17,
    paddingVertical: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },

  bookText: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '900',
  },

  // QUICK SERVICES

  quickGrid: {
    flexDirection: 'row',
    marginHorizontal: 17,
    marginTop: 18,
    gap: 12,
  },

  quickCard: {
    borderRadius: 19,
    padding: 14,
    borderWidth: 1,
    borderColor: 'rgba(200,150,12,0.45)',
    overflow: 'hidden',
  },

  darshanCard: {
    flex: 1,
    minHeight: 235,
    backgroundColor: C.dark,
    justifyContent: 'space-between',
  },

  quickColumn: {
    flex: 1,
    gap: 12,
  },

  chadhawaCard: {
    flex: 1,
    minHeight: 110,
    backgroundColor: C.orange,
    justifyContent: 'space-between',
  },

  alarmCard: {
    flex: 1,
    minHeight: 110,
    backgroundColor: C.primary,
    justifyContent: 'space-between',
  },

  quickHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: 5,
  },

  quickHeading: {
    color: C.cream,
    fontSize: 14,
    fontWeight: '900',
    letterSpacing: 0.7,
  },

  liveBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: 'rgba(0,0,0,0.25)',
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: 13,
  },

  liveDot: {
    width: 7,
    height: 7,
    borderRadius: 4,
    backgroundColor: '#42C878',
  },

  liveBadgeText: {
    color: C.white,
    fontSize: 10,
    fontWeight: '900',
  },

  quickIllustration: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 13,
  },

  quickCaption: {
    color: C.cream,
    fontSize: 17,
    fontWeight: '900',
    letterSpacing: -0.2,
  },

  quickDescription: {
    color: '#F7E1D0',
    fontSize: 12,
    fontWeight: '500',
    marginTop: 5,
    lineHeight: 18,
  },

  // ABOUT

  infoCard: {
    margin: 17,
    marginTop: 23,
    backgroundColor: '#F5E0CC',
    borderRadius: 21,
    borderWidth: 1,
    borderColor: C.border,
    padding: 18,
  },

  infoIcon: {
    width: 49,
    height: 49,
    borderRadius: 16,
    backgroundColor: C.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },

  infoTitle: {
    color: C.dark,
    fontSize: 21,
    lineHeight: 28,
    fontWeight: '900',
    fontFamily: 'sans-serif',
    letterSpacing: -0.4,
    marginTop: 14,
  },

  infoText: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 22,
    fontWeight: '500',
    marginTop: 8,
  },

  infoDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 16,
  },

  aartiRow: {
    flexDirection: 'row',
    gap: 10,
  },

  aartiItem: {
    flex: 1,
    backgroundColor: C.cream,
    borderRadius: 13,
    padding: 12,
    gap: 6,
  },

  aartiLabel: {
    color: C.muted,
    fontSize: 12,
    fontWeight: '600',
  },

  aartiTime: {
    color: C.dark,
    fontWeight: '900',
    fontSize: 16,
  },

  // OFFERINGS

  sectionBlock: {
    marginHorizontal: 17,
    marginTop: 5,
  },

  blockEyebrow: {
    color: C.orange,
    fontSize: 15,
    fontWeight: '900',
    letterSpacing: 0.5,
    marginBottom: 13,
  },

  offeringCard: {
    backgroundColor: C.card,
    borderWidth: 1,
    borderColor: C.border,
    borderRadius: 16,
    padding: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 11,
  },

  offeringIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: C.pale,
    alignItems: 'center',
    justifyContent: 'center',
  },

  offeringCopy: {
    flex: 1,
  },

  offeringTitle: {
    color: C.dark,
    fontWeight: '900',
    fontSize: 15,
    letterSpacing: -0.2,
  },

  offeringText: {
    color: C.muted,
    fontSize: 12,
    fontWeight: '500',
    marginTop: 5,
    lineHeight: 18,
  },

  // API STATES

  loading: {
    alignItems: 'center',
    paddingVertical: 22,
    gap: 9,
  },

  loadingText: {
    color: C.muted,
    fontSize: 13,
    fontWeight: '600',
  },

  retry: {
    margin: 17,
    padding: 14,
    backgroundColor: '#FDE8E5',
    borderRadius: 13,
  },

  retryText: {
    color: C.primary,
    textAlign: 'center',
    fontSize: 13,
    fontWeight: '700',
  },

  empty: {
    textAlign: 'center',
    color: C.muted,
    padding: 20,
    fontSize: 13,
    fontWeight: '600',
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
  notificationBadge: {
    position: 'absolute',
    top: -5,
    right: -5,
    minWidth: 19,
    height: 19,
    paddingHorizontal: 4,
    borderRadius: 10,
    backgroundColor: '#E53935',
    borderWidth: 1.5,
    borderColor: C.dark,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationBadgeText: {
    color: '#FFFFFF',
    fontSize: 10,
    fontWeight: '900',
  },
});
