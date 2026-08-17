"use client";

import React from "react";
import Image from "next/image";

interface Dish {
  id: string;
  name: string;
  description: string;
  price: string;
  image: string;
  alt: string;
}

const featuredDishes: Dish[] = [
  {
    id: "chicken-souvlaki",
    name: "Chicken Souvlaki",
    description: "char-grilled skewers, lemon, oregano, house tzatziki, wild oregano pita",
    price: "$26",
    image: "/assets/showcased-dishes/chicken-souvlaki.png",
    alt: "Char-grilled chicken souvlaki skewers with lemon and house tzatziki",
  },
  {
    id: "grilled-salmon",
    name: "Grilled Salmon",
    description: "wild king salmon, charred broccolini, caper berries, preserved lemon olive oil",
    price: "$34",
    image: "/assets/showcased-dishes/grilled-salmon.png",
    alt: "Grilled king salmon with charred broccolini and caper berries",
  },
  {
    id: "lamb-chops",
    name: "Lamb Chops",
    description: "wood-fired rib chops, smoked eggplant puree, sea salt, fresh mint",
    price: "$38",
    image: "/assets/showcased-dishes/lamb-chops.png",
    alt: "Wood-fired lamb rib chops served with smoked eggplant puree",
  },
  {
    id: "grilled-octopus",
    name: "Grilled Octopus",
    description: "charred tentacle, Santorini yellow fava, pickled red onions, oregano oil",
    price: "$29",
    image: "/assets/showcased-dishes/grilled-octopus.png",
    alt: "Charred octopus tentacle over Santorini yellow fava and pickled onions",
  },
  {
    id: "greek-salad",
    name: "Greek Salad",
    description: "vine-ripened tomatoes, crisp cucumber, Kalamata olives, barrel-aged feta block",
    price: "$19",
    image: "/assets/showcased-dishes/greek-salad.png",
    alt: "Fresh Greek salad with vine tomatoes, cucumber, olives and barrel-aged feta",
  },
  {
    id: "galaktoboureko",
    name: "Galaktoboureko",
    description: "crisp golden phyllo, warm semolina custard, orange blossom honey syrup",
    price: "$14",
    image: "/assets/showcased-dishes/galaktoboureko.png",
    alt: "Galaktoboureko dessert with phyllo pastry and warm semolina custard",
  },
];

export default function FeaturedDishes() {
  return (
    <section
      id="menu"
      className="bg-[#FFF8EF] text-[#05111D] py-20 px-6 sm:px-12 lg:px-16 border-t border-[#D8C4A0]/20 scroll-mt-20 lg:scroll-mt-28"
    >
      <div className="max-w-7xl mx-auto" id="featured-dishes">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[#626B4F] text-xs sm:text-sm font-sans tracking-[0.25em] uppercase font-semibold block mb-3">
            From the kitchen
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-normal text-[#05111D] tracking-tight mb-4">
            Featured Dishes
          </h2>
          <p className="font-sans text-base sm:text-lg text-[#123047]/75 font-light leading-relaxed">
            Seasonal coastal dishes crafted with open flame and authentic Mediterranean ingredients.
          </p>
        </div>

        {/* Dishes Grid: 3 cols desktop, 2 cols tablet, 1 col mobile, gap-6 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-14">
          {featuredDishes.map((dish) => (
            <article
              key={dish.id}
              className="group flex flex-col cursor-pointer transition-transform duration-300 ease-out hover:-translate-y-1.5"
            >
              {/* Image Container: 1:1 aspect ratio, rounded-2xl, overflow-hidden */}
              <div className="relative w-full aspect-square rounded-2xl overflow-hidden bg-[#F8F1E8] mb-4 shadow-sm group-hover:shadow-md transition-shadow duration-300">
                <Image
                  src={dish.image}
                  alt={dish.alt}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>

              {/* Card Body */}
              <div className="flex flex-col flex-1 justify-between space-y-2 px-0.5">
                <div className="flex items-baseline justify-between gap-3">
                  {/* Title: shifts to Coastal Blue (#123047) on hover */}
                  <h3 className="font-serif text-xl sm:text-2xl font-normal text-[#05111D] group-hover:text-[#C97745] transition-colors duration-300">
                    {dish.name}
                  </h3>
                  {/* Price in Terracotta Sunset (#C97745) */}
                  <span className="font-sans text-base sm:text-lg font-medium text-[#C97745] shrink-0">
                    {dish.price}
                  </span>
                </div>

                {/* Description: sans */}
                <p className="font-sans text-xs sm:text-sm text-[#123047]/75 font-light leading-relaxed">
                  {dish.description}
                </p>
              </div>
            </article>
          ))}
        </div>

        {/* End of section: Centered Ghost Button */}
        <div className="text-center pt-2">
          <a
            href="#story"
            className="inline-flex items-center justify-center px-8 py-3.5 rounded-full text-sm font-medium border border-[#123047]/30 text-[#123047] hover:bg-[#123047] hover:text-[#FFF8EF] active:bg-[#05111D] transition-all duration-300 shadow-sm hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-[#123047] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8EF]"
          >
            Discover our story
          </a>
        </div>
      </div>
    </section>
  );
}
