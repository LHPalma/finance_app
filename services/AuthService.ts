import { LoginRequest, LoginResponse, RegisterRequest } from '../types/auth';
import { api } from './api';
import * as SecureStore from 'expo-secure-store';
import { router } from 'expo-router';

export const AuthService = {
  login: async (dados: LoginRequest): Promise<LoginResponse> => {
    const resposta = await api.post<LoginResponse>('/v1/finance/login', dados);
    return resposta.data;
  },

  register: async (dados: RegisterRequest): Promise<void> => {
    await api.post('/v1/finance/user', dados);
  },

  logout: async (): Promise<void> => {
    await SecureStore.deleteItemAsync('userToken');
    console.log("Logout function called in AuthService.");
    router.replace('/');
  }
};
