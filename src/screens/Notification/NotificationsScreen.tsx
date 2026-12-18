import React, { useMemo, useState, useCallback } from 'react';

import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Pressable,
  StatusBar,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';

import {
  ArrowLeft,
  Bell,
  CalendarCheck,
  CalendarDays,
  CreditCard,
  Megaphone,
  Check,
  CheckCheck,
  Clock,
  Sparkles,
} from 'lucide-react-native';

import { useFocusEffect, useNavigation } from '@react-navigation/native';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useNotifications } from '../../context/NotificationContext';

const C = {
  dark: '#3D0C02',
  darkLight: '#571B0D',
  heading: '#FFD98B',
  cream: '#E7C9B5',
  background: '#FFF9F3',
  white: '#FFFFFF',
  text: '#32170F',
  secondary: '#927B70',
  border: '#F0E3D9',
  unread: '#FFF4E1',
  gold: '#B77A25',
  green: '#278044',
  blue: '#455DB0',
  red: '#D94A42',
};

type NotificationType =
  | 'general'
  | 'pooja'
  | 'booking'
  | 'offer'
  | 'important'
  | 'payment'
  | 'reminder'
  | 'announcement';

type FilterType = 'all' | 'unread';

type NotificationItem = {
  id: number | string;
  title: string;
  message: string;
  type: NotificationType;
  is_read: number | boolean;
  created_at: string;
};

const FILTERS: {
  label: string;
  value: FilterType;
}[] = [
  { label: 'All', value: 'all' },
  { label: 'Unread', value: 'unread' },
];

const isNotificationRead = (item: NotificationItem) =>
  item.is_read === 1 || item.is_read === true;

const getNotificationIcon = (type: NotificationType) => {
  switch (type) {
    case 'booking':
    case 'pooja':
      return CalendarCheck;

    case 'payment':
      return CreditCard;

    case 'reminder':
      return CalendarDays;

    case 'offer':
    case 'announcement':
      return Megaphone;

    case 'important':
      return Sparkles;

    default:
      return Bell;
  }
};

const getNotificationColor = (type: NotificationType) => {
  switch (type) {
    case 'booking':
    case 'pooja':
      return {
        bg: '#FFF0D8',
        icon: '#A66A19',
        label: 'Booking',
      };

    case 'payment':
      return {
        bg: '#E8F5EB',
        icon: C.green,
        label: 'Payment',
      };

    case 'reminder':
      return {
        bg: '#EAEFFF',
        icon: C.blue,
        label: 'Reminder',
      };

    case 'offer':
      return {
        bg: '#F5EAFE',
        icon: '#8752B2',
        label: 'Offer',
      };

    case 'announcement':
      return {
        bg: '#F5EAFE',
        icon: '#8752B2',
        label: 'Announcement',
      };

    case 'important':
      return {
        bg: '#FCE8E6',
        icon: C.red,
        label: 'Important',
      };

    default:
      return {
        bg: '#F5F0EB',
        icon: C.secondary,
        label: 'General',
      };
  }
};

const formatNotificationDate = (dateValue: string) => {
  if (!dateValue) return '';

  const date = new Date(
    dateValue.includes('T') ? dateValue : dateValue.replace(' ', 'T'),
  );

  if (Number.isNaN(date.getTime())) {
    return dateValue;
  }

  const now = new Date();

  const isToday = date.toDateString() === now.toDateString();

  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);

  const isYesterday = date.toDateString() === yesterday.toDateString();

  const time = date.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  });

  if (isToday) return `Today · ${time}`;

  if (isYesterday) return `Yesterday · ${time}`;

  return `${date.toLocaleDateString('en-IN')} · ${time}`;
};

export default function NotificationsScreen() {
  const insets = useSafeAreaInsets();
  const navigation = useNavigation<any>();

  const {
    notifications,
    unreadCount,
    loading,
    refreshNotifications,
    markAsRead,
    markAllAsRead,
  } = useNotifications();

  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const [refreshing, setRefreshing] = useState(false);

  // Refresh notifications whenever screen gets focus.
  useFocusEffect(
    useCallback(() => {
      refreshNotifications();
    }, [refreshNotifications]),
  );

  const handleRefresh = async () => {
    try {
      setRefreshing(true);
      await refreshNotifications();
    } finally {
      setRefreshing(false);
    }
  };

  const filteredNotifications = useMemo(() => {
    if (activeFilter === 'unread') {
      return notifications.filter(
        (item: NotificationItem) => !isNotificationRead(item),
      );
    }

    return notifications;
  }, [notifications, activeFilter]);

  const handleMarkAsRead = async (id: number | string) => {
    try {
      await markAsRead(Number(id));
    } catch (error) {
      console.log('Mark notification read error:', error);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await markAllAsRead();
    } catch (error) {
      console.log('Mark all notifications read error:', error);
    }
  };

  const renderNotification = ({ item }: { item: NotificationItem }) => {
    const Icon = getNotificationIcon(item.type);
    const colors = getNotificationColor(item.type);
    const isRead = isNotificationRead(item);

    return (
      <Pressable
        style={[styles.notificationCard, !isRead && styles.unreadCard]}
        onPress={() => {
          if (!isRead) {
            handleMarkAsRead(item.id);
          }
        }}
      >
        <View style={[styles.notificationIcon, { backgroundColor: colors.bg }]}>
          <Icon size={22} color={colors.icon} strokeWidth={2} />
        </View>

        <View style={styles.notificationContent}>
          <View style={styles.notificationTitleRow}>
            <Text style={styles.notificationTitle} numberOfLines={2}>
              {item.title}
            </Text>

            {!isRead && <View style={styles.unreadDot} />}
          </View>

          <Text style={styles.notificationMessage}>{item.message}</Text>

          <View style={styles.notificationFooter}>
            <View style={styles.timeContainer}>
              <Clock size={12} color={C.secondary} />

              <Text style={styles.timeText}>
                {formatNotificationDate(item.created_at)}
              </Text>
            </View>

            <View
              style={[styles.categoryBadge, { backgroundColor: colors.bg }]}
            >
              <Text style={[styles.categoryText, { color: colors.icon }]}>
                {colors.label}
              </Text>
            </View>
          </View>

          {!isRead && (
            <View style={styles.actionRow}>
              <Pressable
                style={styles.actionButton}
                onPress={() => handleMarkAsRead(item.id)}
              >
                <Check size={14} color={C.green} />

                <Text style={styles.markReadText}>Mark as read</Text>
              </Pressable>
            </View>
          )}
        </View>
      </Pressable>
    );
  };

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <View style={styles.emptyIcon}>
        <Bell size={38} color={C.gold} />
      </View>

      <Text style={styles.emptyTitle}>No Notifications</Text>

      <Text style={styles.emptyMessage}>
        {activeFilter === 'unread'
          ? 'You are all caught up! No unread notifications.'
          : 'You have no notifications right now. We will notify you when something happens.'}
      </Text>
    </View>
  );

  return (
    <View style={[styles.screen, { paddingTop: insets.top }]}>
      <StatusBar barStyle="light-content" />

      {/* HEADER */}
      <View style={styles.header}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <ArrowLeft size={23} color={C.heading} />
        </Pressable>

        <View style={styles.headerTitleContainer}>
          <Text style={styles.headerTitle}>Notifications</Text>

          <Text style={styles.headerSubtitle}>Stay updated with PunyaKal</Text>
        </View>

        <View style={styles.headerBell}>
          <Bell size={22} color={C.heading} />

          {unreadCount > 0 && (
            <View style={styles.headerBadge}>
              <Text style={styles.headerBadgeText}>
                {unreadCount > 99 ? '99+' : unreadCount}
              </Text>
            </View>
          )}
        </View>
      </View>

      {/* CONTENT */}
      <View style={styles.body}>
        {/* SUMMARY CARD */}
        <View style={styles.summaryCard}>
          <View style={styles.summaryLeft}>
            <View style={styles.summaryIcon}>
              <Sparkles size={22} color={C.heading} />
            </View>

            <View style={{ flex: 1 }}>
              <Text style={styles.summaryTitle}>Your Updates</Text>

              <Text style={styles.summarySubtitle}>
                You have {unreadCount} unread notifications
              </Text>
            </View>
          </View>

          <View style={styles.summaryCount}>
            <Text style={styles.summaryCountText}>{unreadCount}</Text>

            <Text style={styles.summaryCountLabel}>NEW</Text>
          </View>
        </View>

        {/* FILTERS */}
        <View style={styles.filterHeader}>
          <View style={styles.filterTabs}>
            {FILTERS.map(filter => {
              const active = activeFilter === filter.value;

              const count =
                filter.value === 'unread' ? unreadCount : notifications.length;

              return (
                <Pressable
                  key={filter.value}
                  style={[
                    styles.filterButton,
                    active && styles.activeFilterButton,
                  ]}
                  onPress={() => setActiveFilter(filter.value)}
                >
                  <Text
                    style={[
                      styles.filterText,
                      active && styles.activeFilterText,
                    ]}
                  >
                    {filter.label}
                  </Text>

                  <Text
                    style={[
                      styles.filterCount,
                      active && styles.activeFilterCount,
                    ]}
                  >
                    {count}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        {/* ACTIONS */}
        {notifications.length > 0 && (
          <View style={styles.topActions}>
            <Text style={styles.sectionTitle}>Recent Activity</Text>

            {unreadCount > 0 && (
              <Pressable onPress={handleMarkAllAsRead} style={styles.topAction}>
                <CheckCheck size={15} color={C.gold} />

                <Text style={styles.topActionText}>Read all</Text>
              </Pressable>
            )}
          </View>
        )}

        {/* LOADING */}
        {loading && notifications.length === 0 ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={C.dark} />

            <Text style={styles.loadingText}>Loading notifications...</Text>
          </View>
        ) : (
          <FlatList
            data={filteredNotifications}
            keyExtractor={item => String(item.id)}
            renderItem={renderNotification}
            ListEmptyComponent={renderEmptyState}
            contentContainerStyle={[
              styles.listContent,
              filteredNotifications.length === 0 && styles.emptyListContent,
            ]}
            showsVerticalScrollIndicator={false}
            refreshControl={
              <RefreshControl
                refreshing={refreshing}
                onRefresh={handleRefresh}
                tintColor={C.dark}
                colors={[C.dark]}
              />
            }
          />
        )}
      </View>

      {/* BOTTOM FOOTER */}
      <View
        style={[
          styles.footer,
          {
            paddingBottom: Math.max(insets.bottom, 12),
          },
        ]}
      >
        <Bell size={13} color={C.secondary} />

        <Text style={styles.footerText}>
          You are all caught up with PunyaKal
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: C.background,
  },

  header: {
    backgroundColor: C.dark,
    minHeight: 76,
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: C.border,
  },

  backButton: {
    width: 40,
    height: 42,
    justifyContent: 'center',
  },

  headerTitleContainer: {
    flex: 1,
    marginLeft: 9,
  },

  headerTitle: {
    color: C.heading,
    fontSize: 19,
    fontWeight: '800',
  },

  headerSubtitle: {
    color: C.cream,
    fontSize: 11,
    marginTop: 3,
  },

  headerBell: {
    width: 40,
    height: 40,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: C.border,
    alignItems: 'center',
    justifyContent: 'center',
  },

  headerBadge: {
    position: 'absolute',
    right: -3,
    top: -3,
    backgroundColor: C.red,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 3,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: C.dark,
  },

  headerBadgeText: {
    color: C.white,
    fontSize: 9,
    fontWeight: '800',
  },

  body: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: 17,
  },

  summaryCard: {
    backgroundColor: C.dark,
    borderRadius: 16,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 22,
    elevation: 3,
    shadowColor: C.dark,
    shadowOpacity: 0.12,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 3 },
  },

  summaryLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
  },

  summaryIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: 'rgba(255,217,139,0.15)',
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryTitle: {
    color: C.heading,
    fontSize: 15,
    fontWeight: '800',
  },

  summarySubtitle: {
    color: C.cream,
    fontSize: 11,
    marginTop: 5,
  },

  summaryCount: {
    minWidth: 48,
    alignItems: 'center',
    justifyContent: 'center',
  },

  summaryCountText: {
    color: C.heading,
    fontSize: 25,
    fontWeight: '900',
  },

  summaryCountLabel: {
    color: C.cream,
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1,
  },

  filterHeader: {
    marginBottom: 18,
  },

  filterTabs: {
    flexDirection: 'row',
    backgroundColor: '#F1E8E0',
    borderRadius: 12,
    padding: 4,
    gap: 5,
  },

  filterButton: {
    flex: 1,
    minHeight: 39,
    borderRadius: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },

  activeFilterButton: {
    backgroundColor: C.dark,
    elevation: 2,
  },

  filterText: {
    color: C.secondary,
    fontSize: 13,
    fontWeight: '700',
  },

  activeFilterText: {
    color: C.heading,
  },

  filterCount: {
    color: C.secondary,
    fontSize: 11,
    fontWeight: '700',
  },

  activeFilterCount: {
    color: C.cream,
  },

  topActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 12,
  },

  sectionTitle: {
    color: C.text,
    fontSize: 16,
    fontWeight: '800',
  },

  topAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingVertical: 5,
  },

  topActionText: {
    color: C.gold,
    fontSize: 11,
    fontWeight: '700',
  },

  listContent: {
    paddingBottom: 15,
    gap: 11,
  },

  notificationCard: {
    backgroundColor: C.white,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: C.border,
    padding: 13,
    flexDirection: 'row',
    gap: 11,
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.035,
    shadowRadius: 3,
    shadowOffset: { width: 0, height: 1 },
  },

  unreadCard: {
    backgroundColor: C.unread,
    borderColor: '#EAD1A6',
  },

  notificationIcon: {
    width: 43,
    height: 43,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },

  notificationContent: {
    flex: 1,
    minWidth: 0,
  },

  notificationTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },

  notificationTitle: {
    color: C.text,
    fontSize: 13,
    fontWeight: '800',
    flex: 1,
    lineHeight: 19,
  },

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: C.red,
  },

  notificationMessage: {
    color: '#78665C',
    fontSize: 11.5,
    lineHeight: 18,
    marginTop: 6,
  },

  notificationFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 10,
    flexWrap: 'wrap',
    gap: 7,
  },

  timeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },

  timeText: {
    color: C.secondary,
    fontSize: 10,
  },

  categoryBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
  },

  categoryText: {
    fontSize: 9,
    fontWeight: '800',
  },

  actionRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 17,
    marginTop: 10,
    paddingTop: 8,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: C.border,
  },

  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingVertical: 3,
  },

  markReadText: {
    color: C.green,
    fontSize: 10,
    fontWeight: '700',
  },

  emptyListContent: {
    flexGrow: 1,
    justifyContent: 'center',
  },

  emptyContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
    paddingVertical: 35,
  },

  emptyIcon: {
    width: 85,
    height: 85,
    borderRadius: 43,
    backgroundColor: '#F8EBD8',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 17,
  },

  emptyTitle: {
    color: C.text,
    fontSize: 18,
    fontWeight: '800',
  },

  emptyMessage: {
    color: C.secondary,
    fontSize: 12,
    lineHeight: 19,
    textAlign: 'center',
    marginTop: 8,
  },

  loadingContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },

  loadingText: {
    color: C.secondary,
    fontSize: 12,
    marginTop: 12,
  },

  footer: {
    minHeight: 42,
    borderTopWidth: 1,
    borderTopColor: C.border,
    backgroundColor: C.white,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 7,
    paddingTop: 9,
    paddingHorizontal: 12,
  },

  footerText: {
    color: C.secondary,
    fontSize: 10,
    fontWeight: '500',
  },
});
