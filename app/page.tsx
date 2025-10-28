import Hero from '@/components/Hero';
import Link from 'next/link';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'International Conference for Graduate Students | FGS 2026',
  description: 'Graduate Students\' Visions for the Future - Join us for three days of groundbreaking research, networking, and innovation at An-Najah National University.',
};

export default async function Home() {
  return (
    <>
      <Hero />
      
      {/* Stats - White with decorative background */}
      <div className="relative bg-white py-16 border-b border-gray-200 overflow-hidden">
        {/* Decorative circles with float animation */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-30 -translate-y-1/2 translate-x-1/2 float"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-100 rounded-full blur-3xl opacity-30 translate-y-1/2 -translate-x-1/2 float" style={{ animationDelay: '3s' }}></div>
        
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { number: '300+', label: 'Graduate Students', icon: (
                <svg className="w-8 h-8 mx-auto mb-3 text-primary-500 pulse-slow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              )},
              { number: '50+', label: 'Research Papers', icon: (
                <svg className="w-8 h-8 mx-auto mb-3 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )},
              { number: '15+', label: 'Countries', icon: (
                <svg className="w-8 h-8 mx-auto mb-3 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              )},
              { number: '3', label: 'Days', icon: (
                <svg className="w-8 h-8 mx-auto mb-3 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )}
            ].map((stat, i) => (
              <div key={i} className={`text-center fade-in-up delay-${(i + 1) * 100}`}>
                {stat.icon}
                <div className="text-5xl lg:text-6xl font-light text-gray-900 mb-2">{stat.number}</div>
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
            {/* Content - Takes 3 columns */}
            <div className="lg:col-span-3 fade-in-up delay-100">
              <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">About the Conference</div>
              <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6 leading-tight">
                Horizons of Research & Innovation
              </h2>
              
              <p className="text-lg text-gray-600 mb-5 leading-relaxed">
                The International Conference for Graduate Students brings together emerging researchers from around the world to share groundbreaking work and foster meaningful collaborations across disciplines.
              </p>
              
              <p className="text-base text-gray-500 mb-8 leading-relaxed">
                This conference reflects An-Najah National University's vision to promote scientific excellence and research that addresses societal and global challenges.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/registration" className="inline-flex items-center justify-center px-6 py-3 bg-primary-600 text-white text-sm font-medium uppercase tracking-wide hover:bg-primary-700 transition-colors">
                  Register Now
                  <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
                <Link href="/program" className="inline-flex items-center justify-center px-6 py-3 border-2 border-gray-300 text-gray-700 text-sm font-medium uppercase tracking-wide hover:border-primary-600 hover:text-primary-600 transition-colors">
                  View Program
                </Link>
              </div>
            </div>

            {/* Image - Takes 2 columns */}
            <div className="lg:col-span-2 fade-in-up delay-300">
              <div className="relative h-[400px] lg:h-[500px] overflow-hidden rounded-lg shadow-xl hover:shadow-2xl transition-shadow duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=800&q=80" 
                  alt="Conference attendees networking"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Visual Divider with Pattern */}
      <div className="bg-gray-50 py-12 border-y border-gray-200">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-3 gap-8 items-center opacity-40">
            <div className="h-px bg-gradient-to-r from-transparent via-gray-300 to-gray-300"></div>
            <div className="text-center">
              <svg className="w-8 h-8 mx-auto text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <div className="h-px bg-gradient-to-l from-transparent via-gray-300 to-gray-300"></div>
          </div>
        </div>
      </div>

      {/* Objectives - White with images */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">Why Attend</div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">Conference Objectives</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { 
                title: "Research Excellence", 
                desc: "Present innovative research findings and receive constructive feedback from peers and experts in your field.",
                image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&q=80",
                delay: 100
              },
              { 
                title: "Global Collaboration", 
                desc: "Encourage dialogue across disciplines, fostering holistic approaches to complex challenges.",
                image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400&q=80",
                delay: 200
              },
              { 
                title: "Professional Networks", 
                desc: "Establish lasting connections with researchers and partners worldwide.",
                image: "https://images.unsplash.com/photo-1591115765373-5207764f72e7?w=400&q=80",
                delay: 300
              },
              { 
                title: "Career Development", 
                desc: "Workshops and mentoring sessions to help early-career researchers advance their goals.",
                image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=400&q=80",
                delay: 400
              },
              { 
                title: "Global Challenges", 
                desc: "Focus on research contributing to solving pressing societal and technological challenges.",
                image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&q=80",
                delay: 500
              },
              { 
                title: "Academic Visibility", 
                desc: "Gain recognition and contribute to the broader academic community.",
                image: "https://images.unsplash.com/photo-1507413245164-6160d8298b31?w=400&q=80",
                delay: 600
              }
            ].map((obj, i) => (
              <div key={i} className={`group bg-white border border-gray-200 overflow-hidden hover:border-primary-500 hover:shadow-xl transition-all duration-500 fade-in-up delay-${obj.delay}`}>
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={obj.image} 
                    alt={obj.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-4 left-4 text-3xl font-light text-white">{String(i + 1).padStart(2, '0')}</div>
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

      {/* Schedule - Dark with card layout */}
      <div className="relative bg-gray-900 py-20">
        <div 
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=1920&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        ></div>

        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-widest text-primary-400 mb-3">August 15-17, 2026</div>
            <h2 className="text-4xl sm:text-5xl font-light text-white">Three Days of Innovation</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                day: '01',
                dayLabel: 'Day One',
                date: 'August 15',
                highlight: 'Opening & Keynotes',
                items: [
                  { time: '09:00', title: 'Registration & Welcome Coffee' },
                  { time: '10:00', title: 'Opening Ceremony' },
                  { time: '11:00', title: 'Keynote: Future of Graduate Research' },
                  { time: '14:00', title: 'Parallel Sessions (4 Tracks)' },
                  { time: '16:30', title: 'Poster Session' },
                  { time: '18:00', title: 'Welcome Reception' }
                ]
              },
              {
                day: '02',
                dayLabel: 'Day Two',
                date: 'August 16',
                highlight: 'Research & Workshops',
                items: [
                  { time: '09:00', title: 'Keynote: Interdisciplinary Innovation' },
                  { time: '11:00', title: 'Research Presentations' },
                  { time: '14:00', title: 'Workshop Sessions' },
                  { time: '16:30', title: 'Career Panel Discussion' },
                  { time: '18:00', title: 'Cultural Evening' }
                ]
              },
              {
                day: '03',
                dayLabel: 'Day Three',
                date: 'August 17',
                highlight: 'Awards & Closing',
                items: [
                  { time: '09:00', title: 'Keynote: Research Impact' },
                  { time: '11:00', title: 'Final Parallel Sessions' },
                  { time: '14:00', title: 'Best Paper Presentations' },
                  { time: '15:00', title: 'Awards Ceremony' },
                  { time: '16:00', title: 'Closing Remarks' }
                ]
              }
            ].map((day, i) => (
              <div key={i} className={`group bg-gray-800/50 border border-gray-700 hover:border-primary-500 transition-all duration-500 hover:scale-105 fade-in-up delay-${(i + 1) * 100}`}>
                <div className="bg-primary-600 p-6 text-center">
                  <div className="text-5xl font-light text-white mb-2">{day.day}</div>
                  <div className="text-sm uppercase tracking-widest text-primary-100 mb-1">{day.dayLabel}</div>
                  <div className="text-lg text-white font-light">{day.date}</div>
                </div>
                
                <div className="p-6">
                  <div className="text-lg font-medium text-white mb-6 pb-4 border-b border-gray-700">
                    {day.highlight}
                  </div>
                  
                  <div className="space-y-4">
                    {day.items.map((item, j) => (
                      <div key={j} className="flex items-start gap-4 text-sm">
                        <div className="text-primary-400 font-medium min-w-[50px]">{item.time}</div>
                        <div className="text-gray-400 group-hover:text-gray-300 transition-colors">{item.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link href="/program" className="inline-flex items-center text-sm uppercase tracking-widest text-primary-400 hover:text-white transition-colors">
              View Full Schedule
              <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>

      {/* Awards - White background with icons */}
      <div className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">Recognition</div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900">Awards & Prizes</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Best Paper Award', prize: '$1,000', icon: (
                <svg className="w-12 h-12 mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
                </svg>
              )},
              { title: 'Best Paper by Track', prize: '$500', icon: (
                <svg className="w-12 h-12 mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                </svg>
              )},
              { title: 'Best Oral Presentation', prize: '$300', icon: (
                <svg className="w-12 h-12 mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                </svg>
              )},
              { title: 'Best Poster', prize: '$200', icon: (
                <svg className="w-12 h-12 mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )},
              { title: 'Innovation Award', prize: '$500', icon: (
                <svg className="w-12 h-12 mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              )},
              { title: 'Young Researcher', prize: '$400', icon: (
                <svg className="w-12 h-12 mb-4 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              )}
            ].map((award, i) => (
              <div key={i} className={`border border-gray-200 p-8 hover:border-primary-500 hover:shadow-xl transition-all duration-500 text-center fade-in-up delay-${(i + 1) * 100}`}>
                <div className="flex justify-center">{award.icon}</div>
                <div className="text-4xl font-light text-primary-600 mb-3">{award.prize}</div>
                <h3 className="text-lg font-medium text-gray-900">{award.title}</h3>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600">Plus publication opportunities in partner journals</p>
          </div>
        </div>
      </div>

      {/* Registration - Light gray */}
      <div className="bg-gray-50 py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center mb-16">
            <div className="text-xs uppercase tracking-widest text-primary-600 mb-3">Join Us</div>
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-2">Registration</h2>
            <p className="text-gray-600">Early bird pricing until June 30, 2026</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                name: 'Student', 
                price: '$75', 
                features: ['All Sessions', 'Conference Materials', 'Refreshments', 'Networking', 'Certificate'] 
              },
              { 
                name: 'Student+', 
                price: '$229', 
                features: ['Everything in Student', 'Lunch (All Days)', 'Workshop Access', 'Priority Seating', 'Gala Dinner'], 
                featured: true 
              },
              { 
                name: 'Professional', 
                price: '$1,059', 
                features: ['Everything in Student+', 'VIP Registration', 'VIP Lounge', 'Private Networking', 'Premium Package'] 
              }
            ].map((tier, i) => (
              <div 
                key={i} 
                className={`bg-white border-2 p-8 transition-all duration-500 hover:scale-105 fade-in-up delay-${(i + 1) * 200} ${
                  tier.featured 
                    ? 'border-primary-500 shadow-xl relative' 
                    : 'border-gray-200 hover:border-primary-500 hover:shadow-lg'
                }`}
              >
                {tier.featured && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-primary-500 text-white px-4 py-1 text-xs uppercase tracking-wider">
                    Popular
                  </div>
                )}
                
                <div className="mb-8">
                  <div className="text-sm uppercase tracking-wider text-gray-500 mb-3">{tier.name}</div>
                  <div className="text-5xl font-light text-gray-900">{tier.price}</div>
                </div>
                
                <div className="space-y-3 mb-8">
                  {tier.features.map((feature, j) => (
                    <div key={j} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-primary-500 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span className="text-sm text-gray-600">{feature}</span>
                    </div>
                  ))}
                </div>

                <Link 
                  href="/registration" 
                  className={`block text-center py-3 text-sm uppercase tracking-wider transition-colors ${
                    tier.featured 
                      ? 'bg-primary-600 text-white hover:bg-primary-700' 
                      : 'bg-gray-900 text-white hover:bg-gray-800'
                  }`}
                >
                  Register
                </Link>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Contact - Dark with image grid */}
      <div className="bg-gray-900 py-20 border-t border-gray-800">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="text-xs uppercase tracking-widest text-primary-400 mb-3">Get In Touch</div>
              <h2 className="text-4xl sm:text-5xl font-light text-white mb-6">Have Questions?</h2>
              <p className="text-lg text-gray-400 mb-8 leading-relaxed">
                Our team is here to help with registration support, accommodation information, or any inquiries about the conference.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Email</div>
                    <a href="mailto:info@fgsconf.najah.edu" className="text-white hover:text-primary-400 transition-colors">
                      info@fgsconf.najah.edu
                    </a>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-gray-500 mb-1">Phone</div>
                    <a href="tel:+970923456789" className="text-white hover:text-primary-400 transition-colors">
                      +970-9-234-5678
                    </a>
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
                  alt="Conference venue"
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
