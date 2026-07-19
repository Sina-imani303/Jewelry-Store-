"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Ring } from "./data";

type Props = {
  ring: Ring;
};

export default function RingCard({ ring }: Props) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="group overflow-hidden rounded-[24px] sm:rounded-[28px] lg:rounded-[34px] border border-[#e6ddcf] bg-[#faf7f2]"
    >
      <div className="relative h-72 sm:h-80 lg:h-105 overflow-hidden bg-linear-to-b from-[#f6f2ea] to-[#ebe3d6]">
        <Image
          src={ring.image}
          alt={ring.name}
          fill
          sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />

        <div className="absolute left-4 top-4 rounded-full border border-[#d9c7ad] bg-white/90 px-3 py-1.5 text-[10px] sm:left-6 sm:top-6 sm:px-5 sm:py-2 sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.3em] text-black backdrop-blur">
          {ring.category}
        </div>
      </div>

      <div className="space-y-4 p-5 sm:p-6 lg:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 className="font-serif text-xl sm:text-2xl text-[#141414]">
              {ring.name}
            </h3>

            <p className="mt-2 text-[11px] sm:text-sm uppercase tracking-[0.2em] sm:tracking-[0.25em] text-[#8f8476]">
              Fine Jewelry
            </p>
          </div>

          <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full border border-[#d8cab4] transition-all duration-500 group-hover:rotate-45 group-hover:bg-[#141414] group-hover:text-white">
            <ArrowUpRight size={18} />
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-[#ebe1d2] pt-3">
          <span className="text-base sm:text-lg font-medium text-[#141414]">
            ${ring.price.toLocaleString()}
          </span>

          <span className="text-[10px] sm:text-xs uppercase tracking-[0.25em] sm:tracking-[0.35em] text-[#a59681]">
            Available
          </span>
        </div>
      </div>
    </motion.article>
  );
}
