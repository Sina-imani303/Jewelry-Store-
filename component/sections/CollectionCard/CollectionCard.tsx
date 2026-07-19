"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

type Props = {
  title: string;
  image: string;
  large?: boolean;
};

export default function CollectionCard({ title, image, large }: Props) {
  return (
    <article
      className={`group relative overflow-hidden rounded-[36px] ${
        large ? "md:col-span-2 h-195" : "h-80"
      }`}
    >
      <Image
        src={image}
        alt={title}
        fill
        className="object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-linear-to-t from-black via-black/20 to-transparent" />

      <div className="absolute inset-0 opacity-0 transition duration-500 group-hover:opacity-100">
        <div className="absolute inset-0 bg-[#D4AF37]/10" />
      </div>

      <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between">
        <div>
          <p className="text-sm uppercase tracking-[5px] text-[#D4AF37]">
            Collection
          </p>

          <h3 className="mt-3 text-4xl font-bold">{title}</h3>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/20 backdrop-blur-xl transition duration-300 group-hover:translate-x-2 group-hover:border-[#D4AF37]">
          <ArrowRight />
        </div>
      </div>
    </article>
  );
}
