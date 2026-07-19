"use client";

import { ArrowRight } from "lucide-react";

export default function Newsletter() {
  return (
    <section className="bg-[#f7f5f1] py-14 lg:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="rounded-[28px] lg:rounded-[48px] bg-white px-6 py-12 sm:px-10 sm:py-16 lg:px-20 lg:py-24">
          <span className="text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#C6A15B]">
            Newsletter
          </span>

          <h2 className="mt-5 text-5xl sm:text-6xl lg:text-[72px] leading-[0.95] font-light text-[#111]">
            Stay In
            <br />
            Touch
          </h2>

          <p className="mt-6 max-w-xl text-sm sm:text-base leading-7 lg:leading-8 text-zinc-500">
            Subscribe to receive updates about new collections, exclusive
            releases and luxury experiences.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center max-w-xl rounded-3xl sm:rounded-full border border-zinc-200 p-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full flex-1 bg-transparent px-5 py-4 text-[#111] outline-none placeholder:text-zinc-400"
            />

            <button className="flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-[#111] px-8 py-4 text-white transition duration-300 hover:bg-[#C6A15B]">
              Subscribe
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
