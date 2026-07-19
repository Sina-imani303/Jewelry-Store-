"use client";

import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

export default function ShowCase() {
  return (
    <section id="showcase" className="bg-[#f7f5f1] py-20 md:py-28 lg:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <span
              className="text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#C6A15B]"
              data-aos="fade-right"
            >
              Signature Piece
            </span>

            <h2
              className="mt-4 sm:mt-6 lg:mt-8 text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[0.9] font-light text-[#111]"
              data-aos="fade-right"
            >
              Crafted
              <br />
              To Last
            </h2>
          </div>

          <button
            className="flex h-12 w-12 sm:h-14 sm:w-14 lg:h-16 lg:w-16 items-center justify-center rounded-full border border-zinc-300 text-black transition duration-300 hover:border-black"
            data-aos="fade-left"
          >
            <ArrowUpRight size={20} />
          </button>
        </div>

        <div className="mt-16 lg:mt-24 grid grid-cols-1 lg:grid-cols-2 items-center gap-12 lg:gap-24">
          <div className="order-1 lg:order-2">
            <div className="relative aspect-square overflow-hidden rounded-[24px] lg:rounded-[40px] bg-white p-4 lg:p-6">
              <div
                className="relative h-full w-full overflow-hidden rounded-[20px] lg:rounded-[32px]"
                data-aos="flip-right"
              >
                <Image
                  src="/images/images.jpg"
                  alt="18K Gold Ring"
                  fill
                  priority
                  className="object-cover transition duration-700 hover:scale-105"
                />
              </div>
            </div>
          </div>

          <div
            className="order-2 lg:order-1 flex items-center justify-center h-full"
            data-aos="fade-right"
          >
            <div className="max-w-lg text-center lg:text-left">
              <span className="text-xs sm:text-sm uppercase tracking-[4px] lg:tracking-[6px] text-zinc-400">
                Material
              </span>

              <h3 className="mt-4 lg:mt-5 text-3xl sm:text-4xl lg:text-5xl font-light text-[#111]">
                18K Solid Gold
              </h3>

              <p className="mt-6 lg:mt-8 text-sm sm:text-base leading-7 lg:leading-8 text-zinc-500">
                Carefully handcrafted using premium solid gold and finished with
                exceptional precision. Every detail is created to deliver
                timeless elegance, refined craftsmanship, and lasting luxury.
              </p>

              <button className="group mt-10 inline-flex items-center gap-3 rounded-full bg-[#111] px-7 py-4 text-white transition duration-300 hover:bg-[#C6A15B]">
                Discover More
                <ArrowUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
