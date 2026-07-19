"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#F5F2EB]">
      <Image
        src="/rings/img1.png"
        alt="Luxury Ring"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-linear-to-r from-[#111]/80 via-[#111]/35 to-transparent" />

      <div className="absolute -left-24 top-1/2 h-72 w-72 -translate-y-1/2 rounded-full bg-[#D8B98A]/20 blur-[120px] lg:-left-32 lg:h-125 lg:w-125 lg:blur-[140px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 sm:px-8 pb-32 sm:pb-36">
        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-2xl"
        >
          <p className="mb-4 text-[10px] sm:text-sm uppercase tracking-[0.4em] sm:tracking-[0.5em] text-[#DCC7A2]">
            Fine Jewelry Collection
          </p>

          <h1 className="text-4xl sm:text-6xl lg:text-8xl font-light leading-[1.05] text-white">
            Rings
            <br />
            Crafted For
            <br />
            Forever.
          </h1>

          <p className="mt-6 max-w-xl text-base sm:text-lg leading-7 sm:leading-8 text-white/75">
            Every ring is meticulously handcrafted to celebrate timeless moments
            with exceptional diamonds and refined elegance.
          </p>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-black/20 backdrop-blur-xl">
        <div className="mx-auto grid max-w-7xl grid-cols-3 gap-4 px-5 py-5 text-center text-white sm:px-8 sm:py-6">
          <div>
            <p className="text-2xl sm:text-3xl font-light">120+</p>
            <span className="text-[11px] sm:text-sm text-white/60">
              Exclusive Designs
            </span>
          </div>

          <div>
            <p className="text-2xl sm:text-3xl font-light">18K</p>
            <span className="text-[11px] sm:text-sm text-white/60">
              Premium Gold
            </span>
          </div>

          <div>
            <p className="text-2xl sm:text-3xl font-light">VVS1</p>
            <span className="text-[11px] sm:text-sm text-white/60">
              Diamond Quality
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
