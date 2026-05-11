// ============================================================
//  FPES — Axios API Client
// ============================================================
import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ⚠️  Change this to your computer's local IP when testing on a real device
// Run `ipconfig` (Windows) or `ifconfig` (Mac/Linux) to find it
// Example: http://192.168.1.5/fpes/
export const BASE_URL = 'http://192.168.100.5/fpes/';

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 15000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// ── Request interceptor: attach token ───────────────────────
apiClient.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('fpes_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: handle 401 ────────────────────────
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.multiRemove(['fpes_token', 'fpes_user']);
      // Navigation to login is handled by AuthContext
    }
    return Promise.reject(error);
  }
);

export default apiClient;
