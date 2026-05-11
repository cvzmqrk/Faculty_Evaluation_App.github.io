// ============================================================
//  FPES — AsyncStorage Helpers
// ============================================================
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEYS = {
  TOKEN: 'fpes_token',
  USER:  'fpes_user',
};

export const storage = {
  saveSession: async (token: string, user: object) => {
    await AsyncStorage.multiSet([
      [KEYS.TOKEN, token],
      [KEYS.USER,  JSON.stringify(user)],
    ]);
  },

  getToken: async (): Promise<string | null> => {
    return AsyncStorage.getItem(KEYS.TOKEN);
  },

  getUser: async (): Promise<any | null> => {
    const raw = await AsyncStorage.getItem(KEYS.USER);
    return raw ? JSON.parse(raw) : null;
  },

  clearSession: async () => {
    await AsyncStorage.multiRemove([KEYS.TOKEN, KEYS.USER]);
  },
};
