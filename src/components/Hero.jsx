import React from 'react';
import Image from 'next/image';

export default function Hero({ user }) {
  return (
    <section id="home" className="relative h-screen w-full overflow-hidden bg-slate-50 flex items-center">
      {/* Background Glow */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-blue-600/20 blur-[120px] rounded-full z-0" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 items-center gap-12">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-black tracking-tight text-black md:text-5xl leading-tight">
            Hi, I'm <br />
          </h1>
          <h1 className="mb-4 text-5xl font-black tracking-tight text-black md:text-8xl leading-tight">
             <span className="text-blue-500">{user?.name || 'Satria'}</span>
          </h1>
          <p className="mb-10 text-lg leading-relaxed text-slate-900 md:text-xl font-medium max-w-lg">
            {user?.bio || 'Full-stack developer building modern web experiences.'}
          </p>
        </div>

        <div className="relative flex justify-center lg:justify-end z-10">
          {/* PARENT CONTAINER: Must be 'relative' for Next.js Image 'fill' to work */}
          <div className="relative w-full max-w-[500px] aspect-[3/5] rounded-[2rem] overflow-hidden">
            <Image 
              src="/image/hero.png" // Ensure file is at public/image/hero.png
              alt="Hero Profile" 
              fill                  // Makes image fill the parent div
              priority              // Loads this image immediately (best for Hero)
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 500px"
            />
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 lg:left-6 lg:translate-x-0 animate-bounce text-slate-500">
        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
        </svg>
      </div>
    </section>
  );
}