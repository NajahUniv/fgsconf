'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useEffect } from 'react';

export default function ClientLayout({ children }: { children: React.ReactNode }) {
  const { locale } = useLanguage();

  useEffect(() => {
    // Update document direction and language
    document.documentElement.dir = locale === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = locale;
    
    // Update font class based on locale
    if (locale === 'ar') {
      document.body.style.fontFamily = 'var(--font-cairo), system-ui, -apple-system, sans-serif';
    } else {
      document.body.style.fontFamily = 'var(--font-inter), system-ui, -apple-system, sans-serif';
    }
  }, [locale]);

  return <>{children}</>;
}

