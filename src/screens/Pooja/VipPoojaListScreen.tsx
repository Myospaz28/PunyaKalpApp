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
  TextInput,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Crown,
  Flower2,
  MapPin,
  Search,
  X,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';

import api from '../../services/api';
import type { Language } from '../../types/auth.types';
import type { BookingStackParamList } from '../../types/booking.types';

type Props = { language: Language };

type VipPooja = {
  id: string;
  name: string;
  description: string;
  image: string;
  price: string;
  date: string;
  time: string;
  mandir: string;
  benefits: string[];
  seats: number;
  raw: any;
};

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
  border: 'rgba(61,12,2,0.12)',
  white: '#FFFFFF',

  button: '#8B1E10',
};

const copy = {
  en: {
    eyebrow: 'EXCLUSIVE DIVINE EXPERIENCES',
    title: 'VIP Pooja',
    subtitle:
      'Experience sacred rituals with exclusive attention and special benefits.',
    guest: 'Explore freely · Login only when you book',
    search: 'Search VIP pooja or temple...',
    all: 'All Poojas',
    upcoming: 'Upcoming',
    past: 'Past',
    results: 'Available VIP Poojas',
    noResults: 'No VIP poojas found',
    noHint: 'Try another search or change the filter.',
    loading: 'Loading VIP poojas...',
    retry: 'Try Again',
    book: 'View Details',
    noDate: 'Date to be announced',
    noDescription: 'Details will be updated soon.',
    starting: 'STARTING FROM',
    packages: 'View packages',
    seats: 'Only',
    left: 'left',
  },
  mr: {
    eyebrow: 'विशेष दैवी अनुभव',
    title: 'व्हीआयपी पूजा',
    subtitle: 'विशेष सेवा आणि वैयक्तिक लक्षासह पवित्र पूजेचा अनुभव घ्या.',
    guest: 'मोकळेपणाने पहा · बुकिंगच्या वेळी लॉगिन',
    search: 'व्हीआयपी पूजा किंवा मंदिर शोधा...',
    all: 'सर्व पूजा',
    upcoming: 'आगामी',
    past: 'झालेल्या',
    results: 'उपलब्ध व्हीआयपी पूजा',
    noResults: 'व्हीआयपी पूजा सापडली नाही',
    noHint: 'दुसरा शब्द शोधा किंवा फिल्टर बदला.',
    loading: 'व्हीआयपी पूजा लोड होत आहेत...',
    retry: 'पुन्हा प्रयत्न करा',
    book: 'तपशील पहा',
    noDate: 'तारीख लवकरच जाहीर होईल',
    noDescription: 'तपशील लवकरच अपडेट होतील.',
    starting: 'किंमत सुरू',
    packages: 'पॅकेज पहा',
    seats: 'फक्त',
    left: 'शिल्लक',
  },
  hi: {
    eyebrow: 'विशेष दिव्य अनुभव',
    title: 'VIP पूजा',
    subtitle:
      'विशेष सुविधाओं और व्यक्तिगत ध्यान के साथ पवित्र पूजा का अनुभव करें।',
    guest: 'बिना लॉगिन देखें · बुकिंग के समय लॉगिन करें',
    search: 'VIP पूजा या मंदिर खोजें...',
    all: 'सभी पूजाएं',
    upcoming: 'आगामी',
    past: 'हो चुकी',
    results: 'उपलब्ध VIP पूजाएं',
    noResults: 'कोई VIP पूजा नहीं मिली',
    noHint: 'दूसरा शब्द खोजें या फ़िल्टर बदलें।',
    loading: 'VIP पूजाएं लोड हो रही हैं...',
    retry: 'फिर कोशिश करें',
    book: 'विवरण देखें',
    noDate: 'तारीख जल्द घोषित होगी',
    noDescription: 'विवरण जल्द अपडेट होगा।',
    starting: 'शुरुआती कीमत',
    packages: 'पैकेज देखें',
    seats: 'केवल',
    left: 'शेष',
  },
};

function parseArray(value: any): string[] {
  if (Array.isArray(value)) return value.map(String).filter(Boolean);
  if (typeof value !== 'string' || !value.trim()) return [];
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.map(String).filter(Boolean) : [];
  } catch {
    return value
      .split(',')
      .map((item: string) => item.trim())
      .filter(Boolean);
  }
}

function getOrigin() {
  return (api.defaults.baseURL || '')
    .replace(/\/api\/?$/i, '')
    .replace(/\/+$/, '');
}

function resolveImage(value: any) {
  if (!value) return '';
  const path = String(value);
  if (/^https?:\/\//i.test(path)) return path;
  return `${getOrigin()}/${path.replace(/^\/+/, '')}`;
}

function localizedValue(
  item: any,
  field: string,
  language: Language,
  fallback: any,
) {
  if (language === 'en') return fallback ?? '';
  const suffix = language === 'mr' ? 'marathi' : 'hindi';
  const keys = [
    `${field}_${language}`,
    `${language}_${field}`,
    `${field}${language.toUpperCase()}`,
    `${field}_${suffix}`,
    `${suffix}_${field}`,
  ];
  for (const key of keys) {
    if (item?.[key]) return item[key];
  }
  return fallback ?? '';
}

function formatDate(value: string, language: Language) {
  if (!value) return '';
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  const locale =
    language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';
  return date.toLocaleDateString(locale, {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

function normalizeVipPooja(
  item: any,
  index: number,
  fallbackImage = '',
): VipPooja {
  const numericPrice =
    Number(String(item.price ?? '0').replace(/[₹,\s]/g, '')) || 0;

  return {
    // Use the real backend VIP id. Never invent an index-based id for navigation.
    id: String(item.vip_pooja_id ?? item.id ?? ''),
    name: String(item.name ?? 'VIP Pooja'),
    description: String(item.description ?? item.desc ?? ''),
    image: resolveImage(item.image_url || fallbackImage),
    price:
      numericPrice > 0
        ? numericPrice.toLocaleString('en-IN', { maximumFractionDigits: 0 })
        : '',
    date: String(item.pooja_date ?? ''),
    time: String(item.pooja_time ?? ''),
    mandir: String(item.mandir_details ?? ''),
    benefits: parseArray(item.benefits),
    seats: Number(item.seats ?? 5),
    raw: item,
  };
}

export default function VipPoojaListScreen({ language }: Props) {
  const navigation =
    useNavigation<NativeStackNavigationProp<BookingStackParamList>>();
  const insets = useSafeAreaInsets();
  const t = copy[language] || copy.en;

  const [poojas, setPoojas] = useState<VipPooja[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState('');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<'all' | 'upcoming' | 'past'>('all');

  const loadVipPoojas = useCallback(async (refresh = false) => {
    if (refresh) setRefreshing(true);
    else setLoading(true);
    setError('');

    try {
      const [vipResponse, poojaResponse] = await Promise.all([
        api.get('/vip-poojas'),
        api.get('/poojas').catch(() => null),
      ]);

      const rows = vipResponse.data?.vipPoojas;
      if (!Array.isArray(rows)) {
        throw new Error(
          'Unexpected VIP Pooja API response. Expected response.data.vipPoojas.',
        );
      }

      const regularPoojas = Array.isArray(poojaResponse?.data?.poojas)
        ? poojaResponse.data.poojas
        : [];

      const imageFallbackMap = new Map<string, string>(
        regularPoojas.map((pooja: any) => [
          String(pooja.name || '')
            .trim()
            .toLowerCase(),
          String(pooja.image_url || pooja.image || ''),
        ]),
      );

      const normalized = rows
        .map((item: any, index: number) => {
          const name = String(item.name || '')
            .trim()
            .toLowerCase();
          return normalizeVipPooja(
            item,
            index,
            imageFallbackMap.get(name) || '',
          );
        })
        .filter((item: VipPooja) => !!item.id);

      normalized.sort((a: VipPooja, b: VipPooja) => {
        if (!a.date) return 1;
        if (!b.date) return -1;
        return new Date(a.date).getTime() - new Date(b.date).getTime();
      });

      setPoojas(normalized);
    } catch (err: any) {
      console.log('VIP Pooja list API error:', err?.response?.data || err);
      setError(
        err?.response?.data?.message ||
          err?.message ||
          'Unable to load VIP poojas. Please check your connection.',
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useEffect(() => {
    loadVipPoojas();
  }, [loadVipPoojas]);

  const filteredPoojas = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const query = search.trim().toLowerCase();

    return poojas.filter(item => {
      const date = item.date ? new Date(item.date) : null;
      if (date) date.setHours(0, 0, 0, 0);

      const matchesFilter =
        filter === 'all' ||
        (filter === 'upcoming' && (!date || date >= today)) ||
        (filter === 'past' && !!date && date < today);

      const name = String(
        localizedValue(item.raw, 'name', language, item.name),
      );
      const temple = String(
        localizedValue(item.raw, 'mandir_details', language, item.mandir),
      );
      const description = String(
        localizedValue(item.raw, 'description', language, item.description),
      );

      const matchesSearch =
        !query ||
        name.toLowerCase().includes(query) ||
        temple.toLowerCase().includes(query) ||
        description.toLowerCase().includes(query);

      return matchesFilter && matchesSearch;
    });
  }, [poojas, search, filter, language]);

  const openDetails = (item: VipPooja) => {
    navigation.navigate('VipPoojaDetail', {
      vipPoojaId: item.id,
    });
  };

  const renderCard = (item: VipPooja) => {
    const name = localizedValue(item.raw, 'name', language, item.name);
    const description = localizedValue(
      item.raw,
      'description',
      language,
      item.description,
    );
    const temple = localizedValue(
      item.raw,
      'mandir_details',
      language,
      item.mandir,
    );

    return (
      <View key={item.id} style={styles.card}>
        <Pressable
          onPress={() => openDetails(item)}
          style={styles.imageWrap}
          accessibilityRole="button"
        >
          {item.image ? (
            <Image
              source={{ uri: item.image }}
              style={styles.cardImage}
              resizeMode="cover"
            />
          ) : (
            <View style={styles.imageFallback}>
              <Flower2 size={44} color={C.gold} />
              <Text style={styles.fallbackText}>PUNYAKALP</Text>
            </View>
          )}
          <View style={styles.imageShade} />
          <View style={styles.vipBadge}>
            <Crown size={13} color={C.white} />
            <Text style={styles.vipBadgeText}>VIP</Text>
          </View>
          {item.seats > 0 && item.seats <= 3 ? (
            <View style={styles.seatsBadge}>
              <Text style={styles.seatsText}>
                {t.seats} {item.seats} {t.left}
              </Text>
            </View>
          ) : null}
        </Pressable>

        <View style={styles.cardBody}>
          <View style={styles.titleRow}>
            <Text style={styles.cardTitle} numberOfLines={2}>
              {name}
            </Text>
            <View style={styles.vipMiniBadge}>
              <Crown size={11} color={C.orange} />
              <Text style={styles.vipMiniBadgeText}>VIP</Text>
            </View>
          </View>

          {!!item.date && (
            <View style={styles.metaRow}>
              <CalendarDays size={14} color={C.orange} />
              <Text style={styles.metaText}>
                {formatDate(item.date, language)}
              </Text>
              {!!item.time && (
                <>
                  <Clock3 size={14} color={C.orange} />
                  <Text style={styles.metaText}>{item.time.slice(0, 5)}</Text>
                </>
              )}
            </View>
          )}

          {!!temple && (
            <View style={styles.metaRow}>
              <MapPin size={14} color={C.orange} />
              <Text style={styles.metaText} numberOfLines={2}>
                {temple}
              </Text>
            </View>
          )}

          {!!description && (
            <Text style={styles.description} numberOfLines={3}>
              {description}
            </Text>
          )}

          {!!item.benefits.length && (
            <View style={styles.benefitsWrap}>
              {item.benefits.slice(0, 3).map((benefit, index) => (
                <View
                  key={`${item.id}-benefit-${index}`}
                  style={styles.benefit}
                >
                  <Check size={12} color={C.gold} />
                  <Text style={styles.benefitText} numberOfLines={1}>
                    {benefit}
                  </Text>
                </View>
              ))}
            </View>
          )}

          <View style={styles.cardFooter}>
            <View>
              <Text style={styles.priceLabel}>{t.starting}</Text>
              <Text style={styles.price}>
                {item.price ? `₹${item.price}` : t.packages}
              </Text>
            </View>

            <Pressable
              style={styles.bookButton}
              onPress={() => openDetails(item)}
              accessibilityRole="button"
            >
              <Text style={styles.bookButtonText}>{t.book}</Text>
              <ChevronRight size={17} color={C.white} />
            </Pressable>
          </View>
        </View>
      </View>
    );
  };

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" />

      <ScrollView
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={() => loadVipPoojas(true)}
            colors={[C.orange]}
            tintColor={C.orange}
          />
        }
      >
        <View style={styles.hero}>
          <View style={styles.heroCrown}>
            <Crown size={126} color={C.white} strokeWidth={1.1} />
          </View>
          <Text style={styles.eyebrow}>{t.eyebrow}</Text>
          <Text style={styles.heroTitle}>{t.title}</Text>
          {/* <Text style={styles.heroSubtitle}>{t.subtitle}</Text>
          <View style={styles.guestPill}>
            <Check size={13} color={C.gold} />
            <Text style={styles.guestText}>{t.guest}</Text>
          </View> */}
          <View style={styles.heroAccent} />
        </View>

        <View style={styles.content}>
          <View style={styles.searchBox}>
            <Search size={19} color={C.gold} />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder={t.search}
              placeholderTextColor="#A18A7E"
              style={styles.searchInput}
              returnKeyType="search"
              autoCorrect={false}
            />
            {!!search && (
              <Pressable onPress={() => setSearch('')} hitSlop={8}>
                <X size={18} color={C.muted} />
              </Pressable>
            )}
          </View>

          <View style={styles.filters}>
            {(
              [
                ['all', t.all],
                ['upcoming', t.upcoming],
                ['past', t.past],
              ] as const
            ).map(([key, label]) => {
              const active = filter === key;
              return (
                <Pressable
                  key={key}
                  onPress={() => setFilter(key)}
                  style={[styles.filterChip, active && styles.filterChipActive]}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.filterTextActive,
                    ]}
                  >
                    {label}
                  </Text>
                </Pressable>
              );
            })}
          </View>

          <View style={styles.listHeading}>
            <View>
              <Text style={styles.sectionEyebrow}>PUNYAKALP EXCLUSIVE</Text>
              <Text style={styles.sectionTitle}>{t.results}</Text>
            </View>
            <Text style={styles.countText}>{filteredPoojas.length}</Text>
          </View>

          {loading ? (
            <View style={styles.stateBox}>
              <ActivityIndicator size="large" color={C.gold} />
              <Text style={styles.stateText}>{t.loading}</Text>
            </View>
          ) : error ? (
            <View style={styles.stateBox}>
              <Crown size={36} color={C.gold} />
              <Text style={styles.errorText}>{error}</Text>
              <Pressable
                style={styles.retryButton}
                onPress={() => loadVipPoojas()}
              >
                <Text style={styles.retryText}>{t.retry}</Text>
              </Pressable>
            </View>
          ) : filteredPoojas.length === 0 ? (
            <View style={styles.stateBox}>
              <Crown size={36} color={C.gold} />
              <Text style={styles.emptyTitle}>{t.noResults}</Text>
              <Text style={styles.stateText}>{t.noHint}</Text>
            </View>
          ) : (
            <View style={styles.cards}>{filteredPoojas.map(renderCard)}</View>
          )}
        </View>

        <View style={styles.footer}>
          <Text style={styles.footerOm}>ॐ</Text>
          <Text style={styles.footerBrand}>PUNYAKALP</Text>
          <Text style={styles.footerSub}>
            A journey towards divine blessings
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.cream,
  },
  hero: {
    backgroundColor: C.primary,
    paddingHorizontal: 22,
    paddingTop: 26,
    paddingBottom: 28,
    overflow: 'hidden',
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },
  heroCrown: {
    position: 'absolute',
    right: -12,
    top: -8,
    opacity: 0.12,
    transform: [{ rotate: '-12deg' }],
  },
  eyebrow: {
    color: '#F6C76A',
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 2.2,
  },
  heroTitle: {
    color: C.white,
    fontSize: 29,
    fontWeight: '900',
    marginTop: 9,
  },
  heroSubtitle: {
    color: '#F7DDD2',
    fontSize: 13,
    lineHeight: 20,
    marginTop: 8,
    maxWidth: 310,
  },
  guestPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 15,
    paddingHorizontal: 11,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: 'rgba(246,199,106,0.45)',
    backgroundColor: 'rgba(255,255,255,0.08)',
  },
  guestText: {
    color: '#FFE8BF',
    fontSize: 10,
    fontWeight: '800',
  },
  heroAccent: {
    width: 54,
    height: 4,
    borderRadius: 5,
    backgroundColor: C.gold,
    marginTop: 18,
  },
  content: {
    paddingHorizontal: 17,
    paddingTop: 18,
  },
  searchBox: {
    height: 50,
    borderRadius: 13,
    backgroundColor: C.white,
    borderWidth: 1,
    borderColor: C.border,
    paddingHorizontal: 14,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  searchInput: {
    flex: 1,
    color: C.text,
    fontSize: 13,
    paddingVertical: 0,
  },
  filters: {
    flexDirection: 'row',
    gap: 9,
    marginTop: 15,
    marginBottom: 24,
  },
  filterChip: {
    paddingHorizontal: 15,
    paddingVertical: 9,
    borderRadius: 22,
    borderWidth: 1,
    borderColor: C.border,
    backgroundColor: C.card,
  },
  filterChipActive: {
    backgroundColor: C.button,
    borderColor: C.button,
  },
  filterText: {
    color: C.muted,
    fontSize: 12,
    fontWeight: '700',
  },
  filterTextActive: {
    color: C.white,
  },
  listHeading: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 14,
  },
  sectionEyebrow: {
    color: C.orange,
    fontSize: 9,
    letterSpacing: 1.8,
    fontWeight: '800',
    marginBottom: 5,
  },
  sectionTitle: {
    color: C.dark,
    fontSize: 20,
    fontWeight: '900',
  },
  countText: {
    color: C.primary,
    fontWeight: '800',
    fontSize: 12,
    backgroundColor: C.pale,
    overflow: 'hidden',
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: 15,
  },
  cards: {
    gap: 17,
    paddingBottom: 12,
  },
  card: {
    backgroundColor: C.card,
    borderRadius: 17,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(232,98,10,0.24)',
  },
  imageWrap: {
    height: 205,
    backgroundColor: C.pale,
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  imageFallback: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  fallbackText: {
    color: C.primary,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 3,
  },
  imageShade: {
    ...StyleSheet.absoluteFill,
    backgroundColor: 'rgba(61,12,2,0.12)',
  },
  vipBadge: {
    position: 'absolute',
    left: 13,
    top: 13,
    backgroundColor: C.orange,
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  vipBadgeText: {
    color: C.white,
    fontSize: 10,
    fontWeight: '900',
    letterSpacing: 1,
  },
  seatsBadge: {
    position: 'absolute',
    right: 12,
    top: 13,
    backgroundColor: 'rgba(184,64,64,0.94)',
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: 15,
  },
  seatsText: {
    color: C.white,
    fontSize: 10,
    fontWeight: '800',
  },
  cardBody: {
    padding: 15,
  },
  titleRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  cardTitle: {
    color: C.dark,
    fontSize: 17,
    lineHeight: 23,
    fontWeight: '900',
    flex: 1,
  },
  vipMiniBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    borderRadius: 12,
    backgroundColor: '#FFF0E4',
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  vipMiniBadgeText: {
    color: C.orange,
    fontSize: 9,
    fontWeight: '900',
    letterSpacing: 0.5,
  },
  metaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    marginTop: 10,
  },
  metaText: {
    color: C.muted,
    fontSize: 11,
    flexShrink: 1,
  },
  description: {
    color: '#6E554A',
    fontSize: 12,
    lineHeight: 19,
    marginTop: 12,
  },
  benefitsWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    columnGap: 12,
    rowGap: 8,
    marginTop: 13,
  },
  benefit: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    maxWidth: '48%',
  },
  benefitText: {
    color: C.muted,
    fontSize: 10,
    flexShrink: 1,
  },
  cardFooter: {
    borderTopWidth: 1,
    borderTopColor: C.border,
    marginTop: 15,
    paddingTop: 13,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  priceLabel: {
    color: C.muted,
    fontSize: 8,
    fontWeight: '900',
    letterSpacing: 1,
  },
  price: {
    color: C.primary,
    fontSize: 17,
    fontWeight: '900',
    marginTop: 3,
  },
  bookButton: {
    marginLeft: 'auto',
    backgroundColor: C.button,
    borderRadius: 9,
    paddingHorizontal: 15,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  bookButtonText: {
    color: C.white,
    fontSize: 12,
    fontWeight: '800',
  },
  stateBox: {
    minHeight: 190,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 22,
    gap: 12,
  },
  stateText: {
    color: C.muted,
    fontSize: 12,
    textAlign: 'center',
    lineHeight: 19,
  },
  errorText: {
    color: '#B42318',
    fontSize: 12,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: C.button,
    paddingHorizontal: 18,
    paddingVertical: 10,
    borderRadius: 9,
  },
  retryText: {
    color: C.white,
    fontWeight: '800',
    fontSize: 12,
  },
  emptyTitle: {
    color: C.dark,
    fontSize: 16,
    fontWeight: '800',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 28,
  },
  footerOm: {
    color: C.gold,
    fontSize: 31,
  },
  footerBrand: {
    color: C.primary,
    fontSize: 11,
    fontWeight: '900',
    letterSpacing: 4,
    marginTop: 5,
  },
  footerSub: {
    color: C.muted,
    fontSize: 10,
    marginTop: 5,
  },
});
