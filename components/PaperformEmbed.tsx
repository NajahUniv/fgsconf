'use client';

import { useLanguage } from '@/contexts/LanguageContext';

export default function PaperformEmbed() {
  const { locale } = useLanguage();

  const buttonText = locale === 'ar' 
    ? 'انقر هنا لفتح نموذج التسجيل' 
    : 'Click here to open the registration form';

  return (
    <div className="my-8 text-center">
      <button 
        data-paperform-id="gradconf" 
        data-popup-button="1"
        className="inline-flex items-center justify-center px-8 py-4 bg-primary-600 text-white text-lg font-semibold rounded-lg hover:bg-primary-700 transition-all duration-300 hover:shadow-lg hover:shadow-primary-500/30 transform hover:scale-105"
      >
        {buttonText}
        <svg 
          className={`w-5 h-5 ${locale === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>
      <p className="text-sm text-gray-500 mt-4">
        {locale === 'ar' 
          ? 'سيتم فتح نموذج التسجيل في نافذة منبثقة' 
          : 'The registration form will open in a popup window'}
      </p>
    </div>
  );
}

