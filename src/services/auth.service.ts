
import api from './api';

import AsyncStorage from '@react-native-async-storage/async-storage';

import {
  AuthResponse,
  LoginPayload,
  SignupPayload,
  ProfileResponse,
  OrdersResponse,
} from '../types/auth.types';

const TOKEN_KEY = 'customerToken';

export const authService = {
  // Customer Login
  login: async (payload: LoginPayload) => {
    const response = await api.post<AuthResponse>(
      '/user/login',
      payload
    );

    if (response.data.success && response.data.token) {
      await AsyncStorage.setItem(
        TOKEN_KEY,
        response.data.token
      );
    }

    return response.data;
  },

  // Customer Signup
  signup: async (payload: SignupPayload) => {
    const response = await api.post<AuthResponse>(
      '/user/signup',
      payload
    );

    if (response.data.success && response.data.token) {
      await AsyncStorage.setItem(
        TOKEN_KEY,
        response.data.token
      );
    }

    return response.data;
  },

  // Get Customer Profile
  getProfile: async () => {
    const response = await api.get<ProfileResponse>(
      '/user/profile'
    );

    return response.data;
  },

  // Update Customer Profile
  updateProfile: async (payload: {
    name?: string;
    email?: string;
    whatsapp_updates?: boolean;
  }) => {
    const response = await api.put(
      '/user/profile',
      payload
    );

    return response.data;
  },

  // Get Customer Orders
  getOrders: async () => {
    const response = await api.get<OrdersResponse>(
      '/user/orders'
    );

    return response.data;
  },

  // Customer Logout
  logout: async () => {
    try {
      await api.post('/user/logout');
    } finally {
      await AsyncStorage.removeItem(TOKEN_KEY);
    }
  },

  // Get Saved Token
  getToken: async () => {
    return AsyncStorage.getItem(TOKEN_KEY);
  },

  // Clear Token
  clearToken: async () => {
    await AsyncStorage.removeItem(TOKEN_KEY);
  },
};
