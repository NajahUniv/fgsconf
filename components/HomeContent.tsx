'use client';

import Link from 'next/link';
import { useLanguage } from '@/contexts/LanguageContext';
import { getTranslation } from '@/lib/i18n';

export default function HomeContent() {
  const { locale } = useLanguage();
  const t = (key: keyof typeof import('@/lib/i18n').translations.en) => getTranslation(locale, key);

  const objectives = locale === 'ar' ? [
    { 
      title: "قدم بحثك", 
      desc: "تشجيع طلاب الدراسات العليا على تقديم أبحاثهم في مختلف التخصصات العلمية والإنسانية.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
    },
    { 
      title: "الابتكار والتعاون", 
      desc: "تعزيز ثقافة الابتكار والتعاون متعدد التخصصات بين الباحثين.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80",
    },
    { 
      title: "فرص التواصل", 
      desc: "توفير فرص للتواصل بين الطلاب والباحثين والمهنيين في الصناعة.",
      image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=400&q=80",
    },
    { 
      title: "تعزيز جودة البحث", 
      desc: "تعزيز جودة أبحاث الدراسات العليا من خلال الحوار الأكاديمي والملاحظات البناءة.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
    },
    { 
      title: "التأثير الوطني والعالمي", 
      desc: "تسليط الضوء على دور أبحاث الدراسات العليا في تطوير التنمية الوطنية والعالمية.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
    },
    { 
      title: "التميز العلمي", 
      desc: "تعزيز التميز العلمي والبحث الذي يعالج التحديات المجتمعية والعالمية.",
      image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=400&q=80",
    }
  ] : [
    { 
      title: "Present Your Research", 
      desc: "Encourage graduate students to present their research in various scientific and humanities disciplines.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
    },
    { 
      title: "Innovation & Collaboration", 
      desc: "Promote a culture of innovation and interdisciplinary collaboration among researchers.",
      image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80",
    },
    { 
      title: "Networking Opportunities", 
      desc: "Provide opportunities for networking between students, researchers, and industry professionals.",
      image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=400&q=80",
    },
    { 
      title: "Enhance Research Quality", 
      desc: "Enhance the quality of postgraduate research through academic dialogue and constructive feedback.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
    },
    { 
      title: "National & Global Impact", 
      desc: "Highlight the role of graduate research in advancing national and global development.",
      image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
    },
    { 
      title: "Scientific Excellence", 
      desc: "Foster scientific excellence and research addressing societal and global challenges.",
      image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=400&q=80",
    }
  ];

  const timeline = locale === 'ar' ? [
    { 
      date: '1 يناير 2026',
      time: '23:59 بتوقيت غرينتش',
      event: 'الموعد النهائي لتقديم الملخص', 
      desc: 'قدم ملخص بحثك من خلال البوابة الإلكترونية. تخضع جميع التقديمات لمراجعة النظراء من قبل لجاننا العلمية.',
      action: 'قدم ملخصك',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    { 
      date: '15 فبراير 2026',
      time: 'عبر البريد الإلكتروني',
      event: 'إشعار القبول', 
      desc: 'سيتم إخطار المؤلفين بحالة قبول ورقتهم عبر البريد الإلكتروني. ستتلقى الأوراق المقبولة إرشادات العرض ومزيد من التعليمات.',
      action: 'تحقق من بريدك الإلكتروني',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      date: '12-13 أبريل 2026',
      time: 'الأحد-الاثنين',
      event: 'أيام المؤتمر', 
      desc: 'يومان من العروض التقديمية والتواصل والجوائز في مسرح الأمير تركي. تواصل مع الباحثين من جميع أنحاء العالم واعرض عملك.',
      action: 'انضم إلى المؤتمر',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      highlight: true
    }
  ] : [
    { 
      date: 'January 1, 2026',
      time: '23:59 GMT',
      event: 'Abstract Submission Deadline', 
      desc: 'Submit your research abstract through the online portal. All submissions undergo peer-review by our scientific committees.',
      action: 'Submit Your Abstract',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      )
    },
    { 
      date: 'February 15, 2026',
      time: 'Via Email',
      event: 'Acceptance Notification', 
      desc: 'Authors will be notified of their paper acceptance status via email. Accepted papers will receive presentation guidelines and further instructions.',
      action: 'Check Your Email',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      )
    },
    { 
      date: 'April 12-13, 2026',
      time: 'Sunday-Monday',
      event: 'Conference Days', 
      desc: 'Two days of presentations, networking, and awards at Prince Turki Theater. Connect with researchers from around the world and showcase your work.',
      action: 'Join the Conference',
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
        </svg>
      ),
      highlight: true
    }
  ];

  const tracks = locale === 'ar' ? [
    { 
      title: 'العلوم الطبية والصحية',
      desc: 'البحث في الطب والعلوم الصحية والصيدلة والمجالات ذات الصلة',
      icon: (
        <svg className="w-12 h-12 text-primary-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    { 
      title: 'العلوم الطبيعية',
      desc: 'البحث في الفيزياء والكيمياء والأحياء والرياضيات والتخصصات ذات الصلة',
      icon: (
        <svg className="w-12 h-12 text-primary-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    { 
      title: 'العلوم الإنسانية',
      desc: 'البحث في الأدب والتاريخ والفلسفة والعلوم الاجتماعية والمجالات ذات الصلة',
      icon: (
        <svg className="w-12 h-12 text-primary-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    }
  ] : [
    { 
      title: 'Medical & Health Sciences',
      desc: 'Research in medicine, health sciences, pharmacy, and related fields',
      icon: (
        <svg className="w-12 h-12 text-primary-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
        </svg>
      )
    },
    { 
      title: 'Natural Sciences',
      desc: 'Research in physics, chemistry, biology, mathematics, and related disciplines',
      icon: (
        <svg className="w-12 h-12 text-primary-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      )
    },
    { 
      title: 'Humanities',
      desc: 'Research in literature, history, philosophy, social sciences, and related areas',
      icon: (
        <svg className="w-12 h-12 text-primary-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      )
    }
  ];

  return (
    <>
      {/* Stats - White with decorative background */}
      <div className="relative bg-white py-16 border-b border-gray-200 overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2 float"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2 float" style={{ animationDelay: '3s' }}></div>
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: locale === 'ar' ? '٢' : '2', label: locale === 'ar' ? 'أيام' : 'Days', icon: (
                <svg className="w-8 h-8 mx-auto mb-3 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )},
              { number: locale === 'ar' ? '٣' : '3', label: locale === 'ar' ? 'مسارات علمية' : 'Scientific Tracks', icon: (
                <svg className="w-8 h-8 mx-auto mb-3 text-primary-500 pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )},
              { number: locale === 'ar' ? '١٢-١٣ أبريل' : 'Apr 12-13', label: t('year'), icon: (
                <svg className="w-8 h-8 mx-auto mb-3 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )},
              { number: locale === 'ar' ? 'نابلس' : 'Nablus', label: locale === 'ar' ? 'فلسطين' : 'Palestine', icon: (
                <svg className="w-8 h-8 mx-auto mb-3 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              )}
            ].map((stat, i) => (
              <div key={i} className={`text-center fade-in-up delay-${(i + 1) * 100}`}>
                {stat.icon}
                <div className="text-4xl lg:text-5xl font-light text-gray-900 mb-2">{stat.number}</div>
                <div className="text-sm text-gray-600 uppercase tracking-wider">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* About - Centered with side image */}
      <div className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-center">
            <div className="lg:col-span-3 fade-in-up delay-100">
              <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">
                {locale === 'ar' ? 'عن المؤتمر' : 'About the Conference'}
              </div>
              <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6 leading-tight">
                {t('conferenceSubtitle')}
              </h2>
              
              <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                {locale === 'ar' 
                  ? 'يوفر المؤتمر الدولي لطلبة الدراسات العليا منصة عالمية لطلاب الدراسات العليا لتقديم أبحاثهم المبتكرة وتبادل الأفكار وبناء التعاون متعدد التخصصات.'
                  : 'The International Conference for Graduate Students provides a global platform for graduate students to present their innovative research, exchange ideas, and build interdisciplinary collaborations.'}
              </p>
              
              <p className="text-base text-gray-500 mb-8 leading-relaxed">
                {locale === 'ar'
                  ? 'يعكس المؤتمر رؤية جامعة النجاح الوطنية في تعزيز التميز العلمي وتعزيز البحث الذي يعالج التحديات المجتمعية والعالمية.'
                  : "The conference reflects An-Najah National University's vision in promoting scientific excellence and fostering research that addresses societal and global challenges."}
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  data-paperform-id="gradconf" 
                  data-popup-button="1"
                  className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white text-sm font-medium uppercase tracking-wide hover:bg-primary-700 transition-colors"
                >
                  {t('registerNow')}
                  <svg className={`w-4 h-4 ${locale === 'ar' ? 'mr-2 rotate-180' : 'ml-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
                <Link href="/program" className="inline-flex items-center justify-center px-6 py-3 border-2 border-gray-300 text-gray-700 text-sm font-medium uppercase tracking-wide hover:border-primary-600 hover:text-primary-600 transition-colors">
                  {t('viewProgram')}
                </Link>
              </div>
            </div>

            <div className="lg:col-span-2 fade-in-up delay-300">
              <div className="relative h-[400px] lg:h-[500px] overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" 
                  alt="Conference attendees"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Objectives - White with images */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">
              {locale === 'ar' ? 'لماذا تحضر' : 'Why Attend'}
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              {locale === 'ar' ? 'أهداف المؤتمر' : 'Conference Objectives'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {objectives.map((obj, i) => (
              <div key={i} className={`group bg-white border border-gray-200 overflow-hidden hover:border-primary-500 hover:shadow-xl transition-all duration-500 fade-in-up delay-${(i + 1) * 100}`}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={obj.image} 
                    alt={obj.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-3xl font-light text-white">
                    {locale === 'ar' ? ['٠١', '٠٢', '٠٣', '٠٤', '٠٥', '٠٦'][i] : String(i + 1).padStart(2, '0')}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{obj.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{obj.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Important Dates - Enhanced Timeline */}
      <div className="bg-white py-20 border-t border-gray-200">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">
              {locale === 'ar' ? 'الجدول الزمني' : 'Timeline'}
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              {locale === 'ar' ? 'التواريخ المهمة' : 'Important Dates'}
            </h2>
            <p className="text-gray-600 mt-4 max-w-2xl mx-auto">
              {locale === 'ar' 
                ? 'ابق على المسار الصحيح مع هذه المعالم الرئيسية للمؤتمر'
                : 'Stay on track with these key milestones for the conference'}
            </p>
          </div>

          <div className="relative">
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gray-200 transform -translate-x-1/2"></div>

            <div className="space-y-12">
              {timeline.map((item, i) => (
                <div key={i} className={`relative grid md:grid-cols-2 gap-8 items-center ${i % 2 === 0 ? '' : 'md:flex-row-reverse'}`}>
                  <div className={`${i % 2 === 0 ? 'md:text-right md:pr-12' : 'md:order-2 md:pl-12'}`}>
                    <div className={`inline-block ${i % 2 === 0 ? 'md:float-right' : ''}`}>
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 ${
                        item.highlight 
                          ? 'bg-primary-500 text-white' 
                          : 'bg-gray-100 text-primary-600'
                      }`}>
                        {item.icon}
                      </div>
                      <div className={`${i % 2 === 0 ? 'md:text-right' : ''}`}>
                        <div className="text-sm uppercase tracking-wider text-primary-600 mb-2">{item.time}</div>
                        <div className="text-3xl font-light text-gray-900 mb-2">{item.event}</div>
                        <div className="text-lg font-medium text-gray-700 mb-1">{item.date}</div>
                      </div>
                    </div>
                  </div>

                  <div className="hidden md:block absolute left-1/2 top-8 transform -translate-x-1/2">
                    <div className={`w-4 h-4 rounded-full border-4 ${
                      item.highlight 
                        ? 'bg-primary-500 border-primary-200' 
                        : 'bg-white border-primary-400'
                    }`}></div>
                  </div>

                  <div className={`${i % 2 === 0 ? 'md:pl-12' : 'md:order-1 md:pr-12 md:text-right'}`}>
                    <div className={`p-6 rounded-lg border ${
                      item.highlight 
                        ? 'bg-primary-50 border-primary-200' 
                        : 'bg-gray-50 border-gray-200'
                    } hover:shadow-lg transition-all`}>
                      <p className="text-gray-600 leading-relaxed mb-4">{item.desc}</p>
                      <div className={`inline-flex items-center gap-2 text-sm font-medium ${
                        item.highlight ? 'text-primary-700' : 'text-gray-700'
                      }`}>
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                        {item.action}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Awards - White background with icons */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">
              {locale === 'ar' ? 'التقدير' : 'Recognition'}
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              {locale === 'ar' ? 'الجوائز' : 'Awards'}
            </h2>
            <p className="text-gray-600 mt-4">
              {locale === 'ar' 
                ? 'كل مسار أكاديمي سيمنح جائزتين للمشاركين المتميزين'
                : 'Each academic track will grant two awards to outstanding participants'}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { 
                title: locale === 'ar' ? 'جائزة أفضل عرض شفهي' : 'Best Oral Presentation Award', 
                prize: locale === 'ar' ? '١,٠٠٠ دولار' : '$1,000', 
                icon: (
                  <svg className="w-12 h-12 mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                  </svg>
                )
              },
              { 
                title: locale === 'ar' ? 'جائزة أفضل عرض ملصق' : 'Best Poster Presentation Award', 
                prize: locale === 'ar' ? '٥٠٠ دولار' : '$500', 
                icon: (
                  <svg className="w-12 h-12 mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                )
              }
            ].map((award, i) => (
              <div key={i} className={`bg-white border border-gray-200 p-10 hover:border-primary-500 hover:shadow-xl transition-all duration-500 text-center fade-in-up delay-${(i + 1) * 100}`}>
                <div className="flex justify-center">{award.icon}</div>
                <div className="text-5xl font-light text-primary-600 mb-3">{award.prize}</div>
                <h3 className="text-xl font-medium text-gray-900">{award.title}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600">
              {locale === 'ar' 
                ? 'سيتم تقديم الجوائز لكل من المسارات الأكاديمية الثلاثة'
                : 'Awards will be presented for each of the three academic tracks'}
            </p>
          </div>
        </div>
      </div>

      {/* Scientific Tracks */}
      <div className="bg-white py-20 border-t border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">
              {locale === 'ar' ? 'مجالات البحث' : 'Research Areas'}
            </div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">
              {locale === 'ar' ? 'المسارات العلمية' : 'Scientific Tracks'}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {tracks.map((track, i) => (
              <div key={i} className="bg-white border-2 border-gray-200 p-8 hover:border-primary-500 hover:shadow-xl transition-all text-center">
                <div className="flex justify-center">{track.icon}</div>
                <h3 className="text-xl font-medium text-gray-900 mb-3">{track.title}</h3>
                <p className="text-gray-600 text-sm">{track.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact - Dark */}
      <div className="bg-gray-900 py-20 border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs uppercase tracking-widest text-primary-400 mb-3">
                {locale === 'ar' ? 'تواصل معنا' : 'Get In Touch'}
              </div>
              <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">
                {locale === 'ar' ? 'لديك أسئلة؟' : 'Have Questions?'}
              </h2>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                {locale === 'ar'
                  ? 'فريقنا في كلية الدراسات العليا هنا للمساعدة في التسجيل أو التقديمات أو أي استفسارات حول المؤتمر.'
                  : 'Our team at the Faculty of Graduate Studies is here to help with registration, submissions, or any inquiries about the conference.'}
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                      {locale === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                    </div>
                    <a href="mailto:fgsconf@najah.edu" className="text-white hover:text-primary-400 transition-colors">
                      fgsconf@najah.edu
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">
                      {locale === 'ar' ? 'العنوان' : 'Address'}
                    </div>
                    <p className="text-white">
                      {locale === 'ar' ? 'كلية الدراسات العليا' : 'Faculty of Graduate Studies'}<br/>
                      {locale === 'ar' ? 'جامعة النجاح الوطنية، نابلس' : 'An-Najah National University, Nablus'}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="relative h-48 overflow-hidden rounded-lg">
                <img 
                  src="https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=600&q=80" 
                  alt="Campus"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative h-48 overflow-hidden rounded-lg">
                <img 
                  src="https://images.unsplash.com/photo-1541339907198-e08756dedf3f?w=600&q=80" 
                  alt="University"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="relative h-48 overflow-hidden rounded-lg col-span-2">
                <img 
                  src="https://images.unsplash.com/photo-1562774053-701939374585?w=1200&q=80" 
                  alt="Prince Turki Theater"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

