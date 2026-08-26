"use client";

import React from "react";
import Image from "next/image";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function AboutVisit() {
  return (
    <section
      id="story"
      className="relative bg-[#F8F1E8] text-[#05111D] py-20 lg:py-28 px-6 sm:px-12 lg:px-16 overflow-hidden border-t border-[#D8C4A0]/20 scroll-mt-20 lg:scroll-mt-28"
    >
      {/* Soft Ambient Corner Light Glows */}
      <div
        className="absolute top-0 left-0 -translate-x-1/3 -translate-y-1/3 w-[500px] h-[500px] bg-[#C97745]/12 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute bottom-0 right-0 translate-x-1/3 translate-y-1/3 w-[500px] h-[500px] bg-[#8FA3A2]/20 rounded-full blur-[120px] pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Our Story */}
        <div className="lg:col-span-6 flex flex-col justify-center space-y-6 pt-2">
          {/* Eyebrow in Olive Leaf */}
          <span className="text-[#626B4F] text-xs sm:text-sm font-sans tracking-[0.25em] uppercase font-semibold block">
            Our Story
          </span>

          {/* Serif H2 Title */}
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal text-[#05111D] leading-[1.18] tracking-tight">
            Mediterranean food{" "}
            <span className="italic text-[#C97745]">with Greek roots</span>
          </h2>

          {/* Thin Terracotta Divider Line */}
          <div className="w-16 h-[2px] bg-[#C97745]/70 rounded-full my-1" />

          {/* Paragraph 1 */}
          <p className="font-sans text-base sm:text-lg text-[#123047]/85 font-light leading-relaxed">
            Little Coast is a Mediterranean kitchen inspired by the food of Greece: fresh seafood, grilled meats, seasonal vegetables, olive oil, herbs, and simple dishes made well.
          </p>

          {/* Paragraph 2 */}
          <p className="font-sans text-base sm:text-lg text-[#123047]/85 font-light leading-relaxed">
            We focus on quality ingredients, straightforward cooking, and a warm dining experience. Our menu brings together familiar Greek flavors with a relaxed coastal setting.
          </p>

          {/* Paragraph 3 */}
          <p className="font-sans text-base sm:text-lg text-[#123047]/85 font-light leading-relaxed">
            At the center of the kitchen is the grill, where dishes like octopus, lamb chops, souvlaki, and fresh fish are cooked over fire and finished simply.
          </p>

          {/* Pull Quote */}
          <blockquote className="border-l-4 border-[#C97745] pl-6 py-2.5 my-4 font-serif italic text-xl sm:text-2xl text-[#05111D] bg-[#FFF8EF]/60 rounded-r-2xl shadow-sm">
            “Good food, good wine, and a table worth staying at.”
          </blockquote>
        </div>

        {/* Right Column: Visuals & Overlapping Visit Card */}
        <div className="lg:col-span-6 flex flex-col relative pb-6 lg:pb-12">
          {/* Large Vertical Image */}
          <div className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-[#05111D]/10 group">
            <Image
              src="/assets/exterior.png"
              alt="Rustic exterior of Little Coast Mediterranean kitchen at dusk"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          {/* Overlapping Visit Card */}
          <div
            id="visit"
            className="relative -mt-20 sm:-mt-28 mx-4 sm:mx-8 lg:absolute lg:bottom-0 lg:-left-8 lg:right-6 lg:m-0 bg-[#FFF8EF]/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#D8C4A0]/40 text-[#05111D] transition-transform duration-300 ease-out hover:-translate-y-2 scroll-mt-24 lg:scroll-mt-28"
          >
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#D8C4A0]/30">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#05111D] tracking-tight">
                Visit Us
              </h3>
            </div>

            <div className="space-y-4 font-sans text-sm sm:text-base text-[#123047]">
              {/* Location */}
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-[#C97745] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#05111D]">Location</p>
                  <p className="text-sm text-[#123047]/80">104 Coastal Highway, Little Coast</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start space-x-3.5 pt-3 border-t border-[#D8C4A0]/30">
                <Clock className="w-5 h-5 text-[#C97745] shrink-0 mt-0.5" />
                <div className="space-y-1 text-sm flex-1">
                  <p className="font-medium text-[#05111D] mb-1">Hours</p>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#123047]/80">Tue - Thu:</span>
                    <span className="font-medium text-[#05111D]">5:00 PM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#123047]/80">Fri - Sat:</span>
                    <span className="font-medium text-[#05111D]">5:00 PM - 11:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#123047]/80">Sun:</span>
                    <span className="font-medium text-[#05111D]">4:00 PM - 10:00 PM</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#123047]/80">Monday:</span>
                    <span className="font-medium text-[#05111D]">Closed</span>
                  </div>
                </div>
              </div>

              {/* Inquiries */}
              <div className="pt-3 border-t border-[#D8C4A0]/30 space-y-2">
                <p className="font-medium text-[#05111D] text-sm">Inquiries</p>
                <div className="flex items-center space-x-3.5 text-sm">
                  <Phone className="w-4 h-4 text-[#C97745] shrink-0" />
                  <a
                    href="tel:+15553214700"
                    className="text-[#123047]/90 hover:text-[#C97745] transition-colors"
                  >
                    +1 (555) 321-4700
                  </a>
                </div>
                <div className="flex items-center space-x-3.5 text-sm">
                  <Mail className="w-4 h-4 text-[#C97745] shrink-0" />
                  <a
                    href="mailto:hello@littlecoast.com"
                    className="text-[#123047]/90 hover:text-[#C97745] transition-colors"
                  >
                    hello@littlecoast.com
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
