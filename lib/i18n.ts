export type Locale = 'en' | 'ar';

export const defaultLocale: Locale = 'en';

export const locales: Locale[] = ['en', 'ar'];

export const localeNames: Record<Locale, string> = {
  en: 'English',
  ar: 'العربية',
};

export const translations = {
  en: {
    // Navigation
    home: 'Home',
    objectives: 'Objectives',
    registration: 'Registration',
    program: 'Program',
    committees: 'Committees',
    awards: 'Awards',
    sponsors: 'Sponsors',
    contact: 'Contact',
    registerNow: 'Register Now',
    
    // Common
    readMore: 'Read More',
    learnMore: 'Learn More',
    viewProgram: 'View Program',
    
    // Footer
    followUs: 'Follow Us',
    quickLinks: 'Quick Links',
    contactInfo: 'Contact Information',
    allRightsReserved: 'All rights reserved',
    
    // Meta
    conferenceName: 'International Conference for Graduate Students',
    conferenceSubtitle: 'Horizons of Research and Innovation',
    year: '2026',
  },
  ar: {
    // Navigation
    home: 'الرئيسية',
    objectives: 'الأهداف',
    registration: 'التسجيل',
    program: 'البرنامج',
    committees: 'اللجان',
    awards: 'الجوائز',
    sponsors: 'الرعاة',
    contact: 'اتصل بنا',
    registerNow: 'سجل الآن',
    
    // Common
    readMore: 'اقرأ المزيد',
    learnMore: 'تعلم المزيد',
    viewProgram: 'عرض البرنامج',
    
    // Footer
    followUs: 'تابعنا',
    quickLinks: 'روابط سريعة',
    contactInfo: 'معلومات الاتصال',
    allRightsReserved: 'جميع الحقوق محفوظة',
    
    // Meta
    conferenceName: 'المؤتمر الدولي لطلبة الدراسات العليا',
    conferenceSubtitle: 'آفاق البحث والابتكار',
    year: '٢٠٢٦',
  },
};

export function getTranslation(locale: Locale, key: keyof typeof translations.en): string {
  return translations[locale][key] || translations[defaultLocale][key];
}

