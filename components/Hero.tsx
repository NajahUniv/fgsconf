import Link from 'next/link';

export default function Hero() {
  return (
    <div className="relative bg-gradient-to-br from-gray-900 via-primary-900 to-gray-900 text-white overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-20"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1920&q=80')",
        }}
      ></div>
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-gray-900/50 to-gray-900"></div>
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-40">
        {/* Countdown Banner */}
        <div className="text-center mb-8">
          <p className="text-sm uppercase tracking-wider text-primary-300 mb-2">Conference Starts In</p>
          <div className="flex justify-center gap-4 sm:gap-8">
            <div className="text-center">
              <div className="text-3xl sm:text-5xl font-bold text-primary-400">289</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">Days</div>
            </div>
            <div className="text-3xl sm:text-5xl font-bold text-primary-400">:</div>
            <div className="text-center">
              <div className="text-3xl sm:text-5xl font-bold text-primary-400">15</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">Hours</div>
            </div>
            <div className="text-3xl sm:text-5xl font-bold text-primary-400">:</div>
            <div className="text-center">
              <div className="text-3xl sm:text-5xl font-bold text-primary-400">42</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1">Minutes</div>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-primary-200 to-primary-400">
            International Conference for Graduate Students
          </h1>
          <p className="text-xl sm:text-2xl font-semibold text-primary-300 mb-4">
            Horizons of Research and Innovation
          </p>
          <p className="text-lg sm:text-xl text-gray-300 mb-12 max-w-3xl mx-auto">
            Graduate Students' Visions for the Future
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <div className="flex items-center gap-3 text-center sm:text-left">
              <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              <div>
                <div className="text-sm text-gray-400">Date</div>
                <div className="text-lg font-semibold">August 15-17, 2026</div>
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-primary-700"></div>
            <div className="flex items-center gap-3 text-center sm:text-left">
              <svg className="w-6 h-6 text-primary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <div>
                <div className="text-sm text-gray-400">Location</div>
                <div className="text-lg font-semibold">An-Najah University, Nablus</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/registration"
              className="group relative rounded-lg bg-primary-500 px-8 py-4 text-base font-semibold text-white shadow-lg hover:bg-primary-600 transition-all duration-300 hover:scale-105 hover:shadow-primary-500/50"
            >
              <span className="relative z-10">Register Now</span>
              <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-primary-400 to-primary-600 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </Link>
            <Link
              href="/program"
              className="rounded-lg bg-white/10 backdrop-blur-sm px-8 py-4 text-base font-semibold text-white border-2 border-white/20 hover:bg-white/20 hover:border-primary-400 transition-all duration-300 hover:scale-105"
            >
              View Program
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Wave - Simplified */}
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
