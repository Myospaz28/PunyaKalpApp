
// import axios from 'axios';
// import AsyncStorage from '@react-native-async-storage/async-storage';
// import { Platform } from 'react-native';

// const BASE_URL =
//   Platform.OS === 'android'
//     ? 'http://10.0.2.2:5000/api'
//     : 'http://localhost:5000/api';

// const api = axios.create({
//   baseURL: BASE_URL,
//   timeout: 20000,
//   headers: {
//     'Content-Type': 'application/json',
//     Accept: 'application/json',
//   },
// });

// api.interceptors.request.use(async config => {
//   const token = await AsyncStorage.getItem('customerToken');

//   if (token) {
//     config.headers.Authorization = `Bearer ${token}`;
//   }

//   return config;
// });

// export default api;



import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Live backend URL
// const BASE_URL = 'https://punyakalpa.org/api';

const BASE_URL =
  Platform.OS === 'android'
    ? 'http://10.0.2.2:5000/api'
    : 'http://localhost:5000/api';


const api = axios.create({
  baseURL: BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

api.interceptors.request.use(async config => {
  const token = await AsyncStorage.getItem('customerToken');

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export default api;

