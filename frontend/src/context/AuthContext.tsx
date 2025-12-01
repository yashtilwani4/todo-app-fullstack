import React, { createContext, useState, useContext, useEffect } from 'react';
import * as SecureStore from 'expo-secure-store';
import { login as apiLogin, signup as apiSignup, getMe } from '../api/auth';
import Toast from 'react-native-toast-message';

interface User {
  id: number;
  name: string;
  email: string;
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (name: string, email: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = await SecureStore.getItemAsync('token');
      if (token) {
        const userData = await getMe();
        setUser(userData);
      }
    } catch (error) {
      await SecureStore.deleteItemAsync('token');
    } finally {
      setLoading(false);
    }
  };

  const login = async (email: string, password: string) => {
    try {
      const response = await apiLogin({ email, password });
      await SecureStore.setItemAsync('token', response.access_token);
      const userData = await getMe();
      setUser(userData);
      Toast.show({ type: 'success', text1: 'Login successful!' });
    } catch (error: any) {
      Toast.show({ type: 'error', text1: 'Login failed', text2: error.response?.data?.detail || 'Invalid credentials' });
      throw error;
    }
  };

  const signup = async (name: string, email: string, password: string) => {
    try {
      const response = await apiSignup({ name, email, password });
      await SecureStore.setItemAsync('token', response.access_token);
      const userData = await getMe();
      setUser(userData);
      Toast.show({ type: 'success', text1: 'Signup successful!' });
    } catch (error: any) {
      Toast.show({ type: 'error', text1: 'Signup failed', text2: error.response?.data?.detail || 'Please try again' });
      throw error;
    }
  };

  const logout = async () => {
    await SecureStore.deleteItemAsync('token');
    setUser(null);
    Toast.show({ type: 'success', text1: 'Logged out successfully' });
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
};
