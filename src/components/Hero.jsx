import React, { forwardRef } from 'react';
import Image from 'next/image';


const Hero = forwardRef(function Hero({user}, ref){
  return (
    <section
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-main text-neutral-100 flex flex-col justify-between px-6 sm:px-10 py-8"
    >
      <div className="pointer-events-none absolute top-1/4 right-1/4 w-96 h-96 bg-neutral-500/10 blur-[140px] rounded-full z-0" />

      {/* Top Metadata Bar
      <div className="relative z-20 w-full max-w-7xl mx-auto flex items-center justify-between text-xs uppercase tracking-widest text-neutral-400">
        <span>Creative Portfolio</span>
        <span>Meruya Selatan, West Jakarta</span>
      </div> */}

      {/* Main Content: Left Stacked Typography + Right Portrait Frame */}
      <div className="relative z-10 w-full max-w-7xl mx-auto my-auto py-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
        <div className="lg:col-span-6">
          <h1 className="font-extrabold uppercase tracking-tighter leading-[0.88] text-6xl md:text-8xl xl:text-[7.5rem] text-secondary">
            HELLO, I&apos;M
            <br />
            SATRIA HIDAYAT
          </h1>

          {/* <p className="mt-6 text-3xl leading-relaxed text-contrast font-normal max-w-lg">
            {user?.bio ||
              "I'm a Jakarta-based developer and multidisciplinary creator specializing in full-stack web systems (Laravel, React, Python) alongside UI/UX, graphic design, digital art, and street photography."}
          </p> */}
        </div>

        <div className="lg:col-span-6 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[460px] aspect-[4/5] bg-secondary overflow-hidden">
            <Image
              src="/image/hero.png"
              alt="Satria Hidayat"
              fill
              priority
              className="object-cover object-top"
              sizes="(max-width: 768px) 100vw, 460px"
            />
          </div>
        </div>
      </div>

      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-neutral-400 border-t border-neutral-900 pt-4">
        <span className="hidden sm:inline">@shattt_</span>
        <span>satria.hidayat43@gmail.com</span>
        <a
          href="#about"
          className="inline-flex items-center gap-2 text-neutral-300 hover:text-white transition-colors"
        >
          <span>Scroll</span>
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="w-4 h-4 animate-bounce"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" />
          </svg>
        </a>
      </div>
    </section>
  );
});

Hero.displayName = 'Hero';

export default Hero;