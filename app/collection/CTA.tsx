"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CTA() {
  return (
    <section className="relative overflow-hidden bg-linear-to-br from-[#F1E7DB] via-[#E7D7CA] to-[#DCC7BC] py-16 sm:py-20 lg:py-32">
      <div className="absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#C89A79]/15 blur-[120px] sm:-right-28 sm:h-80 sm:w-80 lg:-right-40 lg:h-150 lg:w-150 lg:blur-[200px]" />

      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative z-10 mx-auto max-w-5xl px-5 text-center sm:px-6 lg:px-8"
      >
        <p className="mb-4 text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#d4af37]">
          Begin Your Journey
        </p>

        <h2 className="mx-auto max-w-4xl text-4xl sm:text-5xl lg:text-7xl font-light leading-[1.1]">
          Timeless pieces designed to be cherished for generations.
        </h2>

        <button className="group mt-8 sm:mt-10 lg:mt-14 inline-flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white px-6 py-3 sm:px-8 sm:py-4 lg:px-9 lg:py-5 text-black transition duration-300 hover:scale-105">
          View All Collections
          <ArrowUpRight
            size={18}
            className="transition-transform duration-300 group-hover:rotate-45"
          />
        </button>
      </motion.div>
    </section>
  );
}
