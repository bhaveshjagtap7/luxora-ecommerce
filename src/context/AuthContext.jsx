import React, { createContext, useContext, useState, useEffect } from 'react';
import authService from '../services/authService';
import { useToast } from './ToastContext';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const { showToast } = useToast();

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('luxora_access_token');
      if (!token) {
        setLoading(false);
        return;
      }
      const data = await authService.getProfile();
      if (data.success && data.user) {
        setUser(data.user);
      }
    } catch (err) {
      localStorage.removeItem('luxora_access_token');
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfile();
  }, []);

  const login = async (credentials) => {
    const data = await authService.login(credentials);
    if (data.success && data.user) {
      setUser(data.user);
      showToast(`Welcome back, ${data.user.name}`, 'success');
      return data;
    }
  };

  const register = async (userData) => {
    const data = await authService.register(userData);
    if (data.success) {
      showToast(data.message, 'success');
    }
    return data;
  };

  const verifyOTP = async (verifyData) => {
    const data = await authService.verifyOTP(verifyData);
    if (data.success) {
      showToast(data.message, 'success');
    }
    return data;
  };

  const logout = async () => {
    try {
      await authService.logout();
    } catch (e) {
      // ignore
    } finally {
      setUser(null);
      showToast('Logged out successfully', 'info');
    }
  };

  const isAdmin = user?.role === 'ADMIN' || user?.role === 'MANAGER';

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        register,
        verifyOTP,
        logout,
        fetchProfile,
        isAdmin,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
