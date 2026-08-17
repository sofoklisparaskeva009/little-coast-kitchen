import React from "react";
import Image from "next/image";
import HeaderNav from "./HeaderNav";

export default function HeroSection() {
  return (
    <div className="relative min-h-screen w-full flex flex-col justify-between overflow-hidden bg-[#05111D]">
      {/* 1. Full-Bleed Background Image */}
      <div className="absolute inset-0 z-0 select-none">
        <Image
          src="/assets/hero.png"
          alt="Little Coast Mediterranean Kitchen atmosphere with wood-fired oven and coastal dining table"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        {/* Soft Dark Overlay for Maximum Readability (No gradients on primary elements) */}
        <div className="absolute inset-0 bg-[#05111D]/65 backdrop-contrast-[1.05]" />
      </div>

      {/* 2. Top Navigation */}
      <HeaderNav />

      {/* 3. Main Centered Hero Content */}
      <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center px-6 sm:px-12 lg:px-16 pt-32 pb-24 max-w-5xl mx-auto my-auto">
        {/* Eyebrow */}
        <div className="inline-flex items-center space-x-3 mb-5 animate-fade-in-down animation-delay-100">
          <span className="h-[1px] w-8 sm:w-12 bg-[#D8C4A0]/60"></span>
          <span className="text-xs sm:text-sm font-sans tracking-[0.25em] uppercase text-[#D8C4A0] font-medium">
            Mediterranean Kitchen
          </span>
          <span className="h-[1px] w-8 sm:w-12 bg-[#D8C4A0]/60"></span>
        </div>

        {/* Large Serif Headline */}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-normal text-[#F8F1E8] tracking-tight leading-[1.08] max-w-4xl drop-shadow-sm animate-fade-in-up animation-delay-200">
          Where Sun-Kissed Salt Meets Open Flame
        </h1>

        {/* One-Line Subhead */}
        <p className="mt-6 font-sans text-base sm:text-lg md:text-xl text-[#F8F1E8]/90 max-w-2xl font-light leading-relaxed animate-fade-in-up animation-delay-300">
          Seasonal coastal dining and wood-fired Mediterranean flavors along the harbor.
        </p>

        {/* Action Buttons */}
        <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full sm:w-auto animate-fade-in-up animation-delay-400">
          {/* Primary CTA */}
          <a
            href="#visit"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-medium bg-[#C97745] text-[#F8F1E8] hover:bg-[#B36537] active:bg-[#A0582D] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05111D]"
          >
            Reserve a table
          </a>

          {/* Secondary CTA */}
          <a
            href="#menu"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 rounded-full text-base font-medium border border-[#D8C4A0]/50 text-[#F8F1E8] hover:bg-[#FFF8EF]/10 hover:border-[#D8C4A0] transition-all duration-300 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D8C4A0] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05111D]"
          >
            View menu
          </a>
        </div>
      </div>

      {/* 4. Bottom-Left Subtle Info (Address & Opening Hours) */}
      <footer className="relative z-10 px-6 sm:px-10 lg:px-16 pb-8 pt-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-end justify-between text-xs sm:text-sm text-[#8FA3A2] space-y-3 sm:space-y-0">
          {/* Address & Hours Left */}
          <div className="flex flex-col space-y-1.5 font-light border-l-2 border-[#C97745]/70 pl-3">
            <div className="flex items-center space-x-2 text-[#D8C4A0]/90 font-normal">
              <svg
                className="w-4 h-4 text-[#C97745] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
                />
              </svg>
              <span>104 Coastal Highway • Port District</span>
            </div>
            <div className="flex items-center space-x-2 text-[#8FA3A2]">
              <svg
                className="w-4 h-4 text-[#8FA3A2] shrink-0"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.75"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                />
              </svg>
              <span>Mon – Sun: 12:30 PM – 11:30 PM</span>
            </div>
          </div>

          {/* Right subtle tagline / indicator */}
          <div className="hidden sm:block text-right text-xs text-[#8FA3A2]/60 uppercase tracking-widest font-sans">
            Mediterranean Coast
          </div>
        </div>
      </footer>
    </div>
  );
}
