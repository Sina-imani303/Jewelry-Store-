"use client";

import Image from "next/image";
import Button from "@/component/ui/Button/Button";
import { Star } from "lucide-react";

type Props = {
  name: string;
  image: string;
  price: string;
};

export default function ProductCard({ name, image, price }: Props) {
  return (
    <article className="group overflow-hidden rounded-[36px] border border-white/10 bg-[#111] transition duration-500 hover:-translate-y-3 hover:border-[#D4AF37]/40">
      <div className="relative h-105 overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition duration-700 group-hover:scale-110"
        />
      </div>

      <div className="p-8">
        <div className="flex gap-1 text-[#D4AF37]">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} size={18} fill="currentColor" />
          ))}
        </div>

        <h3 className="mt-5 text-3xl font-bold">{name}</h3>

        <p className="mt-4 text-2xl text-[#D4AF37]">{price}</p>

        <Button className="mt-8 w-full">Add To Cart</Button>
      </div>
    </article>
  );
}
