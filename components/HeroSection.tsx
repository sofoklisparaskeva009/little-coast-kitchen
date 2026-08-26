import React from "react";
import Image from "next/image";

export default function HeroSection() {
  return (
    <div className="relative min-h-[calc(100vh-73px)] w-full flex flex-col justify-center overflow-hidden bg-[#05111D] py-12 md:py-20">
      {/* 1. Full-Bleed Background Image */}
      <div className="absolute inset-0 z-0 select-none">
        <Image
          src="/assets/hero.png"
          alt="Little Coast Mediterranean Kitchen atmosphere"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Soft Dark Overlay */}
        <div className="absolute inset-0 bg-[#05111D]/65 backdrop-contrast-[1.05]" />
      </div>

      {/* 2. Hero Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-12 lg:px-16 w-full my-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: Eyebrow, Headline, Subhead & CTAs */}
          <div className="md:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow */}
            <div className="inline-flex items-center space-x-3 mb-5">
              <span className="text-xs sm:text-sm font-sans tracking-[0.25em] uppercase text-[#D8C4A0] font-semibold">
                Mediterranean Kitchen
              </span>
            </div>

            {/* Headline (serif, 2 lines, 2nd line italic) */}
            <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-normal text-white tracking-tight leading-[1.08] mb-6">
              Greek-inspired food<br />
              <span className="italic font-normal">by the coast</span>
            </h1>

            {/* Subhead */}
            <p className="font-sans text-sm sm:text-base lg:text-lg text-white/85 font-light leading-relaxed mb-8 max-w-xl">
              A relaxed Mediterranean restaurant serving grilled meats,<br className="hidden sm:inline" />
              seafood, fresh salads, and classic Greek dishes near the harbor.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full sm:w-auto">
              <a
                href="#reservation"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C97745] text-white hover:bg-[#B36537] active:bg-[#A0582D] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                RESERVE A TABLE
              </a>
              <a
                href="#menu"
                className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-xs font-bold uppercase tracking-wider border border-white/40 text-white hover:bg-white/10 hover:border-white transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                VIEW MENU
              </a>
            </div>
          </div>

          {/* Right Column: Large rounded ivory card with Little Coast logo (hidden on mobile) */}
          <div className="md:col-span-5 hidden md:flex items-center justify-center lg:justify-end">
            <div className="bg-[#FAF5EF] rounded-[32px] p-8 sm:p-10 shadow-2xl border border-white/20 w-full max-w-[360px] aspect-square flex items-center justify-center transition-transform duration-500 hover:scale-[1.02]">
              <div className="relative w-full h-full flex items-center justify-center">
                <Image
                  src="/assets/logos/logo-dark.png"
                  alt="Little Coast Logo"
                  width={300}
                  height={220}
                  priority
                  className="w-full h-auto object-contain max-h-[220px]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

