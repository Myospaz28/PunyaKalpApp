import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import api from '../services/api';
import { useAuth } from './AuthContext';

export type NotificationItem = {
  id: number;
  title: string;
  message: string;
  type: 'general' | 'pooja' | 'booking' | 'offer' | 'important';
  created_at: string;
  is_read: number;
  read_at: string | null;
  unread_at?: string | null;
};

type NotificationContextType = {
  notifications: NotificationItem[];
  unreadCount: number;
  loading: boolean;
  refreshNotifications: () => Promise<void>;
  markAsRead: (id: number) => Promise<void>;
  markAsUnread: (id: number) => Promise<void>;
  markAllAsRead: () => Promise<void>;
  clearNotificationState: () => void;
};

const NotificationContext = createContext<NotificationContextType | undefined>(
  undefined,
);

const NOTIFICATION_ENDPOINT = '/user/notifications';

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { isAuthenticated } = useAuth();

  const [notifications, setNotifications] = useState<NotificationItem[]>([]);

  const [loading, setLoading] = useState(false);

  const unreadCount = useMemo(
    () => notifications.filter(item => Number(item.is_read) === 0).length,
    [notifications],
  );

  // -----------------------------------------
  // DEBUG: API CONFIGURATION
  // -----------------------------------------
  useEffect(() => {
    console.log('================================');
    console.log('NOTIFICATION API CONFIG');
    console.log('Base URL:', api.defaults.baseURL);
    console.log(
      'Full Endpoint:',
      `${api.defaults.baseURL}${NOTIFICATION_ENDPOINT}`,
    );
    console.log('Authentication:', isAuthenticated);
    console.log('================================');
  }, [isAuthenticated]);

  // -----------------------------------------
  // CLEAR NOTIFICATION STATE
  // -----------------------------------------
  const clearNotificationState = useCallback(() => {
    console.log('NOTIFICATION: Clearing notification state');

    setNotifications([]);
    setLoading(false);
  }, []);

  // -----------------------------------------
  // FETCH NOTIFICATIONS
  // -----------------------------------------
  const refreshNotifications = useCallback(async () => {
    console.log('\n========== FETCH NOTIFICATIONS ==========');

    console.log('Authentication:', isAuthenticated);
    console.log('Base URL:', api.defaults.baseURL);
    console.log(
      'Request URL:',
      `${api.defaults.baseURL}${NOTIFICATION_ENDPOINT}`,
    );

    if (!isAuthenticated) {
      console.log('NOTIFICATION ERROR: User is not authenticated');

      clearNotificationState();
      return;
    }

    try {
      setLoading(true);

      console.log('Sending GET request...');

      const response = await api.get(NOTIFICATION_ENDPOINT);

      console.log('========== API RESPONSE ==========');
      console.log('Status:', response.status);
      console.log('Response Data:', response.data);
      console.log('Response Success:', response.data?.success);
      console.log('Notifications:', response.data?.notifications);

      // Support both direct and nested response structures.
      const responseNotifications =
        response.data?.notifications ?? response.data?.data?.notifications;

      if (Array.isArray(responseNotifications)) {
        setNotifications(responseNotifications);

        console.log(
          'SUCCESS: Notifications loaded:',
          responseNotifications.length,
        );

        console.log(
          'Unread notifications:',
          responseNotifications.filter(
            (item: NotificationItem) => Number(item.is_read) === 0,
          ).length,
        );
      } else {
        console.log('WARNING: Notifications array not found in API response');

        setNotifications([]);
      }

      console.log('====================================\n');
    } catch (error: any) {
      console.log('\n========== NOTIFICATION API ERROR ==========');

      console.log('Error Message:', error?.message);
      console.log('Error Code:', error?.code);

      console.log(
        'Request URL:',
        error?.config?.baseURL
          ? `${error.config.baseURL}${error.config.url || ''}`
          : error?.config?.url,
      );

      console.log('HTTP Status:', error?.response?.status);

      console.log('Server Response:', error?.response?.data);

      if (!error?.response) {
        console.log(
          'Network Error: Server unreachable, SSL issue, or connection problem',
        );
      }

      if (error?.response?.status === 401) {
        console.log('401 ERROR: Token missing, invalid, or expired');

        clearNotificationState();
      }

      if (error?.response?.status === 403) {
        console.log('403 ERROR: User does not have permission');
      }

      if (error?.response?.status === 404) {
        console.log('404 ERROR: Notification API route not found');
      }

      console.log('============================================\n');
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, clearNotificationState]);

  // -----------------------------------------
  // MARK AS READ
  // -----------------------------------------
  const markAsRead = useCallback(async (id: number) => {
    console.log('MARK AS READ:', id);

    try {
      const response = await api.patch(`/user/notifications/${id}/read`);

      console.log('MARK READ RESPONSE:', response.data);

      setNotifications(previous =>
        previous.map(item =>
          item.id === id
            ? {
                ...item,
                is_read: 1,
                read_at: new Date().toISOString(),
                unread_at: null,
              }
            : item,
        ),
      );
    } catch (error: any) {
      console.log(
        'MARK AS READ ERROR:',
        error?.response?.data || error.message,
      );

      throw error;
    }
  }, []);

  // -----------------------------------------
  // MARK AS UNREAD
  // -----------------------------------------
  const markAsUnread = useCallback(async (id: number) => {
    console.log('MARK AS UNREAD:', id);

    try {
      const response = await api.patch(`/user/notifications/${id}/unread`);

      console.log('MARK UNREAD RESPONSE:', response.data);

      setNotifications(previous =>
        previous.map(item =>
          item.id === id
            ? {
                ...item,
                is_read: 0,
                read_at: null,
                unread_at: new Date().toISOString(),
              }
            : item,
        ),
      );
    } catch (error: any) {
      console.log(
        'MARK AS UNREAD ERROR:',
        error?.response?.data || error.message,
      );

      throw error;
    }
  }, []);

  // -----------------------------------------
  // MARK ALL AS READ
  // -----------------------------------------
  const markAllAsRead = useCallback(async () => {
    console.log('MARK ALL NOTIFICATIONS AS READ');

    try {
      const response = await api.patch('/user/notifications/read-all');

      console.log('READ ALL RESPONSE:', response.data);

      setNotifications(previous =>
        previous.map(item => ({
          ...item,
          is_read: 1,
          read_at: new Date().toISOString(),
          unread_at: null,
        })),
      );
    } catch (error: any) {
      console.log(
        'MARK ALL READ ERROR:',
        error?.response?.data || error.message,
      );

      throw error;
    }
  }, []);

  // -----------------------------------------
  // AUTH LISTENER
  // -----------------------------------------
  useEffect(() => {
    console.log('NOTIFICATION AUTH CHANGED:', isAuthenticated);

    if (isAuthenticated) {
      refreshNotifications();
    } else {
      clearNotificationState();
    }
  }, [isAuthenticated, refreshNotifications, clearNotificationState]);

  // -----------------------------------------
  // CONTEXT VALUE
  // -----------------------------------------
  const value = useMemo(
    () => ({
      notifications,
      unreadCount,
      loading,
      refreshNotifications,
      markAsRead,
      markAsUnread,
      markAllAsRead,
      clearNotificationState,
    }),
    [
      notifications,
      unreadCount,
      loading,
      refreshNotifications,
      markAsRead,
      markAsUnread,
      markAllAsRead,
      clearNotificationState,
    ],
  );

  return (
    <NotificationContext.Provider value={value}>
      {children}
    </NotificationContext.Provider>
  );
}

export function useNotifications() {
  const context = useContext(NotificationContext);

  if (!context) {
    throw new Error(
      'useNotifications must be used inside NotificationProvider',
    );
  }

  return context;
}
