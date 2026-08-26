"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useMenuModal } from "@/context/MenuModalContext";

export default function HeaderNav() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { openMenu } = useMenuModal();

  const handleMenuClick = (e: React.MouseEvent) => {
    e.preventDefault();
    openMenu();
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#05111D]/80 backdrop-blur-md border-b border-white/10 px-6 sm:px-10 lg:px-16 py-4 transition-all duration-300">
      <nav
        className="max-w-7xl mx-auto flex items-center justify-between"
        aria-label="Global Navigation"
      >
        {/* Brand Logo Left */}
        <a
          href="#"
          className="flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] rounded-sm"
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
        <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
          <a
            href="#"
            className="text-xs font-bold tracking-wider uppercase text-white/90 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745]"
          >
            HOME
          </a>
          <a
            href="#featured-dishes"
            className="text-xs font-bold tracking-wider uppercase text-white/90 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745]"
          >
            FEATURED DISHES
          </a>
          <button
            type="button"
            onClick={openMenu}
            className="text-xs font-bold tracking-wider uppercase text-white/90 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] cursor-pointer"
          >
            MENU
          </button>
          <a
            href="#reservation"
            className="text-xs font-bold tracking-wider uppercase text-white/90 hover:text-[#C97745] transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745]"
          >
            RESERVATIONS
          </a>
          <a
            href="#story"
            className="text-xs font-bold tracking-wider uppercase text-white/90 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745]"
          >
            OUR STORY
          </a>
          <a
            href="#visit"
            className="text-xs font-bold tracking-wider uppercase text-white/90 hover:text-white transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745]"
          >
            VISIT
          </a>

          {/* Primary CTA Button */}
          <a
            href="#reservation"
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C97745] text-white hover:bg-[#B36537] active:bg-[#A0582D] transition-all duration-200 shadow-md hover:shadow-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            BOOK A TABLE
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden inline-flex items-center justify-center p-2 rounded-lg text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745]"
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

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="md:hidden mt-3 pt-4 pb-6 px-6 bg-[#05111D]/95 border border-white/15 backdrop-blur-xl rounded-2xl shadow-2xl flex flex-col space-y-4 text-center animate-scale-in">
          <a
            href="#"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-xs font-bold tracking-wider uppercase text-white hover:text-[#D8C4A0] transition-colors"
          >
            HOME
          </a>
          <a
            href="#featured-dishes"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-xs font-bold tracking-wider uppercase text-white hover:text-[#D8C4A0] transition-colors"
          >
            FEATURED DISHES
          </a>
          <button
            type="button"
            onClick={handleMenuClick}
            className="py-2 text-xs font-bold tracking-wider uppercase text-white hover:text-[#D8C4A0] transition-colors text-center"
          >
            MENU
          </button>
          <a
            href="#reservation"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-xs font-bold tracking-wider uppercase text-[#D8C4A0] hover:text-[#C97745] transition-colors"
          >
            RESERVATIONS
          </a>
          <a
            href="#story"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-xs font-bold tracking-wider uppercase text-white hover:text-[#D8C4A0] transition-colors"
          >
            OUR STORY
          </a>
          <a
            href="#visit"
            onClick={() => setMobileMenuOpen(false)}
            className="py-2 text-xs font-bold tracking-wider uppercase text-white hover:text-[#D8C4A0] transition-colors"
          >
            VISIT
          </a>
          <a
            href="#reservation"
            onClick={() => setMobileMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center px-6 py-3 rounded-full text-xs font-bold tracking-wider uppercase bg-[#C97745] text-white hover:bg-[#B36537] transition-all"
          >
            BOOK A TABLE
          </a>
        </div>
      )}
    </header>
  );
}
