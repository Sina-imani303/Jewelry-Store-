"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

const products = [
  {
    title: "Diamond Ring",
    subtitle: "18K Gold",
    price: "$2,450",
    image: "/images/images(5).jpg",
  },
  {
    title: "Luxury Necklace",
    subtitle: "Natural Diamond",
    price: "$3,180",
    image: "/images/images(6).jpg",
  },
  {
    title: "Gold Bracelet",
    subtitle: "Handcrafted",
    price: "$1,980",
    image: "/images/images(7).jpg",
  },
];

export default function Products() {
  return (
    <section className="bg-[#f7f5f1] py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="text-center lg:text-left">
          <span
            className="text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#C6A15B]"
            data-aos="fade-up"
          >
            Featured Pieces
          </span>

          <h2
            className="mt-5 text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[0.9] font-light text-[#111]"
            data-aos="fade-up"
          >
            Our
            <br />
            Selection
          </h2>
        </div>

        <div className="mt-16 sm:mt-20 lg:mt-24 space-y-20 lg:space-y-40">
          {products.map((item) => (
            <article
              key={item.title}
              className="grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-20"
            >
              <div
                className="overflow-hidden rounded-[28px] lg:rounded-[42px] bg-white shadow-sm"
                data-aos="fade-right"
              >
                <div className="relative h-105 sm:h-140 lg:h-175">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    className="object-cover transition duration-700 hover:scale-105"
                  />
                </div>
              </div>

              <div className="text-center lg:text-left" data-aos="fade-left">
                <span className="text-xs sm:text-sm uppercase tracking-[4px] lg:tracking-[6px] text-zinc-400">
                  {item.subtitle}
                </span>

                <h3 className="mt-5 text-4xl sm:text-5xl lg:text-6xl leading-none font-light text-[#111]">
                  {item.title}
                </h3>

                <p className="mt-6 text-2xl sm:text-3xl lg:text-4xl text-[#C6A15B]">
                  {item.price}
                </p>

                <p className="mt-8 max-w-md mx-auto lg:mx-0 text-sm sm:text-base leading-7 lg:leading-8 text-zinc-500">
                  Every detail is handcrafted using premium materials, combining
                  timeless elegance with modern luxury.
                </p>

                <button className="mt-10 mx-auto lg:mx-0 flex items-center justify-center gap-3 rounded-full border border-zinc-300 px-8 py-4 text-black transition-all duration-300 hover:bg-black hover:border-black hover:text-white">
                  View Product
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
