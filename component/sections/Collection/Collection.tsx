"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const collections = [
  {
    title: "Rings",
    image: "/images/images(1).jpg",
  },
  {
    title: "Necklaces",
    image: "/images/images(2).jpg",
  },
  {
    title: "Bracelets",
    image: "/images/images(3).jpg",
  },
  {
    title: "Pendants",
    image: "/images/images(4).jpg",
  },
];

export default function Collections() {
  return (
    <section className="bg-[#f7f5f1] py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <span
            className="text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#C6A15B]"
            data-aos="fade-up"
          >
            Collections
          </span>

          <h2
            className="mt-5 text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[0.9] font-light text-[#111]"
            data-aos="fade-up"
          >
            Find Your
            <br />
            Signature
          </h2>

          <p
            className="mx-auto mt-6 max-w-2xl text-sm sm:text-base leading-7 lg:leading-8 text-zinc-500"
            data-aos="fade-up"
          >
            Designed for modern elegance. Explore our carefully curated
            selection of handcrafted jewelry, where timeless craftsmanship meets
            contemporary luxury.
          </p>
        </div>

        <div className="mt-16 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {collections.map((item) => (
            <article
              key={item.title}
              data-aos="zoom-in"
              className="group overflow-hidden rounded-[28px] lg:rounded-[40px] bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="relative h-85 sm:h-105 lg:h-140 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              <div className="flex items-center justify-between p-6 lg:p-8">
                <div>
                  <span className="text-[10px] sm:text-xs uppercase tracking-[4px] lg:tracking-[6px] text-zinc-400">
                    Collection
                  </span>

                  <h3 className="mt-2 text-2xl sm:text-3xl lg:text-4xl font-light text-[#111]">
                    {item.title}
                  </h3>
                </div>

                <button className="group/button flex h-12 w-12 lg:h-14 lg:w-14 items-center justify-center rounded-full border border-zinc-200 transition-all duration-300 hover:border-[#C6A15B] hover:bg-[#111]">
                  <ArrowUpRight
                    size={18}
                    className="text-black transition-colors duration-300 group-hover/button:text-white"
                  />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
