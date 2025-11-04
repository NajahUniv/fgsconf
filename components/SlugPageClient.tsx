'use client';

import { useLanguage } from '@/contexts/LanguageContext';
import { useEffect, useState } from 'react';
import type { ReactNode } from 'react';

interface SlugPageClientProps {
  children: ReactNode;
  childrenAr: ReactNode;
}

export default function SlugPageClient({ children, childrenAr }: SlugPageClientProps) {
  const { locale } = useLanguage();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Show English version during SSR
    return <>{children}</>;
  }

  // Show the appropriate language version based on locale
  return <>{locale === 'ar' ? childrenAr : children}</>;
}

