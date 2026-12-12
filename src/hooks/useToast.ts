import { useContext } from 'react';
import { ToastContext } from '../context/hotelContexts';
import type { ToastContextValue } from '../context/hotelContexts';

export function useToast(): ToastContextValue {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast must be used within a ToastProvider.');
  }
  return ctx;
}
