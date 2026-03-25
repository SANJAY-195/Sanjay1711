import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Booking, Payment } from '../types';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  bookings: Booking[];
  addBooking: (booking: Booking) => void;
  removeBooking: (bookingId: string) => void;
  refundToWallet: (amount: number) => void;
  deductFromWallet: (amount: number) => void;
  payments: Payment[];
  addPayment: (payment: Payment) => void;
  currency: string;
  setCurrency: (currency: string) => void;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('wanderlux_user');
    if (saved) {
      const parsed = JSON.parse(saved);
      if (parsed.walletBalance === undefined) parsed.walletBalance = 0;
      return parsed;
    }
    return null;
  });

  const [bookings, setBookings] = useState<Booking[]>(() => {
    const saved = localStorage.getItem('wanderlux_bookings');
    return saved ? JSON.parse(saved) : [];
  });

  const [payments, setPayments] = useState<Payment[]>(() => {
    const saved = localStorage.getItem('wanderlux_payments');
    return saved ? JSON.parse(saved) : [];
  });

  const [currency, setCurrency] = useState('INR');
  const [isDarkMode, setIsDarkMode] = useState(() => {
    return localStorage.getItem('wanderlux_theme') === 'dark';
  });

  useEffect(() => {
    if (user) localStorage.setItem('wanderlux_user', JSON.stringify(user));
    else localStorage.removeItem('wanderlux_user');
  }, [user]);

  useEffect(() => {
    localStorage.setItem('wanderlux_bookings', JSON.stringify(bookings));
  }, [bookings]);

  useEffect(() => {
    localStorage.setItem('wanderlux_payments', JSON.stringify(payments));
  }, [payments]);

  useEffect(() => {
    localStorage.setItem('wanderlux_theme', isDarkMode ? 'dark' : 'light');
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const addBooking = (booking: Booking) => {
    setBookings(prev => [booking, ...prev]);
  };

  const removeBooking = (bookingId: string) => {
    setBookings(prev => prev.filter(b => b.id !== bookingId));
  };

  const refundToWallet = (amount: number) => {
    if (user) {
      setUser({ ...user, walletBalance: (user.walletBalance || 0) + amount });
    }
  };

  const deductFromWallet = (amount: number) => {
    if (user) {
      setUser({ ...user, walletBalance: Math.max(0, (user.walletBalance || 0) - amount) });
    }
  };

  const addPayment = (payment: Payment) => {
    setPayments(prev => [payment, ...prev]);
  };

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <AppContext.Provider value={{ 
      user, setUser, 
      bookings, addBooking, removeBooking, refundToWallet, deductFromWallet,
      payments, addPayment,
      currency, setCurrency,
      isDarkMode, toggleDarkMode
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
