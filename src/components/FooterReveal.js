'use client';

import React, { useEffect, useRef, useState } from 'react';

export default function FooterReveal({ children, footer }) {
    const wrapperRef = useRef(null);
    const [tight, setTight] = useState(false);

    useEffect(() => {
        const update = () => {
            const wrapper = wrapperRef.current;
            if (!wrapper) return;
            // offsetHeight ignores the scale, so the threshold stays stable
            setTight(window.scrollY + window.innerHeight > wrapper.offsetHeight + 1);
        };

        update();
        window.addEventListener('scroll', update, { passive: true });
        window.addEventListener('resize', update);

        return () => {
            window.removeEventListener('scroll', update);
            window.removeEventListener('resize', update);
        };
    }, []);

    // Click the shrunken page to snap back to it
    const handleClick = (e) => {
        if (!tight || e.detail === 0) return; // let keyboard activation through
        e.preventDefault();
        e.stopPropagation();
        window.scrollTo({
            top: wrapperRef.current.offsetHeight - window.innerHeight,
            behavior: 'smooth',
        });
    };

    const scrollToBottom = () =>
        window.scrollTo({ top: document.documentElement.scrollHeight, behavior: 'smooth' });

    return (
        <>
            {/* No transform classes unless tight: they would break the GSAP pin */}
            <div
                ref={wrapperRef}
                onClickCapture={handleClick}
                className={`relative z-10 bg-background origin-bottom transition-all duration-500 motion-reduce:transition-none ${
                    tight ? 'scale-90 rounded-b-3xl overflow-clip cursor-pointer shadow-2xl' : ''
                }`}
            >
                {children}
            </div>

            {/* Stays behind the page and is uncovered as you reach the end */}
            <div className="sticky bottom-0 z-0">{footer}</div>

            {!tight && (
                <button
                    type="button"
                    onClick={scrollToBottom}
                    aria-label="Scroll to bottom"
                    className="fixed bottom-6 left-1/2 -translate-x-1/2 z-20"
                >
                    <span className="block animate-bounce motion-reduce:animate-none rounded-full bg-black/60 px-4 py-2 text-2xl text-white">
                        ↓
                    </span>
                </button>
            )}
        </>
    );
}