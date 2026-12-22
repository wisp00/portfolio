'use client';

import { useState } from 'react';

export function Header() {
  const [isExpanded, setIsExpanded] = useState(false);

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Projects', href: '#projects' },
  ];

  const scrollToSection = (href) => {
    if (typeof window !== 'undefined') {
      const element = document.querySelector(href);
      if (element) {
        const offset = 80;
        const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
        const offsetPosition = elementPosition - offset;

        window.scrollTo({
          top: offsetPosition,
          behavior: 'smooth',
        });
      }
    }
    setIsExpanded(false);
  };

  return (
    <header className="fixed top-5 left-0 right-0 z-50 flex justify-center px-4 pointer-events-none">
      <nav
        className={`pointer-events-auto flex items-center bg-[#fefae8] border-2 border-[#212121] shadow-[4px_4px_0_#212121] rounded-full h-14 px-2 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          isExpanded ? 'max-w-[420px] px-3' : 'max-w-[56px]'
        }`}
      >
        {/* Center / Left Trigger Logo or Symbol */}
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          aria-label={isExpanded ? 'Close navigation' : 'Open navigation'}
          aria-expanded={isExpanded}
          className="shrink-0 w-10 h-10 rounded-full bg-[#ffd900] border-2 border-[#212121] flex items-center justify-center font-mono font-black text-sm text-[#212121] transition-transform duration-300 hover:scale-105 cursor-pointer"
        >
          <span
            className={`transition-transform duration-300 ${
              isExpanded ? 'rotate-90' : 'rotate-0'
            }`}
          >
            {isExpanded ? '✕' : '>'}
          </span>
        </button>

        <div
          className={`flex items-center gap-1 sm:gap-2 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isExpanded
              ? 'opacity-100 translate-x-0 ml-3 pr-2'
              : 'opacity-0 -translate-x-4 ml-0 w-0 pointer-events-none'
          }`}
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => scrollToSection(item.href)}
              className="whitespace-nowrap px-3 py-1.5 rounded-full font-mono text-xs sm:text-sm font-bold uppercase tracking-wider text-[#212121] hover:bg-[#212121] hover:text-[#fefae8] transition-colors cursor-pointer"
            >
              {item.label}
            </button>
          ))}
        </div>
      </nav>
    </header>
  );
}