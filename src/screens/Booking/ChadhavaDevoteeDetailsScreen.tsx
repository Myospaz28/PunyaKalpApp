import React, { useMemo, useState } from 'react';
import {
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Switch,
  Text,
  TextInput,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Gift, UserRound } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import AppHeader from '../../components/common/AppHeader';
import { useAuth } from '../../context/AuthContext';
import type { Language } from '../../types/auth.types';
import type { BookingStackParamList } from '../../types/booking.types';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'ChadhavaDevoteeDetails'>;

type AddedItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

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
  pale: '#F5E0CC',
};

const COPY = {
  en: {
    title: 'Devotee Details',
    subtitle: 'Enter the contact details for your Chadhava booking.',
    contact: 'Contact details',
    name: 'Full name *',
    phone: 'Mobile number *',
    email: 'Email address',
    gotra: 'Gotra',
    notes: 'Special instructions',
    whatsapp: 'WhatsApp updates',
    whatsappInfo: 'Send booking updates on WhatsApp',
    alternate: 'Use a different WhatsApp number',
    alternatePhone: 'Alternate WhatsApp number',
    selected: 'Selected Chadhava',
    total: 'Chadhava total',
    continue: 'Continue to Payment',
    required: 'Enter your name and a valid 10-digit mobile number.',
    alternateRequired: 'Enter a valid 10-digit alternate WhatsApp number.',
  },
  hi: {
    title: 'भक्तों का विवरण',
    subtitle: 'चढ़ावा बुकिंग के लिए संपर्क जानकारी भरें।',
    contact: 'संपर्क विवरण',
    name: 'पूरा नाम *',
    phone: 'मोबाइल नंबर *',
    email: 'ईमेल पता',
    gotra: 'गोत्र',
    notes: 'विशेष निर्देश',
    whatsapp: 'व्हाट्सऐप अपडेट',
    whatsappInfo: 'व्हाट्सऐप पर बुकिंग अपडेट भेजें',
    alternate: 'दूसरा व्हाट्सऐप नंबर इस्तेमाल करें',
    alternatePhone: 'वैकल्पिक व्हाट्सऐप नंबर',
    selected: 'चुना गया चढ़ावा',
    total: 'चढ़ावा कुल',
    continue: 'पेमेंट पर जाएं',
    required: 'अपना नाम और सही 10 अंकों का मोबाइल नंबर दर्ज करें।',
    alternateRequired: 'सही 10 अंकों का वैकल्पिक व्हाट्सऐप नंबर दर्ज करें।',
  },
  mr: {
    title: 'भक्तांची माहिती',
    subtitle: 'चढावा बुकिंगसाठी संपर्क माहिती भरा.',
    contact: 'संपर्क तपशील',
    name: 'पूर्ण नाव *',
    phone: 'मोबाइल नंबर *',
    email: 'ईमेल पत्ता',
    gotra: 'गोत्र',
    notes: 'विशेष सूचना',
    whatsapp: 'व्हॉट्सअॅप अपडेट',
    whatsappInfo: 'व्हॉट्सअॅपवर बुकिंग अपडेट पाठवा',
    alternate: 'वेगळा व्हॉट्सअॅप नंबर वापरा',
    alternatePhone: 'पर्यायी व्हॉट्सअॅप नंबर',
    selected: 'निवडलेला चढावा',
    total: 'चढावा एकूण',
    continue: 'पेमेंटकडे जा',
    required: 'तुमचे नाव आणि योग्य 10 अंकी मोबाइल नंबर भरा.',
    alternateRequired: 'योग्य 10 अंकी पर्यायी व्हॉट्सअॅप नंबर भरा.',
  },
} as const;

const createBookingId = () =>
  `CHD${Date.now().toString().slice(-8)}${Math.floor(10 + Math.random() * 90)}`;

export default function ChadhavaDevoteeDetailsScreen({
  language,
  route,
  navigation,
}: Props) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth() as any;
  const t = COPY[language] ?? COPY.en;
  const { selectedPooja, selectedDate, addedItems } = route.params;

  const [name, setName] = useState(String(user?.name ?? ''));
  const [phone, setPhone] = useState(String(user?.mobile_number ?? user?.phone ?? ''));
  const [email, setEmail] = useState(String(user?.email ?? ''));
  const [gotra, setGotra] = useState('');
  const [notes, setNotes] = useState('');
  const [whatsappUpdates, setWhatsappUpdates] = useState(true);
  const [useAlternateWhatsapp, setUseAlternateWhatsapp] = useState(false);
  const [alternateWhatsapp, setAlternateWhatsapp] = useState('');

  const totalItems = useMemo(
    () => (addedItems ?? []).reduce((sum: number, item: AddedItem) => sum + Number(item.quantity || 0), 0),
    [addedItems],
  );
  const totalAmount = useMemo(
    () => (addedItems ?? []).reduce((sum: number, item: AddedItem) => sum + Number(item.price || 0) * Number(item.quantity || 0), 0),
    [addedItems],
  );

  const openLogin = () => {
    const root: any = navigation.getParent()?.getParent() ?? navigation.getParent();
    root?.navigate?.('Auth', { screen: 'Login' });
  };

  const handleContinue = () => {
    const cleanPhone = phone.replace(/\D/g, '');
    const cleanAlternate = alternateWhatsapp.replace(/\D/g, '');

    if (!name.trim() || cleanPhone.length !== 10) {
      Alert.alert(t.title, t.required);
      return;
    }
    if (useAlternateWhatsapp && cleanAlternate.length !== 10) {
      Alert.alert(t.title, t.alternateRequired);
      return;
    }
    if (!addedItems?.length) {
      Alert.alert(t.title, 'Please select at least one Chadhava item.');
      navigation.goBack();
      return;
    }

    const form = {
      name: name.trim(),
      phone: cleanPhone,
      email: email.trim(),
      gotra: gotra.trim(),
      devotees: 1,
      notes: notes.trim(),
      whatsapp_updates: whatsappUpdates,
      whatsapp_number: useAlternateWhatsapp ? cleanAlternate : cleanPhone,
      alternate_whatsapp_number: useAlternateWhatsapp ? cleanAlternate : '',
    };

    const devoteeDetails = [
      {
        name: name.trim(),
        rashi: '',
        gotra: gotra.trim(),
      },
    ];

    navigation.navigate('Payment', {
      selectedPooja,
      selectedPackage: null,
      selectedDate: selectedDate || '',
      form,
      devoteeDetails,
      addedItems,
      bookingId: createBookingId(),
      bookingType: 'chadhava',
    });
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" backgroundColor={C.white} />
      <AppHeader
        isLoggedIn={!!user}
        showBackButton
        onBackPress={() => navigation.goBack()}
        onMenuPress={() => navigation.goBack()}
        onLoginPress={openLogin}
        onProfilePress={() => (navigation as any).navigate('Profile')}
        onBrandPress={() => navigation.popToTop()}
      />

      <View style={styles.heading}>
        <Text style={styles.eyebrow}>CHADHAVA BOOKING</Text>
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>{t.subtitle}</Text>
      </View>

      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={[
            styles.content,
            { paddingBottom: Math.max(insets.bottom, 18) + 20 },
          ]}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.summaryCard}>
            <View style={styles.sectionHeading}>
              <Gift size={19} color={C.orange} />
              <Text style={styles.sectionTitle}>{t.selected}</Text>
            </View>
            <Text style={styles.poojaName}>
              {selectedPooja?.name ?? selectedPooja?.pooja_name ?? selectedPooja?.title ?? 'Pooja'}
            </Text>
            {(addedItems as AddedItem[]).map(item => (
              <View key={item.id} style={styles.itemRow}>
                <View style={styles.itemInfo}>
                  <Text style={styles.itemName}>{item.name}</Text>
                  <Text style={styles.itemMeta}>
                    ₹{Number(item.price).toLocaleString('en-IN')} × {item.quantity}
                  </Text>
                </View>
                <Text style={styles.itemTotal}>
                  ₹{(Number(item.price) * Number(item.quantity)).toLocaleString('en-IN')}
                </Text>
              </View>
            ))}
            <View style={styles.totalRow}>
              <Text style={styles.totalLabel}>{t.total} ({totalItems} items)</Text>
              <Text style={styles.totalValue}>₹{totalAmount.toLocaleString('en-IN')}</Text>
            </View>
          </View>

          <View style={styles.formCard}>
            <View style={styles.sectionHeading}>
              <UserRound size={19} color={C.orange} />
              <Text style={styles.sectionTitle}>{t.contact}</Text>
            </View>

            <Field label={t.name} value={name} onChangeText={setName} />
            <Field
              label={t.phone}
              value={phone}
              onChangeText={value => setPhone(value.replace(/\D/g, '').slice(0, 10))}
              keyboardType="phone-pad"
              maxLength={10}
            />
            <Field
              label={t.email}
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />
            <Field label={t.gotra} value={gotra} onChangeText={setGotra} />
            <Field label={t.notes} value={notes} onChangeText={setNotes} multiline />

            <View style={styles.switchRow}>
              <View style={styles.switchTextWrap}>
                <Text style={styles.switchTitle}>{t.whatsapp}</Text>
                <Text style={styles.switchSubtitle}>{t.whatsappInfo}</Text>
              </View>
              <Switch
                value={whatsappUpdates}
                onValueChange={setWhatsappUpdates}
                trackColor={{ false: '#D9C9BE', true: '#E9B18D' }}
                thumbColor={whatsappUpdates ? C.orange : '#F5F5F5'}
              />
            </View>

            <View style={styles.switchRow}>
              <Text style={styles.switchTitle}>{t.alternate}</Text>
              <Switch
                value={useAlternateWhatsapp}
                onValueChange={setUseAlternateWhatsapp}
                trackColor={{ false: '#D9C9BE', true: '#E9B18D' }}
                thumbColor={useAlternateWhatsapp ? C.orange : '#F5F5F5'}
              />
            </View>

            {useAlternateWhatsapp && (
              <Field
                label={t.alternatePhone}
                value={alternateWhatsapp}
                onChangeText={value => setAlternateWhatsapp(value.replace(/\D/g, '').slice(0, 10))}
                keyboardType="phone-pad"
                maxLength={10}
              />
            )}
          </View>

          <Pressable style={styles.continueButton} onPress={handleContinue}>
            <Text style={styles.continueText}>{t.continue}</Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

function Field({
  label,
  value,
  onChangeText,
  keyboardType = 'default',
  autoCapitalize = 'words',
  maxLength,
  multiline = false,
}: {
  label: string;
  value: string;
  onChangeText: (value: string) => void;
  keyboardType?: 'default' | 'email-address' | 'phone-pad';
  autoCapitalize?: 'none' | 'sentences' | 'words';
  maxLength?: number;
  multiline?: boolean;
}) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        onChangeText={onChangeText}
        placeholder={label.replace(' *', '')}
        placeholderTextColor="#A18A7E"
        keyboardType={keyboardType}
        autoCapitalize={autoCapitalize}
        maxLength={maxLength}
        multiline={multiline}
        textAlignVertical={multiline ? 'top' : 'center'}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  flex: { flex: 1 },
  heading: { paddingHorizontal: 20, paddingTop: 17, paddingBottom: 10 },
  eyebrow: { color: C.orange, fontSize: 10, fontWeight: '900', letterSpacing: 1.5, marginBottom: 7 },
  title: { color: C.dark, fontSize: 27, lineHeight: 34, fontWeight: '900' },
  subtitle: { color: C.muted, fontSize: 14, lineHeight: 21, marginTop: 5 },
  content: { paddingHorizontal: 16, paddingTop: 7, gap: 14 },
  summaryCard: {
    backgroundColor: C.card,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
    gap: 11,
  },
  formCard: {
    backgroundColor: C.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    padding: 16,
    gap: 13,
  },
  sectionHeading: { flexDirection: 'row', alignItems: 'center', gap: 9 },
  sectionTitle: { color: C.dark, fontSize: 17, fontWeight: '900' },
  poojaName: { color: C.primary, fontSize: 14, fontWeight: '800' },
  itemRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 7,
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },
  itemInfo: { flex: 1 },
  itemName: { color: C.dark, fontSize: 13, fontWeight: '800' },
  itemMeta: { color: C.muted, fontSize: 11, marginTop: 3 },
  itemTotal: { color: C.primary, fontSize: 13, fontWeight: '900' },
  totalRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: 5,
  },
  totalLabel: { color: C.muted, fontSize: 12, fontWeight: '800', flex: 1 },
  totalValue: { color: C.primary, fontSize: 20, fontWeight: '900' },
  field: { gap: 6 },
  label: { color: C.dark, fontSize: 13, fontWeight: '800' },
  input: {
    minHeight: 48,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: '#FFFCF9',
    paddingHorizontal: 13,
    color: C.dark,
    fontSize: 14,
  },
  multiline: { minHeight: 88, paddingTop: 12 },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingTop: 12,
  },
  switchTextWrap: { flex: 1 },
  switchTitle: { color: C.dark, fontSize: 13, fontWeight: '800', flex: 1 },
  switchSubtitle: { color: C.muted, fontSize: 11, marginTop: 3 },
  continueButton: {
    minHeight: 52,
    borderRadius: 14,
    backgroundColor: C.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  continueText: { color: C.white, fontSize: 15, fontWeight: '900' },
});
