import React, { useCallback, useEffect, useMemo, useState } from 'react';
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
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  Award,
  CalendarDays,
  Check,
  ChevronDown,
  ChevronRight,
  Clock3,
  Crown,
  Gift,
  MapPin,
  PhoneCall,
  Video,
  Wallet,
} from 'lucide-react-native';

import api from '../../services/api';
import type { Language } from '../../types/auth.types';
import { useAuth } from '../../context/AuthContext';
import AppHeader from '../../components/common/AppHeader';

type Props = {
  language: Language;
  route: { params: { vipPoojaId: number | string } };
  navigation: any;
};
type AnyRecord = Record<string, any>;
type VipPooja = AnyRecord & {
  vip_pooja_id: number | string;
  name: string;
  duration?: string | null;
  pooja_date?: string | null;
  pooja_time?: string | null;
  image_url?: string | null;
  description?: string | null;
  mandir_details?: string | null;
  benefits?: string[] | string | null;
};
type VipPackage = AnyRecord & {
  package_id: number | string;
  vip_pooja_id?: number | string;
  pooja_id?: number | string;
  package_name: string;
  devotees: number;
  actual_price: number;
  offer_price: number;
  status?: string;
};

const C = {
  primary: '#8B1A1A',
  dark: '#3D0C02',
  orange: '#E8620A',
  button: '#8B1E10',
  gold: '#C8960C',
  cream: '#FFF9F5',
  card: '#FFFBF7',
  pale: '#F5E0CC',
  muted: '#80675B',
  white: '#FFFFFF',
  border: 'rgba(61,12,2,0.12)',
  green: '#287A45',
};

const COPY = {
  en: {
    title: 'VIP Pooja Details',
    loading: 'Loading VIP pooja details...',
    retry: 'Try Again',
    notFound: 'VIP Pooja not found.',
    badge: 'EXCLUSIVE VIP EXPERIENCE',
    duration: 'DURATION',
    date: 'POOJA DATE',
    time: 'TIME',
    temple: 'Temple',
    countdown: 'Pooja begins in',
    started: 'The pooja has started',
    about: 'About this Pooja',
    benefits: 'VIP Benefits',
    performedBy: 'Performed By',
    verified: 'Verified pandit',
    pujas: 'Poojas performed',
    experience: 'Years of experience',
    authorized: 'Authorized at',
    packages: 'Choose Your VIP Package',
    devotees: 'Devotees',
    offer: 'Offer Price',
    select: 'Continue with this package',
    included: 'Included with your package',
    sankalp: 'Personalized sankalp in your name and gotra',
    videoFeature: 'Live pooja video call',
    whatsapp: 'WhatsApp updates and coordination',
    prasad: 'Prasad / pooja kit as applicable',
    whatYouGet: 'What You Will Get',
    whatSub: 'A more personal and guided spiritual experience',
    live: 'Live Video',
    liveDesc: 'Witness your pooja through a live video call.',
    kit: 'Pooja Kit',
    kitDesc: 'Receive pooja-related prasad or kit as applicable.',
    consultation: 'Pandit Consultation',
    consultationDesc: 'Connect with the pandit for ritual guidance.',
    exclusive: 'Your VIP Experience',
    exclusive1: 'Personalized pooja performed with your details.',
    exclusive2: 'Priority coordination for your selected package.',
    exclusive3: 'Dedicated WhatsApp communication for updates.',
    blessings: 'Blessings You Seek',
    health: 'Good health and well-being',
    peace: 'Peace and harmony in life',
    obstacles: 'Removal of obstacles',
    karma: 'Spiritual growth and positive energy',
    wealth: 'Prosperity and abundance',
    faq: 'Frequently Asked Questions',
    aboutFaq: 'About Pooja',
    paymentFaq: 'Payments & Refunds',
    noPackages: 'No active VIP packages are available for this pooja.',
    packageError: 'Unable to load VIP packages. Please try again.',
    noDescription: 'Details will be updated soon.',
  },
  hi: {
    title: 'वीआईपी पूजा विवरण',
    loading: 'वीआईपी पूजा का विवरण लोड हो रहा है...',
    retry: 'फिर कोशिश करें',
    notFound: 'वीआईपी पूजा नहीं मिली।',
    badge: 'विशेष वीआईपी अनुभव',
    duration: 'अवधि',
    date: 'पूजा की तारीख',
    time: 'समय',
    temple: 'मंदिर',
    countdown: 'पूजा शुरू होने में',
    started: 'पूजा शुरू हो चुकी है',
    about: 'इस पूजा के बारे में',
    benefits: 'वीआईपी लाभ',
    performedBy: 'पूजा संपन्न करेंगे',
    verified: 'सत्यापित पंडित',
    pujas: 'संपन्न पूजाएं',
    experience: 'अनुभव के वर्ष',
    authorized: 'अधिकृत स्थान',
    packages: 'अपना वीआईपी पैकेज चुनें',
    devotees: 'भक्त',
    offer: 'ऑफर मूल्य',
    select: 'इस पैकेज के साथ आगे बढ़ें',
    included: 'पैकेज में शामिल',
    sankalp: 'आपके नाम और गोत्र से व्यक्तिगत संकल्प',
    videoFeature: 'लाइव पूजा वीडियो कॉल',
    whatsapp: 'व्हाट्सऐप अपडेट और समन्वय',
    prasad: 'प्रसाद / पूजा किट, जहां लागू हो',
    whatYouGet: 'आपको क्या मिलेगा',
    whatSub: 'एक व्यक्तिगत और मार्गदर्शित आध्यात्मिक अनुभव',
    live: 'लाइव वीडियो',
    liveDesc: 'लाइव वीडियो कॉल के माध्यम से पूजा देखें।',
    kit: 'पूजा किट',
    kitDesc: 'लागू होने पर प्रसाद या पूजा किट प्राप्त करें।',
    consultation: 'पंडित परामर्श',
    consultationDesc: 'पूजा मार्गदर्शन के लिए पंडित से जुड़ें।',
    exclusive: 'आपका वीआईपी अनुभव',
    exclusive1: 'आपके विवरण के साथ व्यक्तिगत पूजा।',
    exclusive2: 'चुने हुए पैकेज के लिए प्राथमिकता से समन्वय।',
    exclusive3: 'अपडेट के लिए समर्पित व्हाट्सऐप संपर्क।',
    blessings: 'आपकी मनोकामनाएं',
    health: 'अच्छा स्वास्थ्य और कल्याण',
    peace: 'जीवन में शांति और सद्भाव',
    obstacles: 'बाधाओं का निवारण',
    karma: 'आध्यात्मिक विकास और सकारात्मक ऊर्जा',
    wealth: 'समृद्धि और संपन्नता',
    faq: 'अक्सर पूछे जाने वाले प्रश्न',
    aboutFaq: 'पूजा के बारे में',
    paymentFaq: 'भुगतान और रिफंड',
    noPackages: 'इस पूजा के लिए कोई सक्रिय वीआईपी पैकेज उपलब्ध नहीं है।',
    packageError: 'वीआईपी पैकेज लोड नहीं हो सके। फिर कोशिश करें।',
    noDescription: 'विवरण जल्द अपडेट किया जाएगा।',
  },
  mr: {
    title: 'व्हीआयपी पूजा तपशील',
    loading: 'व्हीआयपी पूजा तपशील लोड होत आहेत...',
    retry: 'पुन्हा प्रयत्न करा',
    notFound: 'व्हीआयपी पूजा सापडली नाही.',
    badge: 'विशेष व्हीआयपी अनुभव',
    duration: 'कालावधी',
    date: 'पूजेची तारीख',
    time: 'वेळ',
    temple: 'मंदिर',
    countdown: 'पूजा सुरू होण्यासाठी',
    started: 'पूजा सुरू झाली आहे',
    about: 'या पूजेबद्दल',
    benefits: 'व्हीआयपी फायदे',
    performedBy: 'पूजा करणारे',
    verified: 'सत्यापित पुजारी',
    pujas: 'केलेल्या पूजा',
    experience: 'अनुभवाची वर्षे',
    authorized: 'अधिकृत ठिकाण',
    packages: 'तुमचे व्हीआयपी पॅकेज निवडा',
    devotees: 'भक्त',
    offer: 'ऑफर किंमत',
    select: 'या पॅकेजसह पुढे जा',
    included: 'पॅकेजमध्ये समाविष्ट',
    sankalp: 'तुमचे नाव आणि गोत्रासह वैयक्तिक संकल्प',
    videoFeature: 'थेट पूजा व्हिडिओ कॉल',
    whatsapp: 'व्हॉट्सॲप अपडेट्स आणि समन्वय',
    prasad: 'प्रसाद / पूजा किट, लागू असल्यास',
    whatYouGet: 'तुम्हाला काय मिळेल',
    whatSub: 'वैयक्तिक आणि मार्गदर्शित आध्यात्मिक अनुभव',
    live: 'थेट व्हिडिओ',
    liveDesc: 'थेट व्हिडिओ कॉलद्वारे पूजा पाहा.',
    kit: 'पूजा किट',
    kitDesc: 'लागू असल्यास प्रसाद किंवा पूजा किट मिळवा.',
    consultation: 'पुजारी सल्ला',
    consultationDesc: 'पूजा मार्गदर्शनासाठी पुजाऱ्यांशी संपर्क साधा.',
    exclusive: 'तुमचा व्हीआयपी अनुभव',
    exclusive1: 'तुमच्या तपशीलांसह वैयक्तिक पूजा.',
    exclusive2: 'निवडलेल्या पॅकेजसाठी प्राधान्याने समन्वय.',
    exclusive3: 'अपडेट्ससाठी स्वतंत्र व्हॉट्सॲप संपर्क.',
    blessings: 'तुमच्या मनोकामना',
    health: 'चांगले आरोग्य आणि कल्याण',
    peace: 'जीवनात शांती आणि सौहार्द',
    obstacles: 'अडथळ्यांचे निवारण',
    karma: 'आध्यात्मिक प्रगती आणि सकारात्मक ऊर्जा',
    wealth: 'समृद्धी आणि भरभराट',
    faq: 'वारंवार विचारले जाणारे प्रश्न',
    aboutFaq: 'पूजेबद्दल',
    paymentFaq: 'पेमेंट आणि परतावा',
    noPackages: 'या पूजेसाठी सक्रिय व्हीआयपी पॅकेज उपलब्ध नाही.',
    packageError: 'व्हीआयपी पॅकेज लोड करता आले नाही. पुन्हा प्रयत्न करा.',
    noDescription: 'तपशील लवकरच अपडेट केले जातील.',
  },
} as const;

const FAQS = {
  en: {
    about: [
      [
        'Where is the pooja performed?',
        'The temple or location is shown in the pooja details above.',
      ],
      [
        'Can I participate remotely?',
        'The VIP experience may include live video coordination as described in your selected package.',
      ],
      [
        'Will the pooja be performed in my name?',
        'Your sankalp details are collected during the booking process.',
      ],
      [
        'When will I receive updates?',
        'The team will coordinate through the contact details provided during booking.',
      ],
    ],
    payments: [
      [
        'How do I book?',
        'Choose a VIP package, then continue through chadhava, devotee details and payment.',
      ],
      [
        'Which payment methods are supported?',
        'Available payment instructions are shown in the payment step.',
      ],
      [
        'How is my booking confirmed?',
        'Your booking status is updated after the submitted payment details are reviewed.',
      ],
      [
        'How can I ask about a refund?',
        'Please contact PunyaKalp support with your booking reference.',
      ],
    ],
  },
  hi: {
    about: [
      [
        'पूजा कहां की जाती है?',
        'मंदिर या स्थान ऊपर पूजा विवरण में दिखाया गया है।',
      ],
      [
        'क्या मैं दूर से भाग ले सकता हूं?',
        'चुने गए पैकेज के अनुसार लाइव वीडियो समन्वय शामिल हो सकता है।',
      ],
      [
        'क्या पूजा मेरे नाम से होगी?',
        'बुकिंग प्रक्रिया के दौरान आपका संकल्प विवरण लिया जाएगा।',
      ],
      [
        'अपडेट कब मिलेंगे?',
        'बुकिंग के दौरान दिए गए संपर्क विवरण पर टीम आपसे संपर्क करेगी।',
      ],
    ],
    payments: [
      [
        'बुकिंग कैसे करें?',
        'वीआईपी पैकेज चुनें और चढ़ावा, भक्त विवरण और भुगतान के सामान्य चरण पूरे करें।',
      ],
      [
        'कौन से भुगतान तरीके उपलब्ध हैं?',
        'भुगतान चरण में उपलब्ध निर्देश दिखाए जाएंगे।',
      ],
      [
        'बुकिंग की पुष्टि कैसे होगी?',
        'भुगतान विवरण की जांच के बाद बुकिंग स्टेटस अपडेट होगा।',
      ],
      [
        'रिफंड के लिए कैसे संपर्क करें?',
        'अपनी बुकिंग ID के साथ PunyaKalp सहायता टीम से संपर्क करें।',
      ],
    ],
  },
  mr: {
    about: [
      [
        'पूजा कुठे केली जाते?',
        'मंदिर किंवा ठिकाण वरील पूजा तपशीलात दाखवले आहे.',
      ],
      [
        'मी दूरून सहभागी होऊ शकतो का?',
        'निवडलेल्या पॅकेजनुसार थेट व्हिडिओ समन्वय असू शकतो.',
      ],
      [
        'पूजा माझ्या नावाने केली जाईल का?',
        'बुकिंग प्रक्रियेदरम्यान तुमचा संकल्प तपशील घेतला जाईल.',
      ],
      [
        'अपडेट्स कधी मिळतील?',
        'बुकिंगमध्ये दिलेल्या संपर्क तपशीलांद्वारे टीम संपर्क साधेल.',
      ],
    ],
    payments: [
      [
        'बुकिंग कशी करावी?',
        'व्हीआयपी पॅकेज निवडा आणि चढावा, भक्त तपशील व पेमेंटचे नेहमीचे टप्पे पूर्ण करा.',
      ],
      [
        'कोणत्या पेमेंट पद्धती उपलब्ध आहेत?',
        'पेमेंट टप्प्यावर उपलब्ध सूचना दाखवल्या जातील.',
      ],
      [
        'बुकिंगची पुष्टी कशी होईल?',
        'पेमेंट तपशीलांची पडताळणी झाल्यानंतर बुकिंग स्टेटस अपडेट होईल.',
      ],
      [
        'रिफंडसाठी कुठे संपर्क करावा?',
        'बुकिंग संदर्भासह PunyaKalp सपोर्ट टीमशी संपर्क साधा.',
      ],
    ],
  },
} as const;

const textOf = (v: any): string =>
  typeof v === 'string' || typeof v === 'number' ? String(v).trim() : '';
const normalize = (v: any) =>
  textOf(v)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');

function localize(item: AnyRecord, field: string, language: Language) {
  const base = textOf(item?.[field]);
  if (language === 'en') return base;
  const langName = language === 'hi' ? 'hindi' : 'marathi';
  const keys = [
    `${field}_${language}`,
    `${language}_${field}`,
    `${field}${language.toUpperCase()}`,
    `${field}_${langName}`,
    `${langName}_${field}`,
  ];
  for (const key of keys) {
    const value = textOf(item?.[key]);
    if (value) return value;
  }
  return base;
}
function parseArray(value: any): string[] {
  if (Array.isArray(value)) return value.map(textOf).filter(Boolean);
  if (!value) return [];
  try {
    const parsed = JSON.parse(String(value));
    if (Array.isArray(parsed)) return parsed.map(textOf).filter(Boolean);
  } catch {}
  return String(value)
    .split(',')
    .map(v => v.trim())
    .filter(Boolean);
}
function resolveImage(path: any) {
  const value = textOf(path);
  if (!value) return '';
  if (/^https?:\/\//i.test(value)) return value;
  if (value.startsWith('//')) return `https:${value}`;
  const origin = String(api.defaults.baseURL || '')
    .replace(/\/api\/?$/i, '')
    .replace(/\/+$/, '');
  return origin ? `${origin}/${value.replace(/^\/+/, '')}` : value;
}
function formatDate(value: any, language: Language) {
  if (!value) return '—';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return textOf(value);
  const locale =
    language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
  return date.toLocaleDateString(locale, {
    weekday: 'short',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  });
}
function countdownTarget(dateValue?: any, timeValue?: any) {
  if (!dateValue) return null;
  const d = String(dateValue).slice(0, 10).split('-').map(Number);
  const tm = String(timeValue || '00:00')
    .slice(0, 8)
    .split(':')
    .map(Number);
  if (d.length !== 3 || d.some(Number.isNaN)) return null;
  const [y, m, day] = d;
  const [h = 0, min = 0, sec = 0] = tm;
  const target = new Date(y, m - 1, day, h, min, sec);
  return Number.isNaN(target.getTime()) ? null : target;
}
function countdownText(
  target: Date | null,
  now: number,
  language: Language,
  started: string,
) {
  if (!target) return '—';
  const diff = target.getTime() - now;
  if (diff <= 0) return started;
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const mins = Math.floor((diff % 3600000) / 60000);
  const secs = Math.floor((diff % 60000) / 1000);
  if (language === 'hi')
    return `${days} दिन  ${hours} घंटे  ${mins} मिनट  ${secs} सेकंड`;
  if (language === 'mr')
    return `${days} दिवस  ${hours} तास  ${mins} मिनिटे  ${secs} सेकंद`;
  return `${days}d  ${hours}h  ${mins}m  ${secs}s`;
}
const money = (v: any) =>
  `₹${new Intl.NumberFormat('en-IN', { maximumFractionDigits: 0 }).format(
    Number(v || 0),
  )}`;

export default function VipPoojaDetailScreen({
  language,
  route,
  navigation,
}: Props) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth();
  const t = COPY[language] ?? COPY.en;
  const vipPoojaId = route.params?.vipPoojaId;

  const [vipPooja, setVipPooja] = useState<VipPooja | null>(null);
  const [matchedPooja, setMatchedPooja] = useState<AnyRecord | null>(null);
  const [fallbackImage, setFallbackImage] = useState('');
  const [pandit, setPandit] = useState<AnyRecord | null>(null);
  const [packages, setPackages] = useState<VipPackage[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [faqCategory, setFaqCategory] = useState<'about' | 'payments'>('about');
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [now, setNow] = useState(Date.now());

  useFocusEffect(
    useCallback(() => {
      const parent = navigation.getParent?.();
      parent?.setOptions?.({ tabBarStyle: { display: 'none' } });
      return () => parent?.setOptions?.({ tabBarStyle: undefined });
    }, [navigation]),
  );

  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const loadData = useCallback(
    async (refresh = false) => {
      if (refresh) setRefreshing(true);
      else setLoading(true);
      setError('');
      try {
        const [vipRes, poojaRes, panditRes, packageRes] = await Promise.all([
          api.get('/vip-poojas'),
          api.get('/poojas'),
          api.get(`/pandits?poojaId=${encodeURIComponent(String(vipPoojaId))}`),
          api.get('/vip-packages'),
        ]);
        const vipItems: VipPooja[] = Array.isArray(vipRes.data?.vipPoojas)
          ? vipRes.data.vipPoojas
          : [];
        const poojaItems: AnyRecord[] = Array.isArray(poojaRes.data?.poojas)
          ? poojaRes.data.poojas
          : [];
        const vip = vipItems.find(
          item => String(item.vip_pooja_id) === String(vipPoojaId),
        );
        if (!vip) {
          setVipPooja(null);
          setMatchedPooja(null);
          setPackages([]);
          setPandit(null);
          return;
        }
        const selectedName = normalize(
          localize(vip, 'name', language) || vip.name,
        );
        const matched =
          poojaItems.find(p => normalize(p.name) === selectedName) ||
          poojaItems.find(
            p => normalize(localize(p, 'name', language)) === selectedName,
          ) ||
          poojaItems.find(p => normalize(p.name) === normalize(vip.name)) ||
          null;
        const allPackages: VipPackage[] = Array.isArray(packageRes.data)
          ? packageRes.data
          : Array.isArray(packageRes.data?.packages)
          ? packageRes.data.packages
          : [];
        const related = allPackages
          .filter(pkg => String(pkg.status || '').toLowerCase() === 'active')
          .filter(pkg =>
            pkg.vip_pooja_id != null && String(pkg.vip_pooja_id) !== ''
              ? String(pkg.vip_pooja_id) === String(vip.vip_pooja_id)
              : normalize(pkg.pooja_name) === selectedName,
          )
          .sort(
            (a, b) =>
              Number(a.display_order || 0) - Number(b.display_order || 0),
          );
        const pandits: AnyRecord[] = Array.isArray(panditRes.data?.pandits)
          ? panditRes.data.pandits
          : [];
        setVipPooja(vip);
        setMatchedPooja(matched);
        setFallbackImage(resolveImage(matched?.image_url));
        setPackages(related);
        setPandit(pandits.find(p => p.is_primary) || pandits[0] || null);
      } catch (e: any) {
        console.log('VIP pooja detail API error:', e?.response?.data || e);
        setError(e?.response?.data?.message || t.packageError);
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    },
    [vipPoojaId, language, t.packageError],
  );

  useEffect(() => {
    loadData();
  }, [loadData]);

  const title = vipPooja
    ? localize(vipPooja, 'name', language) || vipPooja.name
    : '';
  const description = vipPooja
    ? localize(vipPooja, 'description', language) || t.noDescription
    : '';
  const temple = vipPooja ? localize(vipPooja, 'mandir_details', language) : '';
  const benefits = useMemo(() => {
    if (!vipPooja) return [];
    const localized = parseArray(
      vipPooja[`benefits_${language}`] ||
        vipPooja[`${language}_benefits`] ||
        vipPooja[`benefits_${language === 'hi' ? 'hindi' : 'marathi'}`],
    );
    return localized.length ? localized : parseArray(vipPooja.benefits);
  }, [vipPooja, language]);
  const imageUri = resolveImage(vipPooja?.image_url) || fallbackImage;
  const target = useMemo(
    () => countdownTarget(vipPooja?.pooja_date, vipPooja?.pooja_time),
    [vipPooja?.pooja_date, vipPooja?.pooja_time],
  );
  const countdown = countdownText(target, now, language, t.started);
  const faqs = FAQS[language] ?? FAQS.en;

  const panditText = (field: string) => {
    if (!pandit) return '';
    const localizedField = language === 'en' ? field : `${field}_${language}`;
    return textOf(pandit[localizedField] || pandit[field]);
  };

  const continueBooking = (pkg: VipPackage) => {
    // Keep the normal pooja ID for Chadhava lookup and the VIP ID for /vip-bookings.
    const selectedPooja = {
      ...(matchedPooja || {}),
      ...(vipPooja || {}),
      pooja_id: matchedPooja?.pooja_id ?? pkg.pooja_id ?? matchedPooja?.id,
      vip_pooja_id: vipPooja?.vip_pooja_id,
      isVip: true,
      is_vip: true,
      type: 'VIP',
      name: title,
      pooja_name: title,
      image_url: vipPooja?.image_url || matchedPooja?.image_url,
    };
    navigation.navigate('ChadhavaSelection', {
      selectedPooja,
      selectedPackage: pkg,
    });
  };

  const openLogin = () => {
    const root =
      navigation.getParent?.()?.getParent?.() ?? navigation.getParent?.();
    root?.navigate?.('Auth', { screen: 'Login' });
  };
  const openProfile = () => navigation.navigate('Profile');

  const durationText = (value: any) => {
    const raw = textOf(value) || '—';
    if (language === 'en') return raw;
    const units =
      language === 'hi'
        ? {
            day: 'दिन',
            days: 'दिन',
            hour: 'घंटा',
            hours: 'घंटे',
            minute: 'मिनट',
            minutes: 'मिनट',
          }
        : {
            day: 'दिवस',
            days: 'दिवस',
            hour: 'तास',
            hours: 'तास',
            minute: 'मिनिट',
            minutes: 'मिनिटे',
          };
    return raw.replace(
      /\b(days?|hours?|minutes?)\b/gi,
      unit => units[unit.toLowerCase() as keyof typeof units],
    );
  };

  const renderPackage = (pkg: VipPackage) => {
    const packageName =
      localize(pkg, 'package_name', language) || 'VIP Package';
    const badge = localize(pkg, 'badge', language);
    const packageDescription = localize(pkg, 'description', language);
    const buttonText = localize(pkg, 'button_text', language) || t.select;
    const pkgImage = resolveImage(pkg.image_url);
    return (
      <View key={String(pkg.package_id)} style={styles.packageCard}>
        {!!badge && badge.toLowerCase() !== 'none' && (
          <View style={styles.packageBadge}>
            <Crown size={13} color={C.white} />
            <Text style={styles.packageBadgeText}>{badge}</Text>
          </View>
        )}
        <View style={styles.packageTop}>
          <View style={styles.packageInfo}>
            <Text style={styles.packageName}>{packageName}</Text>
            <Text style={styles.packageDevotees}>
              {Number(pkg.devotees || 1)} {t.devotees}
            </Text>
            <Text style={styles.priceCaption}>{t.offer}</Text>
            <View style={styles.priceRow}>
              <Text style={styles.offerPrice}>{money(pkg.offer_price)}</Text>
              {Number(pkg.actual_price) > Number(pkg.offer_price) && (
                <Text style={styles.actualPrice}>
                  {money(pkg.actual_price)}
                </Text>
              )}
            </View>
          </View>
          {pkgImage ? (
            <Image
              source={{ uri: pkgImage }}
              style={styles.packageImage}
              resizeMode="cover"
            />
          ) : (
            <View style={[styles.packageImage, styles.packageImageFallback]}>
              <Crown size={28} color={C.gold} />
            </View>
          )}
        </View>
        {!!packageDescription && (
          <Text style={styles.packageDescription}>{packageDescription}</Text>
        )}
        <View style={styles.packageFeatures}>
          <Text style={styles.packageFeaturesTitle}>{t.included}</Text>
          {[t.sankalp, t.videoFeature, t.whatsapp, t.prasad].map(
            (feature, index) => (
              <View key={index} style={styles.featureRow}>
                <Check size={16} color={C.green} />
                <Text style={styles.featureText}>{feature}</Text>
              </View>
            ),
          )}
        </View>
        <Pressable
          style={styles.packageButton}
          onPress={() => continueBooking(pkg)}
        >
          <Text style={styles.packageButtonText}>{buttonText}</Text>
          <ChevronRight size={19} color={C.white} />
        </Pressable>
      </View>
    );
  };

  if (loading)
    return (
      <View style={[styles.screen, styles.center, { paddingTop: insets.top }]}>
        <StatusBar barStyle="dark-content" />
        <ActivityIndicator size="large" color={C.orange} />
        <Text style={styles.stateText}>{t.loading}</Text>
      </View>
    );

  if (!vipPooja)
    return (
      <View style={[styles.screen, styles.center, { paddingTop: insets.top }]}>
        <StatusBar barStyle="dark-content" />
        <Crown size={42} color={C.gold} />
        <Text style={styles.emptyTitle}>{error || t.notFound}</Text>
        <Pressable style={styles.retryButton} onPress={() => loadData()}>
          <Text style={styles.retryText}>{t.retry}</Text>
        </Pressable>
      </View>
    );

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />
      <AppHeader
        isLoggedIn={!!user}
        onMenuPress={() => navigation.goBack()}
        showBackButton
        onBackPress={() => navigation.goBack()}
        onLoginPress={openLogin}
        onProfilePress={openProfile}
        onBrandPress={() => navigation.popToTop()}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadData(true)}
            colors={[C.orange]}
            tintColor={C.orange}
          />
        }
        contentContainerStyle={{
          paddingBottom: Math.max(insets.bottom, 18) + 28,
        }}
      >
        <View style={styles.hero}>
          <View style={styles.heroGlow} />
          <View style={styles.heroTopline}>
            <Crown size={15} color="#FFD978" />
            <Text style={styles.heroEyebrow}>{t.badge}</Text>
          </View>
          <Text style={styles.heroTitle}>{title}</Text>
          <Text style={styles.heroSubtitle}>{description}</Text>
          <View style={styles.heroPill}>
            <Award size={15} color="#FFD978" />
            <Text style={styles.heroPillText}>PUNYAKALP VIP</Text>
          </View>
        </View>

        <View style={styles.content}>
          <View style={styles.imageCard}>
            {imageUri ? (
              <Image
                source={{ uri: imageUri }}
                style={styles.mainImage}
                resizeMode="cover"
              />
            ) : (
              <View style={[styles.mainImage, styles.mainImageFallback]}>
                <Crown size={58} color={C.gold} />
                <Text style={styles.fallbackLabel}>PUNYAKALP VIP</Text>
              </View>
            )}
            <View style={styles.imageBadge}>
              <Crown size={14} color={C.white} />
              <Text style={styles.imageBadgeText}>VIP</Text>
            </View>
          </View>

          <Text style={styles.detailTitle}>{title}</Text>
          <View style={styles.vipTag}>
            <Crown size={15} color={C.white} />
            <Text style={styles.vipTagText}>{t.badge}</Text>
          </View>

          <View style={styles.metaGrid}>
            <Meta
              icon={<Clock3 size={17} color={C.orange} />}
              label={t.duration}
              value={durationText(vipPooja.duration)}
            />
            <Meta
              icon={<CalendarDays size={17} color={C.orange} />}
              label={t.date}
              value={formatDate(vipPooja.pooja_date, language)}
            />
            {!!vipPooja.pooja_time && (
              <Meta
                icon={<Clock3 size={17} color={C.orange} />}
                label={t.time}
                value={String(vipPooja.pooja_time).slice(0, 5)}
              />
            )}
          </View>

          {!!temple && (
            <View style={styles.templeCard}>
              <View style={styles.templeIcon}>
                <MapPin size={19} color={C.primary} />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.templeLabel}>{t.temple}</Text>
                <Text style={styles.templeValue}>{temple}</Text>
              </View>
            </View>
          )}

          <View style={styles.countdownCard}>
            <Text style={styles.countdownLabel}>{t.countdown}</Text>
            <Text style={styles.countdownValue}>{countdown}</Text>
          </View>

          <SectionHeading
            icon={<Crown size={18} color={C.orange} />}
            title={t.about}
          />
          <View style={styles.infoCard}>
            <Text style={styles.descriptionText}>{description}</Text>
          </View>

          {!!benefits.length && (
            <>
              <SectionHeading
                icon={<Award size={18} color={C.orange} />}
                title={t.benefits}
              />
              <View style={styles.infoCard}>
                {benefits.map((benefit, index) => (
                  <View key={`${index}-${benefit}`} style={styles.benefitRow}>
                    <View style={styles.benefitCheck}>
                      <Check size={13} color={C.white} />
                    </View>
                    <Text style={styles.benefitText}>{benefit}</Text>
                  </View>
                ))}
              </View>
            </>
          )}

          {!!pandit && (
            <>
              <SectionHeading
                icon={<Award size={18} color={C.orange} />}
                title={t.performedBy}
              />
              <View style={styles.panditCard}>
                <View style={styles.panditAvatar}>
                  <Text style={styles.panditAvatarText}>ॐ</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.panditName}>
                    {panditText('name') || 'Pandit'}
                  </Text>
                  {!!panditText('title') && (
                    <Text style={styles.panditTitle}>
                      {panditText('title')}
                    </Text>
                  )}
                  {!!panditText('location') && (
                    <Text style={styles.panditLocation}>
                      {panditText('location')}
                    </Text>
                  )}
                  {!!pandit.verified && (
                    <View style={styles.verifiedRow}>
                      <Check size={13} color={C.green} />
                      <Text style={styles.verifiedText}>{t.verified}</Text>
                    </View>
                  )}
                </View>
              </View>
              <View style={styles.panditStats}>
                <Stat
                  icon={<Award size={16} color={C.gold} />}
                  label={t.pujas}
                  value={pandit.pujas_performed || 0}
                />
                <Stat
                  icon={<Clock3 size={16} color={C.gold} />}
                  label={t.experience}
                  value={pandit.years_of_practice || 0}
                />
                {!!panditText('authorized_at') && (
                  <Stat
                    icon={<MapPin size={16} color={C.gold} />}
                    label={t.authorized}
                    value={panditText('authorized_at')}
                  />
                )}
              </View>
            </>
          )}

          <View style={styles.packageSection}>
            <SectionHeading
              icon={<Crown size={19} color={C.orange} />}
              title={t.packages}
            />
            {error ? (
              <View style={styles.stateCard}>
                <Text style={styles.stateText}>{error}</Text>
                <Pressable
                  onPress={() => loadData()}
                  style={styles.retryButton}
                >
                  <Text style={styles.retryText}>{t.retry}</Text>
                </Pressable>
              </View>
            ) : packages.length ? (
              packages.map(renderPackage)
            ) : (
              <View style={styles.stateCard}>
                <Gift size={32} color={C.gold} />
                <Text style={styles.stateText}>{t.noPackages}</Text>
              </View>
            )}
          </View>

          <View style={styles.whatSection}>
            <Text style={styles.centerTitle}>{t.whatYouGet}</Text>
            <Text style={styles.centerSubtitle}>{t.whatSub}</Text>
            <View style={styles.getGrid}>
              <BenefitTile
                icon={<Video size={22} color={C.orange} />}
                title={t.live}
                body={t.liveDesc}
              />
              <BenefitTile
                icon={<Gift size={22} color={C.orange} />}
                title={t.kit}
                body={t.kitDesc}
              />
              <BenefitTile
                icon={<PhoneCall size={22} color={C.orange} />}
                title={t.consultation}
                body={t.consultationDesc}
              />
            </View>
          </View>

          <View style={styles.exclusiveCard}>
            <View style={styles.exclusiveHeading}>
              <Crown size={19} color={C.orange} />
              <Text style={styles.exclusiveTitle}>{t.exclusive}</Text>
            </View>
            {[t.exclusive1, t.exclusive2, t.exclusive3].map((item, index) => (
              <View style={styles.exclusiveRow} key={index}>
                <View style={styles.exclusiveCheck}>
                  <Check size={13} color={C.white} />
                </View>
                <Text style={styles.exclusiveText}>{item}</Text>
              </View>
            ))}
          </View>

          <View style={styles.blessingsSection}>
            <Text style={styles.centerTitle}>{t.blessings}</Text>
            {[t.health, t.peace, t.obstacles, t.karma, t.wealth].map(
              (item, index) => (
                <View key={index} style={styles.blessingRow}>
                  <Text style={styles.blessingStar}>✦</Text>
                  <Text style={styles.blessingText}>{item}</Text>
                </View>
              ),
            )}
          </View>

          <View style={styles.faqSection}>
            <SectionHeading
              icon={<Wallet size={18} color={C.orange} />}
              title={t.faq}
            />
            <View style={styles.faqTabs}>
              <Pressable
                onPress={() => {
                  setFaqCategory('about');
                  setOpenFaq(0);
                }}
                style={[
                  styles.faqTab,
                  faqCategory === 'about' && styles.faqTabActive,
                ]}
              >
                <Text
                  style={[
                    styles.faqTabText,
                    faqCategory === 'about' && styles.faqTabTextActive,
                  ]}
                >
                  {t.aboutFaq}
                </Text>
              </Pressable>
              <Pressable
                onPress={() => {
                  setFaqCategory('payments');
                  setOpenFaq(0);
                }}
                style={[
                  styles.faqTab,
                  faqCategory === 'payments' && styles.faqTabActive,
                ]}
              >
                <Text
                  style={[
                    styles.faqTabText,
                    faqCategory === 'payments' && styles.faqTabTextActive,
                  ]}
                >
                  {t.paymentFaq}
                </Text>
              </Pressable>
            </View>
            {faqs[faqCategory].map(([question, answer], index) => {
              const isOpen = openFaq === index;
              return (
                <View
                  key={`${faqCategory}-${index}`}
                  style={[styles.faqItem, isOpen && styles.faqItemOpen]}
                >
                  <Pressable
                    onPress={() => setOpenFaq(isOpen ? null : index)}
                    style={styles.faqQuestion}
                  >
                    <Text style={styles.faqQuestionText}>{question}</Text>
                    {isOpen ? (
                      <ChevronDown size={18} color={C.orange} />
                    ) : (
                      <ChevronRight size={18} color={C.orange} />
                    )}
                  </Pressable>
                  {isOpen && <Text style={styles.faqAnswer}>{answer}</Text>}
                </View>
              );
            })}
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

function SectionHeading({
  icon,
  title,
}: {
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <View style={styles.sectionHeading}>
      <View style={styles.sectionIcon}>{icon}</View>
      <Text style={styles.sectionTitle}>{title}</Text>
    </View>
  );
}
function Meta({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <View style={styles.metaItem}>
      {icon}
      <Text style={styles.metaLabel}>{label}</Text>
      <Text style={styles.metaValue}>{value}</Text>
    </View>
  );
}
function Stat({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: any;
}) {
  return (
    <View style={styles.statItem}>
      {icon}
      <Text style={styles.statValue}>{String(value)}</Text>
      <Text style={styles.statLabel}>{label}</Text>
    </View>
  );
}
function BenefitTile({
  icon,
  title,
  body,
}: {
  icon: React.ReactNode;
  title: string;
  body: string;
}) {
  return (
    <View style={styles.getTile}>
      <View style={styles.getIcon}>{icon}</View>
      <Text style={styles.getTitle}>{title}</Text>
      <Text style={styles.getBody}>{body}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  center: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
    gap: 14,
  },
  stateText: {
    color: C.muted,
    fontSize: 14,
    lineHeight: 21,
    textAlign: 'center',
  },
  emptyTitle: {
    color: C.dark,
    fontSize: 18,
    fontWeight: '800',
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: C.button,
    paddingHorizontal: 20,
    paddingVertical: 11,
    borderRadius: 11,
  },
  retryText: { color: C.white, fontSize: 14, fontWeight: '800' },
  hero: {
    backgroundColor: C.primary,
    paddingHorizontal: 22,
    paddingTop: 25,
    paddingBottom: 26,
    overflow: 'hidden',
  },
  heroGlow: {
    position: 'absolute',
    width: 220,
    height: 220,
    borderRadius: 110,
    right: -75,
    top: -95,
    backgroundColor: 'rgba(255,215,120,0.12)',
  },
  heroTopline: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  heroEyebrow: {
    color: '#FFD978',
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 1.5,
  },
  heroTitle: {
    color: C.white,
    fontSize: 27,
    lineHeight: 35,
    fontWeight: '900',
    marginTop: 12,
  },
  heroSubtitle: {
    color: 'rgba(255,255,255,0.88)',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 8,
  },
  heroPill: {
    alignSelf: 'flex-start',
    marginTop: 16,
    borderWidth: 1,
    borderColor: 'rgba(255,215,120,0.55)',
    backgroundColor: 'rgba(255,255,255,0.10)',
    borderRadius: 22,
    paddingHorizontal: 12,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  heroPillText: {
    color: '#FFE7AD',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.7,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    gap: 15,
    paddingBottom: 20,
  },
  imageCard: {
    height: 220,
    borderRadius: 19,
    overflow: 'hidden',
    backgroundColor: C.pale,
    borderWidth: 1,
    borderColor: C.border,
  },
  mainImage: { width: '100%', height: '100%' },
  mainImageFallback: {
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
  },
  fallbackLabel: { color: C.primary, fontWeight: '900', letterSpacing: 3 },
  imageBadge: {
    position: 'absolute',
    top: 12,
    left: 12,
    backgroundColor: C.orange,
    borderRadius: 20,
    paddingHorizontal: 12,
    paddingVertical: 7,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  imageBadgeText: { color: C.white, fontSize: 11, fontWeight: '900' },
  detailTitle: {
    color: C.dark,
    fontSize: 25,
    lineHeight: 32,
    fontWeight: '900',
  },
  vipTag: {
    alignSelf: 'flex-start',
    backgroundColor: C.orange,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
  },
  vipTagText: { color: C.white, fontSize: 11, fontWeight: '900' },
  metaGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: C.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    paddingVertical: 14,
    paddingHorizontal: 10,
    gap: 8,
  },
  metaItem: {
    flex: 1,
    minWidth: '28%',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 3,
  },
  metaLabel: {
    color: C.muted,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.7,
    textAlign: 'center',
  },
  metaValue: {
    color: C.dark,
    fontSize: 12,
    lineHeight: 17,
    fontWeight: '800',
    textAlign: 'center',
  },
  templeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    backgroundColor: '#F4F7FF',
    borderColor: '#D9E3F5',
    borderWidth: 1,
    borderRadius: 15,
  },
  templeIcon: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  templeLabel: { color: C.muted, fontSize: 11, fontWeight: '700' },
  templeValue: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '800',
    lineHeight: 20,
    marginTop: 3,
  },
  countdownCard: {
    backgroundColor: '#FFF2E5',
    borderColor: '#F0D2B4',
    borderWidth: 1,
    borderRadius: 15,
    padding: 16,
    alignItems: 'center',
    gap: 7,
  },
  countdownLabel: { color: C.muted, fontSize: 12, fontWeight: '800' },
  countdownValue: {
    color: C.primary,
    fontSize: 18,
    fontWeight: '900',
    textAlign: 'center',
  },
  sectionHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginTop: 4,
  },
  sectionIcon: {
    width: 35,
    height: 35,
    borderRadius: 11,
    backgroundColor: '#FBE9DD',
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: { color: C.dark, fontSize: 19, fontWeight: '900', flex: 1 },
  infoCard: {
    backgroundColor: C.card,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
    gap: 12,
  },
  descriptionText: { color: C.muted, fontSize: 14, lineHeight: 22 },
  benefitRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  benefitCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: C.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  benefitText: {
    flex: 1,
    color: C.dark,
    fontSize: 14,
    lineHeight: 21,
    fontWeight: '600',
  },
  panditCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 14,
    padding: 16,
    borderRadius: 17,
    backgroundColor: '#FFF9ED',
    borderWidth: 1,
    borderColor: '#F0DEB8',
  },
  panditAvatar: {
    width: 58,
    height: 58,
    borderRadius: 29,
    backgroundColor: '#FCE9C8',
    alignItems: 'center',
    justifyContent: 'center',
  },
  panditAvatarText: { color: C.primary, fontSize: 29, fontWeight: '900' },
  panditName: { color: C.dark, fontSize: 17, fontWeight: '900' },
  panditTitle: { color: C.muted, fontSize: 13, marginTop: 3 },
  panditLocation: { color: C.muted, fontSize: 12, marginTop: 3 },
  verifiedRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    marginTop: 7,
  },
  verifiedText: { color: C.green, fontSize: 12, fontWeight: '800' },
  panditStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    backgroundColor: C.card,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    padding: 12,
    gap: 8,
  },
  statItem: { flex: 1, minWidth: '28%', alignItems: 'center', gap: 5 },
  statValue: {
    color: C.dark,
    fontSize: 16,
    fontWeight: '900',
    textAlign: 'center',
  },
  statLabel: {
    color: C.muted,
    fontSize: 10,
    fontWeight: '700',
    textAlign: 'center',
  },
  packageSection: { gap: 14, marginTop: 4 },
  packageCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: 'rgba(232,98,10,0.28)',
    overflow: 'hidden',
    elevation: 2,
    shadowColor: C.dark,
    shadowOpacity: 0.06,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 2 },
  },
  packageBadge: {
    backgroundColor: C.gold,
    paddingHorizontal: 13,
    paddingVertical: 8,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 6,
  },
  packageBadgeText: { color: C.white, fontSize: 11, fontWeight: '900' },
  packageTop: {
    padding: 14,
    backgroundColor: '#FFF9F2',
    flexDirection: 'row',
    gap: 12,
    alignItems: 'center',
  },
  packageInfo: { flex: 1, gap: 5 },
  packageName: {
    color: C.dark,
    fontSize: 19,
    lineHeight: 25,
    fontWeight: '900',
  },
  packageDevotees: { color: C.muted, fontSize: 13, fontWeight: '700' },
  priceCaption: {
    color: C.muted,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
    marginTop: 7,
  },
  priceRow: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  offerPrice: { color: C.orange, fontSize: 23, fontWeight: '900' },
  actualPrice: {
    color: '#9B8A81',
    fontSize: 14,
    textDecorationLine: 'line-through',
    fontWeight: '600',
  },
  packageImage: {
    width: 104,
    height: 92,
    borderRadius: 14,
    backgroundColor: C.pale,
  },
  packageImageFallback: { alignItems: 'center', justifyContent: 'center' },
  packageDescription: {
    color: C.muted,
    fontSize: 13,
    lineHeight: 20,
    paddingHorizontal: 15,
    paddingTop: 13,
  },
  packageFeatures: {
    padding: 15,
    borderTopWidth: 1,
    borderTopColor: C.border,
    gap: 9,
  },
  packageFeaturesTitle: {
    color: C.dark,
    fontSize: 14,
    fontWeight: '900',
    marginBottom: 2,
  },
  featureRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 8 },
  featureText: { color: C.muted, fontSize: 13, lineHeight: 19, flex: 1 },
  packageButton: {
    backgroundColor: C.button,
    margin: 14,
    marginTop: 0,
    borderRadius: 12,
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 12,
  },
  packageButtonText: {
    color: C.white,
    fontSize: 14,
    fontWeight: '900',
    flex: 1,
    textAlign: 'center',
  },
  stateCard: {
    minHeight: 150,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
    gap: 12,
  },
  whatSection: {
    backgroundColor: '#FFF4E9',
    borderRadius: 18,
    padding: 16,
    gap: 8,
  },
  centerTitle: {
    color: C.dark,
    fontSize: 21,
    lineHeight: 28,
    fontWeight: '900',
    textAlign: 'center',
  },
  centerSubtitle: {
    color: C.muted,
    fontSize: 13,
    lineHeight: 19,
    textAlign: 'center',
  },
  getGrid: { gap: 10, marginTop: 10 },
  getTile: {
    backgroundColor: C.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: 'rgba(232,98,10,0.20)',
    padding: 13,
    alignItems: 'center',
    gap: 6,
  },
  getIcon: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: '#FFF0E4',
    alignItems: 'center',
    justifyContent: 'center',
  },
  getTitle: { color: C.dark, fontSize: 14, fontWeight: '900' },
  getBody: {
    color: C.muted,
    fontSize: 12,
    lineHeight: 18,
    textAlign: 'center',
  },
  exclusiveCard: {
    backgroundColor: '#FFF0E2',
    borderRadius: 17,
    borderWidth: 1,
    borderColor: 'rgba(232,98,10,0.35)',
    padding: 16,
    gap: 13,
  },
  exclusiveHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    justifyContent: 'center',
    marginBottom: 3,
  },
  exclusiveTitle: { color: C.dark, fontSize: 18, fontWeight: '900' },
  exclusiveRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  exclusiveCheck: {
    width: 22,
    height: 22,
    borderRadius: 11,
    backgroundColor: C.orange,
    alignItems: 'center',
    justifyContent: 'center',
  },
  exclusiveText: {
    flex: 1,
    color: C.dark,
    fontSize: 13,
    lineHeight: 20,
    fontWeight: '600',
  },
  blessingsSection: { gap: 10 },
  blessingRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    backgroundColor: '#FFF1E3',
    borderWidth: 1,
    borderColor: 'rgba(232,98,10,0.25)',
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: 12,
  },
  blessingStar: {
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: C.orange,
    color: C.white,
    textAlign: 'center',
    textAlignVertical: 'center',
    fontSize: 14,
    overflow: 'hidden',
  },
  blessingText: { color: '#5A2805', fontSize: 13, fontWeight: '700', flex: 1 },
  faqSection: { gap: 12 },
  faqTabs: { flexDirection: 'row', gap: 9 },
  faqTab: {
    flex: 1,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: 'rgba(232,98,10,0.35)',
    backgroundColor: '#FFF1E3',
    paddingVertical: 10,
    alignItems: 'center',
  },
  faqTabActive: { backgroundColor: C.orange, borderColor: C.orange },
  faqTabText: { color: '#5A2805', fontSize: 12, fontWeight: '800' },
  faqTabTextActive: { color: C.white },
  faqItem: {
    backgroundColor: C.card,
    borderRadius: 13,
    borderWidth: 1,
    borderColor: 'rgba(232,98,10,0.25)',
    overflow: 'hidden',
  },
  faqItemOpen: { backgroundColor: '#FFF1E3', borderColor: C.orange },
  faqQuestion: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 14,
  },
  faqQuestionText: {
    color: '#5A2805',
    fontSize: 13,
    fontWeight: '800',
    flex: 1,
    lineHeight: 19,
  },
  faqAnswer: {
    color: '#6B3A1E',
    fontSize: 12,
    lineHeight: 19,
    paddingHorizontal: 14,
    paddingBottom: 14,
  },
});
