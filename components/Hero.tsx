'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/i18n';

export default function Hero() {
  const [mounted, setMounted] = useState(false);
  const { locale } = useLanguage();
  const t = (key: keyof typeof import('@/lib/i18n').translations.en) => getTranslation(locale, key);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-primary-800 to-gray-900 text-white overflow-hidden min-h-[600px] sm:min-h-[700px]">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover opacity-50"
        >
          <source src="/najahbg.mp4" type="video/mp4" />
        </video>
      </div>
      
      {/* Gradient Overlay - Lighter */}
      <div className="absolute inset-0 bg-gradient-to-b from-gray-900/40 via-gray-900/30 to-gray-900/50"></div>
      
      {/* Animated Pattern Overlays (Subtle) */}
      <div className="absolute inset-0">
        {/* Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: `
              linear-gradient(to right, rgba(14, 165, 233, 0.3) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(14, 165, 233, 0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        ></div>
      </div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        {/* Countdown Banner */}
        <div className="text-center mb-8">
          <p className="text-sm uppercase tracking-wider text-primary-300 mb-4">
            {locale === 'ar' ? 'يبدأ المؤتمر بعد' : 'Conference Starts In'}
          </p>
          <div className="flex justify-center gap-4 sm:gap-8">
            <div className="text-center backdrop-blur-sm bg-white/5 px-6 py-4 rounded-lg border border-primary-500/30 hover:border-primary-400/50 transition-all">
              <div className="text-3xl sm:text-5xl font-bold text-primary-400">{locale === 'ar' ? '١٣٤' : '134'}</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">{locale === 'ar' ? 'أيام' : 'Days'}</div>
            </div>
            <div className="text-3xl sm:text-5xl font-bold text-primary-400 self-center">:</div>
            <div className="text-center backdrop-blur-sm bg-white/5 px-6 py-4 rounded-lg border border-primary-500/30 hover:border-primary-400/50 transition-all">
              <div className="text-3xl sm:text-5xl font-bold text-primary-400">{locale === 'ar' ? '٠٨' : '08'}</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">{locale === 'ar' ? 'ساعات' : 'Hours'}</div>
            </div>
            <div className="text-3xl sm:text-5xl font-bold text-primary-400 self-center">:</div>
            <div className="text-center backdrop-blur-sm bg-white/5 px-6 py-4 rounded-lg border border-primary-500/30 hover:border-primary-400/50 transition-all">
              <div className="text-3xl sm:text-5xl font-bold text-primary-400">{locale === 'ar' ? '٢٧' : '27'}</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">{locale === 'ar' ? 'دقائق' : 'Minutes'}</div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6 text-white drop-shadow-lg">
            {locale === 'ar' 
              ? <><span className="text-primary-500">المؤتمر الدولي</span> لطلبة الدراسات العليا</>
              : <>International Conference for <span className="text-primary-500">Graduate Students</span></>
            }
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-primary-400 mb-4 drop-shadow-md">
            {t('conferenceSubtitle')}
          </p>
          <p className="text-lg sm:text-xl text-gray-200 mb-12 max-w-3xl mx-auto drop-shadow-md">
            {locale === 'ar' ? 'رؤى طلاب الدراسات العليا للمستقبل' : "Graduate Students' Visions for the Future"}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <div className="flex items-center gap-3 text-center sm:text-left backdrop-blur-md bg-white/10 px-6 py-3 rounded-lg border border-white/20">
              <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <div className="text-sm text-gray-300">{locale === 'ar' ? 'التاريخ' : 'Date'}</div>
                <div className="text-lg font-semibold">{locale === 'ar' ? '١٢-١٣ أبريل ٢٠٢٦' : 'April 12-13, 2026'}</div>
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-primary-600"></div>
            <div className="flex items-center gap-3 text-center sm:text-left backdrop-blur-md bg-white/10 px-6 py-3 rounded-lg border border-white/20">
              <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
              <div>
                <div className="text-sm text-gray-300">{locale === 'ar' ? 'المكان' : 'Venue'}</div>
                <div className="text-lg font-semibold">{locale === 'ar' ? 'مسرح الأمير تركي' : 'Prince Turki Theater'}</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              data-paperform-id="gradconf" 
              data-popup-button="1"
              className="group relative rounded-lg bg-primary-500 px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-primary-600 transition-all duration-300 hover:scale-105 hover:shadow-primary-500/50"
            >
              <span className="relative z-10">{t('registerNow')}</span>
            </button>
            <Link
              href="/program"
              className="rounded-lg bg-white/10 backdrop-blur-sm px-8 py-4 text-base font-semibold text-white border-2 border-white/20 hover:bg-white/20 hover:border-primary-400 transition-all duration-300 hover:scale-105"
            >
              {t('viewProgram')}
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="absolute bottom-0 left-0 right-0 w-full overflow-hidden leading-none">
        <svg 
          className="relative block w-full h-16 sm:h-20 lg:h-24" 
          viewBox="0 0 1200 120" 
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path 
            d="M0,0 C150,80 350,80 600,50 C850,20 1050,80 1200,50 L1200,120 L0,120 Z" 
            className="fill-white"
          ></path>
        </svg>
      </div>
    </div>
  );
}
