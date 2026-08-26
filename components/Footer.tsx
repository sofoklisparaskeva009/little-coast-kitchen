import React from "react";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-[#05111D] text-[#F8F1E8] border-t border-[#D8C4A0]/15 py-16 px-6 sm:px-12 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-[#D8C4A0]/15">
          {/* Brand & Line Column */}
          <div className="md:col-span-5 space-y-4">
            <a href="#" className="inline-block mb-2">
              <Image
                src="/assets/logos/logo-light.png"
                alt="Little Coast Logo"
                width={180}
                height={44}
                className="h-10 w-auto object-contain"
              />
            </a>
            <p className="font-sans text-sm sm:text-base text-[#F8F1E8]/80 font-light leading-relaxed max-w-md">
              Little Coast is a Mediterranean kitchen near the harbor, serving Greek-inspired dishes, grilled seafood, meats, salads, and desserts.
            </p>
          </div>

          {/* Column: Explore */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-serif text-lg font-normal text-[#D8C4A0] tracking-wide">
              Explore
            </h4>
            <ul className="space-y-2 font-sans text-sm text-[#F8F1E8]/80 font-light">
              <li>
                <a href="#" className="hover:text-[#D8C4A0] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#featured-dishes" className="hover:text-[#D8C4A0] transition-colors">
                  Featured Dishes
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-[#D8C4A0] transition-colors">
                  Table Reservations
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#D8C4A0] transition-colors">
                  About Little Coast
                </a>
              </li>
              <li>
                <a href="#visit" className="hover:text-[#D8C4A0] transition-colors">
                  Visit & Location
                </a>
              </li>
            </ul>
          </div>

          {/* Column: Contact & Hours */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="font-serif text-lg font-normal text-[#D8C4A0] tracking-wide">
              Contact & Hours
            </h4>
            <div className="space-y-2 font-sans text-sm text-[#F8F1E8]/80 font-light leading-relaxed">
              <p>
                <strong className="font-medium text-[#F8F1E8]">Location:</strong> 104 Coastal Highway, Little Coast
              </p>
              <p>
                <strong className="font-medium text-[#F8F1E8]">Phone:</strong> +1 (555) 321-4700
              </p>
              <p>
                <strong className="font-medium text-[#F8F1E8]">Hours:</strong> Tue - Sun: 5:00 PM - 10:00 PM, Mon Closed
              </p>
            </div>
          </div>
        </div>

        {/* Note & Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-sans text-[#8FA3A2] font-light">
          <div className="space-y-1 text-center sm:text-left">
            <p>&copy; 2026 Little Coast. All rights reserved.</p>
            <p className="text-[#8FA3A2]/70 italic">
              Table reservations are collected live and prepared for Make automation webhook.
            </p>
          </div>
          <div className="text-right uppercase tracking-widest text-[#D8C4A0]/80">
            Designed for Little Coast
          </div>
        </div>
      </div>
    </footer>
  );
}
