"use client";

import { forwardRef } from "react";

const Mainhero = forwardRef(function Mainhero(
  {
    wordmarkRef,
    title = "PORTFOLIO.",
    bgColor = "#67ACA8",
    textColor = "#FFEFD2",
    zoomOrigin = "56%, 50%",
    className = "",
  },
  sectionRef
) {
  return (
    <section
      ref={sectionRef}
      aria-label="Portfolio Introduction"
      style={{ backgroundColor: bgColor }}
      className={`relative flex h-screen w-full items-center justify-center overflow-hidden px-4 ${className}`}
    >
      <h1
        ref={wordmarkRef}
        style={{ color: textColor }}
        className="select-none font-poppins text-center font-black uppercase tracking-[-0.04em] leading-none text-[clamp(3.25rem,14vw,12rem)] origin-center will-change-transform"
      >
        {title}
      </h1>
    </section>
  );
});

Mainhero.displayName = "Mainhero";

export default Mainhero;