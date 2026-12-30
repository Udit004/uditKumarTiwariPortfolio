'use client';
import { DarkModeProvider } from '../contexts/DarkModeContext';
import SmoothScrollProvider from '../components/helperComponents/SmoothScrollProvider';

export default function ClientLayout({ children }) {
  return (
    <DarkModeProvider>
      <SmoothScrollProvider>
        {children}
      </SmoothScrollProvider>
    </DarkModeProvider>
  );
}
