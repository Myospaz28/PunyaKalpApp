import React from 'react';
import {
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CheckCircle2, Home, ClipboardCheck, CalendarCheck } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import AppHeader from '../../components/common/AppHeader';
import { useAuth } from '../../context/AuthContext';
import type { Language } from '../../types/auth.types';
import type { BookingStackParamList } from '../../types/booking.types';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'ChadhavaBookingSuccess'>;

const C = {
  primary: '#8B1A1A',
  dark: '#3D0C02',
  orange: '#E8620A',
  gold: '#C8960C',
  cream: '#FFF9F5',
  white: '#FFFFFF',
  card: '#FFFBF7',
  muted: '#80675B',
  border: 'rgba(61,12,2,0.12)',
  success: '#397A32',
  successBg: '#F0F8E9',
  pending: '#946200',
  pendingBg: '#FFF4D8',
};

const COPY = {
  en: {
    title: 'Chadhava booking submitted!',
    subtitle: 'Your Chadhava booking request has been received.',
    pending: 'Pending verification',
    pendingText: 'Your payment proof has been submitted. Our team will verify it and update your booking status.',
    bookingId: 'Booking ID',
    paymentId: 'Payment reference',
    pooja: 'Pooja',
    date: 'Pooja date',
    amount: 'Amount submitted',
    next: 'What happens next?',
    nextText: 'Keep your booking ID safe. Our team will verify the payment proof and confirm your booking after review.',
    home: 'Back to Home',
    bookings: 'View My Bookings',
  },
  hi: {
    title: 'चढ़ावा बुकिंग सबमिट हो गई!',
    subtitle: 'आपकी चढ़ावा बुकिंग का अनुरोध प्राप्त हो गया है।',
    pending: 'सत्यापन बाकी है',
    pendingText: 'आपका पेमेंट प्रमाण जमा हो गया है। हमारी टीम इसकी जांच करके बुकिंग का स्टेटस अपडेट करेगी।',
    bookingId: 'बुकिंग ID',
    paymentId: 'पेमेंट रेफरेंस',
    pooja: 'पूजा',
    date: 'पूजा की तारीख',
    amount: 'जमा की गई राशि',
    next: 'अब आगे क्या होगा?',
    nextText: 'अपनी बुकिंग ID सुरक्षित रखें। टीम पेमेंट प्रमाण की जांच करने के बाद बुकिंग कन्फर्म करेगी।',
    home: 'होम पर जाएं',
    bookings: 'मेरी बुकिंग देखें',
  },
  mr: {
    title: 'चढावा बुकिंग सबमिट झाली!',
    subtitle: 'तुमची चढावा बुकिंग विनंती प्राप्त झाली आहे.',
    pending: 'पडताळणी बाकी',
    pendingText: 'तुमचा पेमेंट पुरावा सबमिट झाला आहे. आमची टीम तपशील तपासून बुकिंगची स्थिती अपडेट करेल.',
    bookingId: 'बुकिंग ID',
    paymentId: 'पेमेंट संदर्भ',
    pooja: 'पूजा',
    date: 'पूजेची तारीख',
    amount: 'सबमिट केलेली रक्कम',
    next: 'पुढे काय होईल?',
    nextText: 'तुमचा बुकिंग ID सुरक्षित ठेवा. टीम पेमेंट पुरावा तपासल्यानंतर बुकिंगची पुष्टी करेल.',
    home: 'होमवर जा',
    bookings: 'माझ्या बुकिंग पहा',
  },
} as const;

export default function ChadhavaBookingSuccessScreen({
  language,
  route,
  navigation,
}: Props) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth() as any;
  const t = COPY[language] ?? COPY.en;
  const { bookingId, paymentId, amount, selectedPooja, selectedDate } = route.params;

  const poojaName =
    selectedPooja?.name ?? selectedPooja?.pooja_name ?? selectedPooja?.title ?? '-';

  const date = selectedDate
    ? new Date(`${selectedDate.slice(0, 10)}T00:00:00`).toLocaleDateString(
        language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
      )
    : '-';

  const resetFlow = () => {
    navigation.reset({ index: 0, routes: [{ name: 'PoojaList' }] });
  };

  const goHome = () => {
    resetFlow();
    const tabs: any = navigation.getParent();
    tabs?.navigate?.('Home');
  };

  const goBookings = () => {
    resetFlow();
    const tabs: any = navigation.getParent();
    tabs?.navigate?.('Bookings');
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={C.white} />
      <AppHeader
        isLoggedIn={!!user}
        onMenuPress={goHome}
        onBrandPress={goHome}
        onProfilePress={() => (navigation as any).navigate('Profile')}
        onLoginPress={() => {
          const root: any = navigation.getParent()?.getParent() ?? navigation.getParent();
          root?.navigate?.('Auth', { screen: 'Login' });
        }}
      />

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: Math.max(insets.bottom, 16) + 22 },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.hero}>
          <View style={styles.checkCircle}>
            <CheckCircle2 size={48} color={C.success} strokeWidth={2.5} />
          </View>
          <Text style={styles.eyebrow}>PUNYAKALP · CHADHAVA</Text>
          <Text style={styles.title}>{t.title}</Text>
          <Text style={styles.subtitle}>{t.subtitle}</Text>
          <View style={styles.statusPill}>
            <View style={styles.dot} />
            <Text style={styles.statusText}>{t.pending}</Text>
          </View>
        </View>

        <View style={styles.card}>
          <View style={styles.cardHeading}>
            <ClipboardCheck size={20} color={C.primary} />
            <Text style={styles.cardTitle}>{t.pending}</Text>
          </View>
          <Text style={styles.body}>{t.pendingText}</Text>
          <View style={styles.separator} />
          <Detail label={t.bookingId} value={bookingId} />
          <Detail label={t.paymentId} value={paymentId} />
          <Detail label={t.pooja} value={poojaName} />
          <Detail label={t.date} value={date} />
          <View style={styles.amountRow}>
            <Text style={styles.amountLabel}>{t.amount}</Text>
            <Text style={styles.amountValue}>₹{Number(amount || 0).toLocaleString('en-IN')}</Text>
          </View>
        </View>

        <View style={styles.nextCard}>
          <Text style={styles.nextTitle}>{t.next}</Text>
          <Text style={styles.body}>{t.nextText}</Text>
        </View>

        <TouchableOpacity style={styles.primaryButton} onPress={goBookings} activeOpacity={0.85}>
          <CalendarCheck color={C.white} size={19} />
          <Text style={styles.primaryText}>{t.bookings}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.secondaryButton} onPress={goHome} activeOpacity={0.85}>
          <Home color={C.primary} size={18} />
          <Text style={styles.secondaryText}>{t.home}</Text>
        </TouchableOpacity>
      </ScrollView>
    </View>
  );
}

function Detail({ label, value }: { label: string; value: unknown }) {
  return (
    <View style={styles.detailRow}>
      <Text style={styles.detailLabel}>{label}</Text>
      <Text style={styles.detailValue} selectable>{String(value || '-')}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  content: { paddingHorizontal: 18, paddingTop: 15, gap: 15 },
  hero: { alignItems: 'center', paddingVertical: 8 },
  checkCircle: {
    width: 86, height: 86, borderRadius: 43,
    backgroundColor: C.successBg, borderWidth: 1, borderColor: '#D7E9CC',
    alignItems: 'center', justifyContent: 'center', marginBottom: 13,
  },
  eyebrow: { color: C.orange, fontSize: 10, fontWeight: '900', letterSpacing: 1.7 },
  title: { color: C.dark, fontSize: 25, lineHeight: 33, fontWeight: '900', textAlign: 'center', marginTop: 6 },
  subtitle: { color: C.muted, fontSize: 14, lineHeight: 21, textAlign: 'center', marginTop: 5 },
  statusPill: {
    flexDirection: 'row', alignItems: 'center', gap: 8,
    backgroundColor: C.pendingBg, borderWidth: 1, borderColor: '#F1D99C',
    paddingHorizontal: 14, paddingVertical: 8, borderRadius: 22, marginTop: 13,
  },
  dot: { width: 8, height: 8, borderRadius: 4, backgroundColor: C.pending },
  statusText: { color: C.pending, fontSize: 12, fontWeight: '900' },
  card: {
    backgroundColor: C.card, borderRadius: 19, padding: 17,
    borderWidth: 1, borderColor: C.border, gap: 13,
  },
  cardHeading: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  cardTitle: { color: C.dark, fontSize: 17, fontWeight: '900' },
  body: { color: C.muted, fontSize: 13, lineHeight: 20 },
  separator: { height: 1, backgroundColor: C.border },
  detailRow: { flexDirection: 'row', justifyContent: 'space-between', gap: 12 },
  detailLabel: { color: C.muted, fontSize: 13, flex: 0.9 },
  detailValue: { color: C.dark, fontSize: 13, fontWeight: '800', flex: 1.4, textAlign: 'right' },
  amountRow: {
    borderTopWidth: 1, borderTopColor: C.border, paddingTop: 13,
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
  },
  amountLabel: { color: C.dark, fontSize: 14, fontWeight: '800' },
  amountValue: { color: C.primary, fontSize: 23, fontWeight: '900' },
  nextCard: { backgroundColor: '#FFF5E8', borderRadius: 17, padding: 16, borderWidth: 1, borderColor: '#F0D9B8', gap: 7 },
  nextTitle: { color: C.dark, fontSize: 16, fontWeight: '900' },
  primaryButton: {
    minHeight: 53, backgroundColor: C.primary, borderRadius: 14,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10,
  },
  primaryText: { color: C.white, fontSize: 15, fontWeight: '900' },
  secondaryButton: {
    minHeight: 51, backgroundColor: C.white, borderRadius: 14,
    borderWidth: 1.3, borderColor: C.primary,
    flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 9,
  },
  secondaryText: { color: C.primary, fontSize: 14, fontWeight: '900' },
});
