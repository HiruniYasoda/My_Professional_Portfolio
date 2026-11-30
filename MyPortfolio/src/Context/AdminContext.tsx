import React, { createContext, useContext, useState, useEffect } from 'react';
import { API_BASE_URL } from '../services/api';

interface AdminContextType {
  isAdmin: boolean;
  adminEmail: string;
  isLoginModalOpen: boolean;
  openLoginModal: () => void;
  closeLoginModal: () => void;
  loginWithPassword: (pass: string) => Promise<boolean>;
  loginWithCredentials: (email: string, pass: string) => Promise<{ success: boolean; message?: string }>;
  logout: () => void;
}

const AdminContext = createContext<AdminContextType | undefined>(undefined);

export const AdminProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isAdmin, setIsAdmin] = useState<boolean>(false);
  const [adminEmail, setAdminEmail] = useState<string>('hirunisethmini@gmail.com');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);

  useEffect(() => {
    // Check if token exists on load
    const token = localStorage.getItem('portfolio_admin_token');
    const savedEmail = localStorage.getItem('portfolio_admin_email');
    if (token) {
      setIsAdmin(true);
      if (savedEmail) setAdminEmail(savedEmail);
    }
  }, []);

  const loginWithCredentials = async (email: string, pass: string) => {
    try {
      const res = await fetch(`${API_BASE_URL}/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password: pass }),
      });

      const data = await res.json();

      if (res.ok && data.success) {
        setIsAdmin(true);
        setAdminEmail(data.email || email);
        localStorage.setItem('portfolio_admin_token', data.token);
        localStorage.setItem('portfolio_admin_email', data.email || email);
        setIsLoginModalOpen(false);
        return { success: true };
      }

      return { success: false, message: data.message || 'Invalid credentials' };
    } catch (err: any) {
      return { success: false, message: 'Could not connect to backend server. Make sure it is running!' };
    }
  };

  const loginWithPassword = async (pass: string): Promise<boolean> => {
    const res = await loginWithCredentials(adminEmail, pass);
    return res.success;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem('portfolio_admin_token');
    localStorage.removeItem('portfolio_admin_email');
  };

  return (
    <AdminContext.Provider
      value={{
        isAdmin,
        adminEmail,
        isLoginModalOpen,
        openLoginModal: () => setIsLoginModalOpen(true),
        closeLoginModal: () => setIsLoginModalOpen(false),
        loginWithPassword,
        loginWithCredentials,
        logout,
      }}
    >
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = (): AdminContextType => {
  const context = useContext(AdminContext);
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider');
  }
  return context;
};