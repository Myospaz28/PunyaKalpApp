import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { Minus, Plus, ShoppingBag } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import api from '../../services/api';
import AppHeader from '../../components/common/AppHeader';
import { useAuth } from '../../context/AuthContext';
import type { Language } from '../../types/auth.types';
import type { BookingStackParamList } from '../../types/booking.types';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'ChadhavaOnlySelection'>;

type AnyRecord = Record<string, any>;
type ChadhavaItem = {
  id: string;
  name: string;
  description: string;
  badge: string;
  price: number;
  image: string;
};
type AddedItem = ChadhavaItem & { quantity: number };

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
    title: 'Select Chadhava',
    subtitle: 'Choose sacred offerings for your selected pooja.',
    loading: 'Loading offerings...',
    empty: 'No chadhava items are available for this pooja.',
    retry: 'Retry',
    add: 'Add',
    selected: 'Selected items',
    total: 'Total amount',
    continue: 'Continue',
    select: 'Please add at least one chadhava item.',
    perItem: 'per item',
    noImage: 'Offering',
    failed: 'Unable to load chadhava items.',
  },
  hi: {
    title: 'चढ़ावा चुनें',
    subtitle: 'चुनी हुई पूजा के लिए पवित्र चढ़ावा चुनें।',
    loading: 'चढ़ावा लोड हो रहा है...',
    empty: 'इस पूजा के लिए चढ़ावा उपलब्ध नहीं है।',
    retry: 'फिर कोशिश करें',
    add: 'जोड़ें',
    selected: 'चुनी गई वस्तुएं',
    total: 'कुल राशि',
    continue: 'आगे बढ़ें',
    select: 'कृपया कम से कम एक चढ़ावा चुनें।',
    perItem: 'प्रति वस्तु',
    noImage: 'चढ़ावा',
    failed: 'चढ़ावा लोड नहीं हो सका।',
  },
  mr: {
    title: 'चढावा निवडा',
    subtitle: 'निवडलेल्या पूजेसाठी पवित्र चढावा निवडा.',
    loading: 'चढावा लोड होत आहे...',
    empty: 'या पूजेसाठी चढावा उपलब्ध नाही.',
    retry: 'पुन्हा प्रयत्न करा',
    add: 'जोडा',
    selected: 'निवडलेल्या वस्तू',
    total: 'एकूण रक्कम',
    continue: 'पुढे जा',
    select: 'कृपया किमान एक चढावा निवडा.',
    perItem: 'प्रति वस्तू',
    noImage: 'चढावा',
    failed: 'चढावा लोड करता आला नाही.',
  },
} as const;

const getText = (value: any): string =>
  typeof value === 'string' || typeof value === 'number'
    ? String(value).trim()
    : '';

const resolveImage = (value: any): string => {
  const path = getText(value);
  if (!path) return '';
  if (/^https?:\/\//i.test(path)) return path;
  if (path.startsWith('//')) return `https:${path}`;
  const origin = String(api.defaults.baseURL ?? '')
    .replace(/\/api\/?$/i, '')
    .replace(/\/+$/, '');
  return origin ? `${origin}/${path.replace(/^\/+/, '')}` : path;
};

export default function ChadhavaSelectionOnlyScreen({
  language,
  route,
  navigation,
}: Props) {
  const insets = useSafeAreaInsets();
  const { user } = useAuth() as any;
  const t = COPY[language] ?? COPY.en;
  const { selectedPooja } = route.params;
  const poojaId = String(selectedPooja?.pooja_id ?? selectedPooja?.id ?? '');

  const [items, setItems] = useState<ChadhavaItem[]>([]);
  const [addedItems, setAddedItems] = useState<AddedItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const localize = useCallback(
    (item: AnyRecord, field: string) => {
      if (language === 'en') return getText(item?.[field]);
      const langName = language === 'hi' ? 'hindi' : 'marathi';
      const keys = [
        `${field}_${language}`,
        `${language}_${field}`,
        `${field}${language.toUpperCase()}`,
        `${field}_${langName}`,
        `${langName}_${field}`,
      ];
      for (const key of keys) {
        const value = getText(item?.[key]);
        if (value) return value;
      }
      return getText(item?.[field]);
    },
    [language],
  );

  const loadItems = useCallback(async () => {
    try {
      setLoading(true);
      const response = await api.get('/developables');
      const rows: AnyRecord[] = Array.isArray(response.data)
        ? response.data
        : response.data?.developables ?? response.data?.data ?? [];

      const normalized = rows
        .filter((item: AnyRecord) => {
          const itemPoojaId =
            item.pooja_id ??
            item.poojaId ??
            item.pooja?.pooja_id ??
            item.pooja?.id;
          return String(itemPoojaId ?? '') === poojaId;
        })
        .map((item: AnyRecord, index: number) => ({
          id: String(
            item.id ?? item.developable_id ?? item.developableId ?? index + 1,
          ),
          name: localize(item, 'name') || 'Chadhava',
          description: localize(item, 'description'),
          badge: localize(item, 'badge'),
          price: Number(item.price ?? item.actual_price ?? item.amount ?? 0),
          image: resolveImage(
            item.image_url ?? item.image ?? item.photo ?? item.thumbnail_url,
          ),
        }))
        .filter(item => !!item.id && Number.isFinite(item.price));

      setItems(normalized);
      setAddedItems([]);
    } catch (error: any) {
      console.log('Chadhava API error:', error?.response?.data || error);
      Alert.alert(t.title, t.failed);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, [localize, poojaId, t.failed, t.title]);

  useEffect(() => {
    loadItems();
  }, [loadItems]);

  const updateQuantity = (item: ChadhavaItem, change: number) => {
    setAddedItems(previous => {
      const existing = previous.find(value => value.id === item.id);
      if (!existing && change > 0)
        return [...previous, { ...item, quantity: 1 }];
      return previous
        .map(value =>
          value.id === item.id
            ? { ...value, quantity: Math.max(0, value.quantity + change) }
            : value,
        )
        .filter(value => value.quantity > 0);
    });
  };

  const totalItems = useMemo(
    () => addedItems.reduce((sum, item) => sum + item.quantity, 0),
    [addedItems],
  );
  const totalAmount = useMemo(
    () => addedItems.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [addedItems],
  );

  const continueBooking = () => {
    if (!addedItems.length) {
      Alert.alert(t.title, t.select);
      return;
    }
    navigation.navigate('ChadhavaDevoteeDetails', {
      selectedPooja,
      selectedDate: selectedPooja?.pooja_date
        ? String(selectedPooja.pooja_date).slice(0, 10)
        : '',
      addedItems,
    });
  };

  const openLogin = () => {
    const root: any =
      navigation.getParent()?.getParent() ?? navigation.getParent();
    root?.navigate?.('Auth', { screen: 'Login' });
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="dark-content" />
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
        <View style={styles.eyebrowPill}>
          <ShoppingBag size={13} color={C.orange} />
          <Text style={styles.eyebrow}>PUNYAKALP OFFERINGS</Text>
        </View>
        <Text style={styles.title}>{t.title}</Text>
        <Text style={styles.subtitle}>
          {selectedPooja?.name ?? selectedPooja?.pooja_name ?? ''}
        </Text>
        <Text style={styles.helper}>{t.subtitle}</Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={C.orange} />
          <Text style={styles.helper}>{t.loading}</Text>
        </View>
      ) : items.length === 0 ? (
        <View style={styles.center}>
          <Text style={styles.empty}>{t.empty}</Text>
          <Pressable style={styles.retry} onPress={loadItems}>
            <Text style={styles.retryText}>{t.retry}</Text>
          </Pressable>
        </View>
      ) : (
        <>
          <ScrollView
            contentContainerStyle={styles.list}
            showsVerticalScrollIndicator={false}
          >
            {items.map(item => {
              const selected = addedItems.find(value => value.id === item.id);
              const quantity = selected?.quantity ?? 0;
              const imageFailed = !!failedImages[item.id];

              return (
                <View
                  key={item.id}
                  style={[styles.card, quantity > 0 && styles.selectedCard]}
                >
                  <View style={styles.cardRow}>
                    <View style={styles.details}>
                      {!!item.badge && (
                        <View style={styles.badge}>
                          <Text style={styles.badgeText}>{item.badge}</Text>
                        </View>
                      )}
                      <Text style={styles.itemName}>{item.name}</Text>
                      {!!item.description && (
                        <Text style={styles.description} numberOfLines={3}>
                          {item.description}
                        </Text>
                      )}
                      <Text style={styles.price}>
                        ₹{item.price.toLocaleString('en-IN')}
                      </Text>
                      <Text style={styles.perItem}>{t.perItem}</Text>
                    </View>

                    <View style={styles.actionColumn}>
                      {item.image && !imageFailed ? (
                        <Image
                          source={{ uri: item.image }}
                          style={styles.image}
                          resizeMode="cover"
                          onError={() =>
                            setFailedImages(previous => ({
                              ...previous,
                              [item.id]: true,
                            }))
                          }
                        />
                      ) : (
                        <View style={[styles.image, styles.imageFallback]}>
                          <ShoppingBag size={23} color={C.orange} />
                        </View>
                      )}

                      {quantity === 0 ? (
                        <Pressable
                          style={styles.addButton}
                          onPress={() => updateQuantity(item, 1)}
                        >
                          <Plus size={15} color={C.orange} />
                          <Text style={styles.addText}>{t.add}</Text>
                        </Pressable>
                      ) : (
                        <View style={styles.quantity}>
                          <Pressable
                            style={styles.qtyButton}
                            onPress={() => updateQuantity(item, -1)}
                          >
                            <Minus size={15} color={C.dark} />
                          </Pressable>
                          <Text style={styles.qtyText}>{quantity}</Text>
                          <Pressable
                            style={styles.qtyButton}
                            onPress={() => updateQuantity(item, 1)}
                          >
                            <Plus size={15} color={C.dark} />
                          </Pressable>
                        </View>
                      )}
                    </View>
                  </View>
                </View>
              );
            })}
          </ScrollView>

          {addedItems.length > 0 && (
            <View
              style={[
                styles.footer,
                { paddingBottom: Math.max(insets.bottom, 12) },
              ]}
            >
              <View style={styles.totalRow}>
                <View>
                  <Text style={styles.totalLabel}>
                    {t.selected}: {totalItems}
                  </Text>
                  <Text style={styles.totalAmount}>
                    ₹{totalAmount.toLocaleString('en-IN')}
                  </Text>
                </View>
                <Pressable
                  style={styles.continueButton}
                  onPress={continueBooking}
                >
                  <Text style={styles.continueText}>{t.continue}</Text>
                </Pressable>
              </View>
            </View>
          )}
        </>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: C.cream },
  heading: { paddingHorizontal: 20, paddingTop: 16, paddingBottom: 12 },
  eyebrowPill: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 6,
    backgroundColor: '#FFF0E4',
    borderRadius: 20,
    paddingHorizontal: 10,
    paddingVertical: 6,
    marginBottom: 10,
  },
  eyebrow: {
    color: C.orange,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1.1,
  },
  title: { color: C.dark, fontSize: 27, lineHeight: 34, fontWeight: '900' },
  subtitle: { color: C.primary, fontSize: 15, fontWeight: '800', marginTop: 4 },
  helper: { color: C.muted, fontSize: 13, lineHeight: 19, marginTop: 4 },
  list: { paddingHorizontal: 16, paddingBottom: 18, gap: 13 },
  card: {
    backgroundColor: C.white,
    borderRadius: 18,
    borderWidth: 1,
    borderColor: C.border,
    padding: 13,
  },
  selectedCard: { borderColor: '#E9A16D', backgroundColor: '#FFFCF8' },
  cardRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
  details: { flex: 1, minWidth: 0 },
  badge: {
    alignSelf: 'flex-start',
    backgroundColor: '#FFF1D8',
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: 20,
    marginBottom: 7,
  },
  badgeText: { color: '#B55E17', fontSize: 10, fontWeight: '900' },
  itemName: { color: C.dark, fontSize: 16, lineHeight: 21, fontWeight: '900' },
  description: { color: C.muted, fontSize: 12, lineHeight: 18, marginTop: 5 },
  price: { color: C.orange, fontSize: 17, fontWeight: '900', marginTop: 9 },
  perItem: { color: C.muted, fontSize: 10, marginTop: 2 },
  actionColumn: { width: 106, alignItems: 'center', gap: 9 },
  image: {
    width: 100,
    height: 88,
    borderRadius: 14,
    backgroundColor: '#FFF2E0',
  },
  imageFallback: { alignItems: 'center', justifyContent: 'center' },
  addButton: {
    minWidth: 91,
    minHeight: 35,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#F8B29D',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  addText: { color: C.orange, fontSize: 12, fontWeight: '900' },
  quantity: {
    minHeight: 35,
    borderRadius: 20,
    backgroundColor: '#FFF0E4',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 5,
    minWidth: 96,
  },
  qtyButton: {
    width: 27,
    height: 27,
    borderRadius: 14,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qtyText: { color: C.dark, fontSize: 14, fontWeight: '900' },
  footer: {
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.border,
    paddingHorizontal: 17,
    paddingTop: 12,
  },
  totalRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  totalLabel: { color: C.muted, fontSize: 12, fontWeight: '700' },
  totalAmount: {
    color: C.primary,
    fontSize: 22,
    fontWeight: '900',
    marginTop: 2,
  },
  continueButton: {
    backgroundColor: C.primary,
    borderRadius: 13,
    paddingHorizontal: 23,
    paddingVertical: 14,
  },
  continueText: { color: C.white, fontSize: 14, fontWeight: '900' },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 25,
    gap: 12,
  },
  empty: { color: C.muted, fontSize: 14, textAlign: 'center' },
  retry: {
    backgroundColor: C.primary,
    borderRadius: 12,
    paddingHorizontal: 20,
    paddingVertical: 11,
  },
  retryText: { color: C.white, fontWeight: '800' },
});
