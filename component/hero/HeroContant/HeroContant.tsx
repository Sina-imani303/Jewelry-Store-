"use client";

import { ArrowUpRight } from "lucide-react";

export default function HeroContent() {
  return (
    <div
      className="flex h-full flex-col justify-center px-6 sm:px-8 lg:pl-8 py-20 sm:items-center sm:justify-center sm:text-center"
      data-aos="fade-right"
    >
      <span className="text-[10px] sm:text-xs lg:text-sm tracking-[4px] lg:tracking-[8px] uppercase text-[#C6A15B]">
        Luxury Collection
      </span>

      <h1 className="mt-6 text-5xl sm:text-7xl md:text-8xl lg:text-[120px] leading-[0.9] lg:leading-[0.82] tracking-[-2px] lg:tracking-[-6px] font-light text-[#111]">
        Timeless
        <br />
        Jewelry
      </h1>

      <p className="mt-6 sm:mt-8 lg:mt-10 max-w-xs sm:max-w-md text-sm sm:text-base lg:text-lg leading-7 lg:leading-8 text-zinc-500">
        Crafted from 18K solid gold and natural diamonds. Designed to become
        part of your story for a lifetime.
      </p>

      <div className="mt-8 sm:mt-10 lg:mt-14 flex flex-col sm:flex-row gap-4 sm:gap-5">
        <button className="group flex items-center justify-center gap-3 rounded-full bg-[#111] px-6 py-4 lg:px-8 lg:py-5 text-sm lg:text-base text-white transition hover:bg-[#C6A15B]">
          Explore Collection
          <ArrowUpRight
            size={18}
            className="duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
          />
        </button>

        <button className="rounded-full border border-zinc-300 px-6 py-4 lg:px-8 lg:py-5 text-sm lg:text-base text-black transition hover:border-[#C6A15B]">
          Watch Video
        </button>
      </div>

      <div className="mt-12 sm:mt-16 lg:mt-24 flex items-center gap-4 lg:gap-6">
        <div className="h-10 lg:h-14 w-px bg-zinc-300" />

        <span className="text-[10px] sm:text-xs uppercase tracking-[3px] lg:tracking-[6px] text-zinc-400">
          Scroll To Discover
        </span>
      </div>
    </div>
  );
}
