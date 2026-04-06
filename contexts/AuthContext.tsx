import React, { createContext, useContext, useEffect, useState } from 'react';
import * as SecureStore from 'expo-secure-store';
import { jwtDecode } from 'jwt-decode';
import { useRouter, useSegments } from 'expo-router';
import { api } from '../services/api';

interface AuthContextData {
  token: string | null;
  isLoading: boolean;
  signIn: (token: string) => Promise<void>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    async function loadStorageData() {
      try {
        const storedToken = await SecureStore.getItemAsync('userToken');

        if (storedToken) {
          try {
            const decoded: any = jwtDecode(storedToken);
            const isExpired = decoded.exp * 1000 < Date.now();

            if (!isExpired) {
              setToken(storedToken);
              api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
            } else {
              await SecureStore.deleteItemAsync('userToken');
              setToken(null);
            }
          } catch (e) {
             setToken(storedToken);
             api.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`;
          }
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    }

    loadStorageData();
  }, []);

  useEffect(() => {
    if (isLoading) return;

    const isAuthPath = segments[0] === 'home' || segments[0] === 'profile';
    const isPublicPath = !segments[0] || segments[0] === 'register';

    if (!token && isAuthPath) {
      router.replace('/');
    } else if (token && isPublicPath) {
      router.replace('/home');
    }
  }, [token, segments, isLoading]);

  const signIn = async (newToken: string) => {
    await SecureStore.setItemAsync('userToken', newToken);
    setToken(newToken);
    api.defaults.headers.common['Authorization'] = `Bearer ${newToken}`;
    router.replace('/home');
  };

  const signOut = async () => {
    await SecureStore.deleteItemAsync('userToken');
    setToken(null);
    delete api.defaults.headers.common['Authorization'];
    router.replace('/');
  };

  return (
    <AuthContext.Provider value={{ token, isLoading, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
