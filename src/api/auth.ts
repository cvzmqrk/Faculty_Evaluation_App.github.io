// ============================================================
//  FPES — Auth API
// ============================================================
import apiClient from './client';

export interface LoginPayload {
  email: string;
  password: string;
}

export interface User {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  role: 'admin' | 'faculty' | 'student' | 'peer';
  role_label: string;
  department?: string;
  position?: string;
  avatar_url?: string;
  employee_id?: string;
  student_id?: string;
}

export interface LoginResponse {
  success: boolean;
  message: string;
  token: string;
  user: User;
}

export const authAPI = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    const res = await apiClient.post<LoginResponse>('login.php', payload);
    return res.data;
  },

  logout: async (): Promise<void> => {
    await apiClient.post('logout.php');
  },

  me: async (): Promise<User> => {
    const res = await apiClient.get<{ user: User }>('me.php');
    return res.data.user;
  },
};
