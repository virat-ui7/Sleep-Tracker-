'use client';

import { useState, useEffect } from 'react';
import { dummyUser } from '@/lib/dummyData';
import { User } from '@/types';

export const useAuth = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock authentication - in real app, this would check session/token
    const checkAuth = async () => {
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 500));
      const storedUser = localStorage.getItem('sleepvital_user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      } else {
        setUser(dummyUser);
      }
      setLoading(false);
    };

    checkAuth();
  }, []);

  const login = async (email: string, password: string, rememberMe?: boolean) => {
    setLoading(true);
    // Mock login
    await new Promise((resolve) => setTimeout(resolve, 1000));
    const token = 'mock-jwt-token';
    if (rememberMe) {
      localStorage.setItem('sleepvital_token', token);
    } else {
      sessionStorage.setItem('sleepvital_token', token);
    }
    localStorage.setItem('sleepvital_user', JSON.stringify(dummyUser));
    setUser(dummyUser);
    setLoading(false);
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('sleepvital_token');
    localStorage.removeItem('sleepvital_user');
    sessionStorage.removeItem('sleepvital_token');
  };

  const signup = async (email: string, password: string, name: string) => {
    setLoading(true);
    // Mock signup
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setUser({ ...dummyUser, email, name });
    setLoading(false);
    return { success: true };
  };

  return {
    user,
    loading,
    login,
    logout,
    signup,
    isAuthenticated: !!user,
  };
};

