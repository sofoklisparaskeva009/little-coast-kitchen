"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { X, Search, Utensils, Sparkles } from "lucide-react";
import { useMenuModal } from "@/context/MenuModalContext";
import { Category, MenuItem, SEED_CATEGORIES, SEED_MENU_ITEMS } from "@/lib/menu-data";

export default function FullMenuModal() {
  const { isMenuOpen, closeMenu } = useMenuModal();
  const [categories, setCategories] = useState<Category[]>(SEED_CATEGORIES);
  const [items, setItems] = useState<MenuItem[]>(SEED_MENU_ITEMS);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  // Fetch data on mount / when opened
  useEffect(() => {
    if (isMenuOpen) {
      setLoading(true);
      fetch("/api/menu")
        .then((res) => res.json())
        .then((data) => {
          if (data.categories && data.items) {
            setCategories(data.categories);
            setItems(data.items);
          }
        })
        .catch(() => {
          // Fallback to static seed data if fetch fails
          setCategories(SEED_CATEGORIES);
          setItems(SEED_MENU_ITEMS);
        })
        .finally(() => setLoading(false));
    }
  }, [isMenuOpen]);

  // Lock body scroll & listen to Escape key
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = "hidden";
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") closeMenu();
      };
      window.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = "unset";
        window.removeEventListener("keydown", handleKeyDown);
      };
    } else {
      document.body.style.overflow = "unset";
    }
  }, [isMenuOpen, closeMenu]);

  if (!isMenuOpen) return null;

  // Filter items
  const filteredItems = items.filter((item) => {
    const matchesCategory = activeCategory === "all" || item.categoryId === activeCategory;
    const matchesSearch =
      searchQuery.trim() === "" ||
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  // Group items by category
  const categoriesToDisplay = activeCategory === "all"
    ? categories
    : categories.filter((c) => c.id === activeCategory);

  return (
    <div
      className="fixed inset-0 z-[100] bg-[#05111D]/95 backdrop-blur-2xl text-[#F8F1E8] overflow-y-auto flex flex-col animate-fade-in"
      role="dialog"
      aria-modal="true"
      aria-label="Full Menu"
    >
      {/* Sticky Header Bar */}
      <div className="sticky top-0 z-30 bg-[#05111D]/90 backdrop-blur-md border-b border-[#D8C4A0]/20 px-6 sm:px-12 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Logo & Title */}
          <div className="flex items-center space-x-4">
            <Image
              src="/assets/logos/logo-light.png"
              alt="Little Coast Logo"
              width={150}
              height={36}
              className="h-8 w-auto object-contain hidden sm:block"
            />
            <div className="flex items-center space-x-2">
              <Utensils className="w-5 h-5 text-[#C97745]" />
              <h2 className="font-serif text-xl sm:text-2xl font-normal tracking-wide text-[#F8F1E8]">
                Full Menu
              </h2>
            </div>
          </div>

          {/* Search Box */}
          <div className="relative flex-1 max-w-md mx-2 sm:mx-6">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D8C4A0]/60" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search dishes or ingredients..."
              className="w-full bg-[#123047]/60 border border-[#D8C4A0]/25 rounded-full pl-10 pr-4 py-2 text-sm text-[#F8F1E8] placeholder-[#F8F1E8]/40 focus:outline-none focus:border-[#C97745] transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#D8C4A0] hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Close Button */}
          <button
            onClick={closeMenu}
            className="p-2.5 rounded-full bg-white/10 hover:bg-[#C97745] text-[#F8F1E8] transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-[#C97745]"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Category Tabs Scroll */}
        <div className="max-w-7xl mx-auto pt-4 pb-1 overflow-x-auto no-scrollbar flex items-center space-x-2 sm:space-x-3">
          <button
            onClick={() => setActiveCategory("all")}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
              activeCategory === "all"
                ? "bg-[#C97745] text-white shadow-md"
                : "bg-white/5 hover:bg-white/10 text-[#F8F1E8]/80 border border-white/10"
            }`}
          >
            All Items
          </button>

          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all shrink-0 ${
                activeCategory === cat.id
                  ? "bg-[#C97745] text-white shadow-md"
                  : "bg-white/5 hover:bg-white/10 text-[#F8F1E8]/80 border border-white/10"
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Main Menu Body */}
      <div className="flex-1 max-w-7xl mx-auto px-6 sm:px-12 py-10 w-full space-y-16">
        {loading ? (
          <div className="py-24 text-center space-y-4">
            <div className="w-10 h-10 border-4 border-[#C97745] border-t-transparent rounded-full animate-spin mx-auto" />
            <p className="font-sans text-sm text-[#D8C4A0]">Loading menu...</p>
          </div>
        ) : filteredItems.length === 0 ? (
          <div className="py-24 text-center space-y-3">
            <p className="font-serif text-2xl text-[#F8F1E8]">No dishes found</p>
            <p className="text-sm text-[#F8F1E8]/70">Try adjusting your search query or category filter.</p>
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearchQuery("");
              }}
              className="mt-4 inline-flex items-center px-5 py-2 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C97745] text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          categoriesToDisplay.map((cat) => {
            const catItems = filteredItems.filter((item) => item.categoryId === cat.id);
            if (catItems.length === 0) return null;

            return (
              <section key={cat.id} className="space-y-6 scroll-mt-28">
                {/* Category Header */}
                <div className="pb-3 border-b border-[#D8C4A0]/25 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F8F1E8] tracking-tight">
                      {cat.name}
                    </h3>
                    {cat.description && (
                      <p className="text-xs sm:text-sm text-[#D8C4A0]/80 font-light mt-1">
                        {cat.description}
                      </p>
                    )}
                  </div>
                  <span className="text-xs font-sans tracking-widest text-[#C97745] uppercase">
                    {catItems.length} {catItems.length === 1 ? "Item" : "Items"}
                  </span>
                </div>

                {/* Items Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                  {catItems.map((item) => (
                    <article
                      key={item.id}
                      className="group bg-[#123047]/40 hover:bg-[#123047]/70 border border-[#D8C4A0]/15 hover:border-[#D8C4A0]/40 rounded-2xl p-5 transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-xl"
                    >
                      {/* Image section if present: MUST ALWAYS BE 1:1 SQUARE FORMAT */}
                      {item.image ? (
                        <div className="relative w-full aspect-square rounded-xl overflow-hidden bg-[#05111D] mb-4 border border-white/10 shadow-sm">
                          <Image
                            src={item.image}
                            alt={item.alt || item.name}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                          />
                          {item.isFeatured && (
                            <span className="absolute top-3 left-3 bg-[#C97745] text-white text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full shadow-md flex items-center gap-1">
                              <Sparkles className="w-3 h-3" /> Chef&apos;s Choice
                            </span>
                          )}
                        </div>
                      ) : null}

                      {/* Content Info */}
                      <div className="flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          {/* Title & Price */}
                          <div className="flex items-baseline justify-between gap-3 mb-1">
                            <h4 className="font-serif text-xl font-normal text-[#F8F1E8] group-hover:text-[#D8C4A0] transition-colors">
                              {item.name}
                            </h4>
                            <span className="font-sans text-base font-semibold text-[#C97745] shrink-0">
                              {item.price}
                            </span>
                          </div>

                          {/* Description */}
                          <p className="font-sans text-xs sm:text-sm text-[#F8F1E8]/75 font-light leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        {/* Badges */}
                        <div className="flex flex-wrap items-center gap-2 pt-2">
                          {item.isVegetarian && (
                            <span className="text-[10px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full bg-[#626B4F]/40 border border-[#626B4F]/60 text-[#D8C4A0]">
                              Vegetarian
                            </span>
                          )}
                          {item.isGlutenFree && (
                            <span className="text-[10px] font-medium tracking-wide uppercase px-2 py-0.5 rounded-full bg-[#8FA3A2]/30 border border-[#8FA3A2]/50 text-[#F8F1E8]">
                              Gluten Free
                            </span>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            );
          })
        )}
      </div>

      {/* Footer Info inside Modal */}
      <div className="border-t border-[#D8C4A0]/20 py-8 px-6 text-center text-xs font-sans text-[#F8F1E8]/60 space-y-2">
        <p>Little Coast Mediterranean Kitchen — Harbor Highway 104</p>
        <p>Please inform your server of any dietary requirements or food allergies.</p>
      </div>
    </div>
  );
}
