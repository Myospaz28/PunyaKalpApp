import React, { useMemo, useState } from 'react';
import {
  Alert,
  Pressable,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CalendarDays, ChevronLeft, ChevronRight, Clock3, MapPin } from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import type { Language } from '../../types/auth.types';
import type { BookingStackParamList } from '../../types/booking.types';

type Props = {
  language: Language;
} & NativeStackScreenProps<BookingStackParamList, 'Calendar'>;

const C = {
  primary: '#8B1A1A',
  orange: '#E8620A',
  dark: '#3D0C02',
  cream: '#FFF9F5',
  white: '#FFFFFF',
  muted: '#80675B',
  border: 'rgba(61,12,2,0.12)',
  pale: '#F5E0CC',
  gold: '#C8960C',
};

const translations = {
  en: {
    title: 'Choose Date',
    subtitle: 'Select the available date for your pooja.',
    poojaDate: 'Available pooja date',
    noDate: 'The date for this pooja has not been announced yet.',
    selected: 'Selected date',
    continue: 'Continue',
    back: 'Back',
    unavailable: 'Only the date announced for this pooja is available.',
    devotees: 'Package',
  },
  hi: {
    title: 'तारीख चुनें',
    subtitle: 'अपनी पूजा के लिए उपलब्ध तारीख चुनें।',
    poojaDate: 'पूजा की उपलब्ध तारीख',
    noDate: 'इस पूजा की तारीख अभी घोषित नहीं हुई है।',
    selected: 'चुनी गई तारीख',
    continue: 'आगे बढ़ें',
    back: 'वापस',
    unavailable: 'इस पूजा के लिए केवल घोषित तारीख ही उपलब्ध है।',
    devotees: 'पैकेज',
  },
  mr: {
    title: 'तारीख निवडा',
    subtitle: 'तुमच्या पूजेसाठी उपलब्ध तारीख निवडा.',
    poojaDate: 'पूजेची उपलब्ध तारीख',
    noDate: 'या पूजेची तारीख अद्याप जाहीर झालेली नाही.',
    selected: 'निवडलेली तारीख',
    continue: 'पुढे जा',
    back: 'मागे',
    unavailable: 'या पूजेसाठी फक्त जाहीर केलेली तारीख उपलब्ध आहे.',
    devotees: 'पॅकेज',
  },
};

const WEEK_DAYS: Record<Language, string[]> = {
  en: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
  hi: ['रवि', 'सोम', 'मंगल', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
  mr: ['रवि', 'सोम', 'मंगळ', 'बुध', 'गुरु', 'शुक्र', 'शनि'],
};

function parsePoojaDate(value: unknown): Date | null {
  if (typeof value !== 'string' || !value.trim()) return null;

  // Parse YYYY-MM-DD as a local date to avoid UTC timezone shifting the day.
  const datePart = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (datePart) {
    const year = Number(datePart[1]);
    const month = Number(datePart[2]) - 1;
    const day = Number(datePart[3]);
    const date = new Date(year, month, day);

    if (
      date.getFullYear() === year &&
      date.getMonth() === month &&
      date.getDate() === day
    ) {
      return date;
    }
    return null;
  }

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return null;

  return new Date(
    parsed.getFullYear(),
    parsed.getMonth(),
    parsed.getDate(),
  );
}

function formatDateForRoute(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function formatDisplayDate(date: Date, language: Language): string {
  const locale =
    language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN';

  return date.toLocaleDateString(locale, {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

export default function CalendarScreen({ language, route, navigation }: Props) {
  const insets = useSafeAreaInsets();
  const t = translations[language];

  const { selectedPooja, selectedPackage } = route.params;

  const availableDate = useMemo(
    () => parsePoojaDate(selectedPooja?.pooja_date),
    [selectedPooja?.pooja_date],
  );

  const [selectedDate, setSelectedDate] = useState<Date | null>(
    availableDate,
  );

  const [visibleMonth, setVisibleMonth] = useState<Date>(() => {
    const initial = availableDate ?? new Date();
    return new Date(initial.getFullYear(), initial.getMonth(), 1);
  });

  const monthLabel = visibleMonth.toLocaleDateString(
    language === 'mr' ? 'mr-IN' : language === 'hi' ? 'hi-IN' : 'en-IN',
    { month: 'long', year: 'numeric' },
  );

  const calendarCells = useMemo(() => {
    const firstDay = new Date(
      visibleMonth.getFullYear(),
      visibleMonth.getMonth(),
      1,
    ).getDay();

    const daysInMonth = new Date(
      visibleMonth.getFullYear(),
      visibleMonth.getMonth() + 1,
      0,
    ).getDate();

    return [
      ...Array.from({ length: firstDay }, () => null),
      ...Array.from({ length: daysInMonth }, (_, index) => index + 1),
    ];
  }, [visibleMonth]);

  const isAvailableDay = (day: number): boolean => {
    if (!availableDate) return false;

    return (
      day === availableDate.getDate() &&
      visibleMonth.getMonth() === availableDate.getMonth() &&
      visibleMonth.getFullYear() === availableDate.getFullYear()
    );
  };

  const changeMonth = (amount: number) => {
    setVisibleMonth(
      current =>
        new Date(current.getFullYear(), current.getMonth() + amount, 1),
    );
  };

  const handleContinue = () => {
    if (!availableDate || !selectedDate) {
      Alert.alert(t.title, t.noDate);
      return;
    }

    if (formatDateForRoute(selectedDate) !== formatDateForRoute(availableDate)) {
      Alert.alert(t.title, t.unavailable);
      return;
    }

    navigation.navigate('DevoteeDetails', {
      selectedPooja,
      selectedPackage,
      selectedDate: formatDateForRoute(selectedDate),
    });
  };

  const poojaName =
    selectedPooja?.name ??
    selectedPooja?.pooja_name ??
    'Pooja';

  const packageName =
    selectedPackage?.package_name ??
    selectedPackage?.name ??
    'Selected package';

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" />

      <View style={styles.header}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={t.back}
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <ChevronLeft color={C.white} size={24} />
        </Pressable>

        <Text style={styles.headerTitle}>{t.title}</Text>
        <Text style={styles.headerSubtitle}>{t.subtitle}</Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.summaryCard}>
          <View style={styles.summaryIcon}>
            <CalendarDays color={C.orange} size={21} />
          </View>
          <View style={styles.summaryTextWrap}>
            <Text style={styles.summaryLabel}>{poojaName}</Text>
            <Text style={styles.summaryPackage}>{packageName}</Text>
          </View>
        </View>

        <View style={styles.calendarCard}>
          <View style={styles.calendarHeading}>
            <View>
              <Text style={styles.sectionTitle}>{t.poojaDate}</Text>
              <Text style={styles.monthLabel}>{monthLabel}</Text>
            </View>

            <View style={styles.monthActions}>
              <Pressable
                onPress={() => changeMonth(-1)}
                style={styles.monthButton}
                accessibilityRole="button"
                accessibilityLabel="Previous month"
              >
                <ChevronLeft size={20} color={C.dark} />
              </Pressable>
              <Pressable
                onPress={() => changeMonth(1)}
                style={styles.monthButton}
                accessibilityRole="button"
                accessibilityLabel="Next month"
              >
                <ChevronRight size={20} color={C.dark} />
              </Pressable>
            </View>
          </View>

          <View style={styles.weekRow}>
            {WEEK_DAYS[language].map((day, index) => (
              <Text key={`${day}-${index}`} style={styles.weekDay}>
                {day}
              </Text>
            ))}
          </View>

          <View style={styles.daysGrid}>
            {calendarCells.map((day, index) => {
              if (day === null) {
                return <View key={`empty-${index}`} style={styles.dayCell} />;
              }

              const available = isAvailableDay(day);
              const selected =
                !!selectedDate &&
                selectedDate.getDate() === day &&
                selectedDate.getMonth() === visibleMonth.getMonth() &&
                selectedDate.getFullYear() === visibleMonth.getFullYear();

              return (
                <Pressable
                  key={`day-${day}`}
                  disabled={!available}
                  onPress={() =>
                    setSelectedDate(
                      new Date(
                        visibleMonth.getFullYear(),
                        visibleMonth.getMonth(),
                        day,
                      ),
                    )
                  }
                  style={[
                    styles.dayCell,
                    available && styles.availableDay,
                    selected && styles.selectedDay,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      available && styles.availableDayText,
                      selected && styles.selectedDayText,
                    ]}
                  >
                    {day}
                  </Text>
                  {available && <View style={styles.availableDot} />}
                </Pressable>
              );
            })}
          </View>

          <View style={styles.legendRow}>
            <View style={styles.legendDot} />
            <Text style={styles.legendText}>
              {availableDate
                ? formatDisplayDate(availableDate, language)
                : t.noDate}
            </Text>
          </View>
        </View>

        {selectedDate && availableDate ? (
          <View style={styles.selectedCard}>
            <Text style={styles.selectedLabel}>{t.selected}</Text>
            <View style={styles.selectedDateRow}>
              <CalendarDays color={C.orange} size={20} />
              <Text style={styles.selectedDateText}>
                {formatDisplayDate(selectedDate, language)}
              </Text>
            </View>
          </View>
        ) : null}

        {!availableDate ? (
          <View style={styles.noticeCard}>
            <Clock3 color={C.orange} size={20} />
            <Text style={styles.noticeText}>{t.noDate}</Text>
          </View>
        ) : null}

        {!!selectedPooja?.mandir_details && (
          <View style={styles.templeRow}>
            <MapPin color={C.orange} size={17} />
            <Text style={styles.templeText}>
              {selectedPooja.mandir_details}
            </Text>
          </View>
        )}
      </ScrollView>

      <View
        style={[
          styles.footer,
          { paddingBottom: Math.max(insets.bottom, 16) },
        ]}
      >
        <Pressable
          onPress={handleContinue}
          disabled={!availableDate || !selectedDate}
          style={[
            styles.continueButton,
            (!availableDate || !selectedDate) && styles.disabledButton,
          ]}
        >
          <Text style={styles.continueText}>{t.continue}</Text>
          <ChevronRight color={C.white} size={20} />
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.cream,
  },
  header: {
    backgroundColor: C.primary,
    paddingHorizontal: 20,
    paddingTop: 14,
    paddingBottom: 25,
  },
  backButton: {
    width: 40,
    height: 40,
    justifyContent: 'center',
    marginBottom: 10,
  },
  headerTitle: {
    color: C.white,
    fontSize: 25,
    fontWeight: '900',
  },
  headerSubtitle: {
    color: '#F7DDD2',
    fontSize: 13,
    marginTop: 7,
  },
  content: {
    padding: 17,
    paddingBottom: 25,
  },
  summaryCard: {
    backgroundColor: C.white,
    borderRadius: 15,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 17,
  },
  summaryIcon: {
    width: 43,
    height: 43,
    borderRadius: 12,
    backgroundColor: '#FFF0E5',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  summaryTextWrap: {
    flex: 1,
  },
  summaryLabel: {
    color: C.dark,
    fontSize: 15,
    fontWeight: '900',
  },
  summaryPackage: {
    color: C.muted,
    fontSize: 12,
    marginTop: 4,
  },
  calendarCard: {
    backgroundColor: C.white,
    borderRadius: 17,
    padding: 16,
    borderWidth: 1,
    borderColor: C.border,
  },
  calendarHeading: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 18,
  },
  sectionTitle: {
    color: C.dark,
    fontSize: 15,
    fontWeight: '900',
  },
  monthLabel: {
    color: C.muted,
    fontSize: 13,
    marginTop: 5,
    textTransform: 'capitalize',
  },
  monthActions: {
    flexDirection: 'row',
    gap: 8,
  },
  monthButton: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: C.cream,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  weekDay: {
    width: `${100 / 7}%`,
    textAlign: 'center',
    color: C.muted,
    fontSize: 11,
    fontWeight: '800',
    paddingVertical: 8,
  },
  daysGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  dayCell: {
    width: `${100 / 7}%`,
    height: 45,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 11,
    marginBottom: 4,
  },
  dayText: {
    color: '#B8AAA3',
    fontSize: 13,
    fontWeight: '600',
  },
  availableDay: {
    backgroundColor: '#FFF0E5',
  },
  availableDayText: {
    color: C.orange,
    fontWeight: '900',
  },
  selectedDay: {
    backgroundColor: C.orange,
  },
  selectedDayText: {
    color: C.white,
  },
  availableDot: {
    position: 'absolute',
    bottom: 5,
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: C.orange,
  },
  legendRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 13,
    borderTopWidth: 1,
    borderTopColor: C.border,
    gap: 8,
  },
  legendDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.orange,
  },
  legendText: {
    flex: 1,
    color: C.muted,
    fontSize: 11,
  },
  selectedCard: {
    backgroundColor: '#FFF0E5',
    borderRadius: 14,
    padding: 15,
    marginTop: 16,
    borderWidth: 1,
    borderColor: '#F4C7A8',
  },
  selectedLabel: {
    color: C.muted,
    fontSize: 11,
    fontWeight: '700',
  },
  selectedDateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    marginTop: 8,
  },
  selectedDateText: {
    color: C.dark,
    fontSize: 13,
    fontWeight: '800',
    flex: 1,
  },
  noticeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    backgroundColor: '#FFF0E5',
    padding: 15,
    borderRadius: 13,
    marginTop: 16,
  },
  noticeText: {
    color: C.dark,
    fontSize: 12,
    lineHeight: 19,
    flex: 1,
  },
  templeRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginTop: 17,
  },
  templeText: {
    color: C.muted,
    fontSize: 12,
    flex: 1,
  },
  footer: {
    paddingHorizontal: 17,
    paddingTop: 13,
    backgroundColor: C.white,
    borderTopWidth: 1,
    borderTopColor: C.border,
  },
  continueButton: {
    backgroundColor: C.orange,
    padding: 15,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  disabledButton: {
    opacity: 0.45,
  },
  continueText: {
    color: C.white,
    fontWeight: '900',
    fontSize: 14,
  },
});
