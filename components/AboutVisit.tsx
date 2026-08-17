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
            Greek Mediterranean dining,{" "}
            <span className="italic text-[#C97745]">shaped by the coast.</span>
          </h2>

          {/* Thin Terracotta Divider Line */}
          <div className="w-16 h-[2px] bg-[#C97745]/70 rounded-full my-1" />

          {/* Paragraph 1 */}
          <p className="font-sans text-base sm:text-lg text-[#123047]/85 font-light leading-relaxed">
            Rooted in the timeless cadence of the Aegean, Little Coast was born from a devotion to elemental cooking and harbor hospitality. Every morning begins at the sea wall, selecting wild red mullet, sea bass, and octopus directly from local wooden fishing boats as the morning mist settles over the water.
          </p>

          {/* Elegant Blockquote (< 10 words) */}
          <blockquote className="border-l-4 border-[#C97745] pl-6 py-2.5 my-4 font-serif italic text-xl sm:text-2xl text-[#05111D] bg-[#FFF8EF]/60 rounded-r-2xl shadow-sm">
            “Every plate tells a story of salt, wind, and embers.”
          </blockquote>

          {/* Paragraph 2 */}
          <p className="font-sans text-base sm:text-lg text-[#123047]/85 font-light leading-relaxed">
            Our kitchen honors the raw purity of the Greek coast: hand-harvested Kalamata olives, wild mountain oregano picked from sun-drenched hillsides, and golden extra virgin olive oil. Above all, we embrace the patient art of wood-fire cooking, where open olive-wood embers gently sear and infuse every dish with subtle smoky depth.
          </p>
        </div>

        {/* Right Column: Visuals & Overlapping Contact Card */}
        <div className="lg:col-span-6 flex flex-col relative pb-6 lg:pb-12">
          {/* Large Vertical Image with hover zoom */}
          <div className="relative w-full h-[460px] sm:h-[540px] lg:h-[600px] rounded-3xl overflow-hidden shadow-2xl bg-[#05111D]/10 group">
            <Image
              src="/assets/exterior.png"
              alt="Little Coast Mediterranean Kitchen exterior view along the harbor"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              loading="lazy"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          </div>

          {/* Overlapping Visit Contact Card */}
          <div
            id="visit"
            className="relative -mt-20 sm:-mt-28 mx-4 sm:mx-8 lg:absolute lg:bottom-0 lg:-left-8 lg:right-6 lg:m-0 bg-[#FFF8EF]/95 backdrop-blur-md rounded-3xl p-6 sm:p-8 shadow-2xl border border-[#D8C4A0]/40 text-[#05111D] transition-transform duration-300 ease-out hover:-translate-y-2 scroll-mt-24 lg:scroll-mt-28"
          >
            <div className="flex items-center justify-between mb-5 pb-3 border-b border-[#D8C4A0]/30">
              <h3 className="font-serif text-2xl font-normal text-[#05111D] tracking-tight">
                Visit Us
              </h3>
              <span className="text-xs font-sans uppercase tracking-[0.2em] font-semibold text-[#626B4F] bg-[#626B4F]/10 px-3 py-1 rounded-full">
                Harbor Front
              </span>
            </div>

            <div className="space-y-4 font-sans text-sm sm:text-base text-[#123047]">
              {/* Address */}
              <div className="flex items-start space-x-3.5">
                <MapPin className="w-5 h-5 text-[#C97745] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#05111D]">104 Coastal Highway</p>
                  <p className="text-xs sm:text-sm text-[#123047]/70">Old Harbor Promenade, Port District</p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center space-x-3.5">
                <Phone className="w-5 h-5 text-[#C97745] shrink-0" />
                <a
                  href="tel:+302810948210"
                  className="font-medium text-[#05111D] hover:text-[#C97745] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] rounded-xs"
                >
                  +30 2810 948 210
                </a>
              </div>

              {/* Email */}
              <div className="flex items-center space-x-3.5">
                <Mail className="w-5 h-5 text-[#C97745] shrink-0" />
                <a
                  href="mailto:hello@littlecoast.gr"
                  className="font-medium text-[#05111D] hover:text-[#C97745] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C97745] rounded-xs"
                >
                  hello@littlecoast.gr
                </a>
              </div>

              {/* Operating Hours */}
              <div className="flex items-start space-x-3.5 pt-3 border-t border-[#D8C4A0]/30">
                <Clock className="w-5 h-5 text-[#C97745] shrink-0 mt-0.5" />
                <div className="space-y-1.5 text-xs sm:text-sm flex-1">
                  <div className="flex justify-between gap-4">
                    <span className="font-medium text-[#05111D]">Monday – Thursday</span>
                    <span className="text-[#123047]/80">13:00 – 23:30</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="font-medium text-[#05111D]">Friday – Sunday</span>
                    <span className="text-[#123047]/80">12:30 – 00:30</span>
                  </div>
                  <p className="text-[11px] text-[#626B4F] italic pt-1">
                    * Kitchen closes 1 hour before midnight
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
