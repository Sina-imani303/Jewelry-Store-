"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#f7f5f1] pb-10 lg:pb-12">
      <div className="mx-auto max-w-7xl border-t border-zinc-200 px-5 sm:px-6 lg:px-8 pt-8 lg:pt-10">
        <div className="flex flex-col items-center gap-8 text-center md:flex-row md:justify-between md:text-left">
          <h2
            className="text-xl sm:text-2xl tracking-[6px] sm:tracking-[8px] font-light text-[#111]"
            data-aos="fade-right"
          >
            LUXORA
          </h2>

          <div
            className="flex flex-wrap items-center justify-center gap-6 sm:gap-8 lg:gap-10"
            data-aos="fade-up"
            data-aos-duration="2000"
          >
            <Link
              href="#"
              className="text-sm sm:text-base text-zinc-600 transition-colors duration-300 hover:text-[#C6A15B]"
            >
              Instagram
            </Link>

            <Link
              href="#"
              className="text-sm sm:text-base text-zinc-600 transition-colors duration-300 hover:text-[#C6A15B]"
            >
              Pinterest
            </Link>

            <Link
              href="#"
              className="text-sm sm:text-base text-zinc-600 transition-colors duration-300 hover:text-[#C6A15B]"
            >
              Facebook
            </Link>
          </div>

          <span className="text-sm text-zinc-500" data-aos="fade-left">
            © 2025 LUXORA
          </span>
        </div>
      </div>
    </footer>
  );
}
