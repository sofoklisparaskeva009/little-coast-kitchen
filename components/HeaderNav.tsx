"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";

export default function HeaderNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 px-6 sm:px-10 lg:px-16 ${
        scrolled
          ? "py-3.5 bg-[#05111D]/85 backdrop-blur-md shadow-xl border-b border-[#D8C4A0]/15"
          : "py-6 bg-transparent"
      }`}
    >
      <nav
        className="max-w-7xl mx-auto flex items-center justify-between"
        aria-label="Global Navigation"
      >
        {/* Brand Logo Left */}
        <a
          href="#"
          className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] focus-visible:ring-offset-4 focus-visible:ring-offset-[#05111D] rounded-sm"
        >
          <Image
            src="/assets/logos/logo-light.png"
            alt="Little Coast Mediterranean Kitchen"
            width={180}
            height={44}
            priority
            className="h-9 sm:h-11 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </a>

        {/* Desktop Navigation Links & CTA Right */}
        <div className="hidden md:flex items-center space-x-7 lg:space-x-9">
          <a
            href="#menu"
            className="text-sm font-medium text-[#F8F1E8]/90 hover:text-[#D8C4A0] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05111D] rounded-xs"
          >
            Menu
          </a>
          <a
            href="#story"
            className="text-sm font-medium text-[#F8F1E8]/90 hover:text-[#D8C4A0] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05111D] rounded-xs"
          >
            Our Story
          </a>
          <a
            href="#visit"
            className="text-sm font-medium text-[#F8F1E8]/90 hover:text-[#D8C4A0] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05111D] rounded-xs"
          >
            Visit
          </a>
          <a
            href="#visit"
            className="text-sm font-medium text-[#F8F1E8]/90 hover:text-[#D8C4A0] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05111D] rounded-xs"
          >
            Reservations
          </a>

          {/* Primary CTA Button */}
          <a
            href="#visit"
            className="inline-flex items-center justify-center px-5.5 py-2.5 rounded-full text-sm font-medium bg-[#C97745] text-[#F8F1E8] hover:bg-[#B36537] active:bg-[#A0582D] transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F8F1E8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#05111D]"
          >
            Book a table
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-[#F8F1E8] hover:text-[#D8C4A0] hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745]"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Drawer Navigation with smooth entrance animation */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-4 pb-6 px-6 bg-[#05111D]/95 border border-[#D8C4A0]/20 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-col space-y-4 text-center animate-scale-in">
          <a
            href="#menu"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-base font-medium text-[#F8F1E8] hover:text-[#D8C4A0] transition-colors"
          >
            Menu
          </a>
          <a
            href="#story"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-base font-medium text-[#F8F1E8] hover:text-[#D8C4A0] transition-colors"
          >
            Our Story
          </a>
          <a
            href="#visit"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-base font-medium text-[#F8F1E8] hover:text-[#D8C4A0] transition-colors"
          >
            Visit
          </a>
          <a
            href="#visit"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-base font-medium text-[#F8F1E8] hover:text-[#D8C4A0] transition-colors"
          >
            Reservations
          </a>
          <a
            href="#visit"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-full text-base font-medium bg-[#C97745] text-[#F8F1E8] hover:bg-[#B36537] transition-all"
          >
            Book a table
          </a>
        </div>
      )}
    </header>
  );
}
