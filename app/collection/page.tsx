import Hero from "./Hero";
import CTA from "./CTA";
import { products } from "./data";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import Navbar from "@/component/layout/Navbar/Navbar";
import Footer from "@/component/layout/Footer/Footer";

export default function CollectionPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#F5F2EB] text-black">
        <Hero />

        <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-28">
          <div className="mb-12 flex flex-col items-center gap-8 text-center lg:mb-16 lg:flex-row lg:items-end lg:justify-between lg:text-left">
            <div>
              <p
                className="mb-3 text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#b88b3a]"
                data-aos="fade-right"
              >
                Collection
              </p>

              <h2
                className="text-4xl sm:text-5xl lg:text-6xl font-light leading-[0.95]"
                data-aos="fade-right"
              >
                Crafted
                <br />
                for Eternity
              </h2>
            </div>

            <p
              className="max-w-md text-sm sm:text-base leading-7 text-neutral-500"
              data-aos="fade-left"
            >
              Each piece is handcrafted with exceptional attention to detail,
              combining timeless elegance with modern craftsmanship.
            </p>
          </div>

          <div className="mb-10 flex flex-wrap items-center justify-center gap-3 lg:mb-16 lg:justify-start">
            {["All", "Rings", "Necklaces", "Bracelets", "Earrings"].map(
              (item) => (
                <button
                  key={item}
                  className="rounded-full border border-[#d9cfbf] bg-white px-5 py-2.5 text-xs sm:px-6 sm:py-3 sm:text-sm transition-all duration-300 hover:border-[#b88b3a] hover:text-[#b88b3a]"
                >
                  {item}
                </button>
              ),
            )}
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((item) => (
              <article
                key={item.id}
                className="group overflow-hidden rounded-[26px] lg:rounded-[34px] border border-[#e9dfcf] bg-[#FAF8F3] transition-all duration-500 hover:-translate-y-2 hover:border-[#b88b3a]/40"
                data-aos="flip-right"
                data-aos-duration="2000"
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-5 sm:p-6 lg:p-8">
                  <p className="mb-2 text-[11px] uppercase tracking-[4px] text-[#b88b3a]">
                    {item.category}
                  </p>

                  <div className="mb-5 flex items-center justify-between">
                    <h3 className="text-xl lg:text-2xl font-light">
                      {item.name}
                    </h3>

                    <ArrowUpRight className="transition duration-300 group-hover:rotate-45" />
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-neutral-500">
                      {item.price}
                    </span>

                    <button className="rounded-full border border-[#d9cfbf] px-4 py-2 text-sm transition hover:border-[#b88b3a] hover:text-[#b88b3a]">
                      View
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pb-16 sm:pb-20 lg:pb-32">
          <div className="rounded-[28px] lg:rounded-[40px] border border-[#d8cfbf] bg-linear-to-br from-[#eee6d8] via-[#e7dece] to-[#ddd2c0] px-6 py-12 sm:px-10 sm:py-16 lg:p-20">
            <p className="mb-4 text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#b88b3a]">
              Exclusive
            </p>

            <h2 className="mb-6 max-w-3xl text-4xl sm:text-5xl lg:text-6xl font-light leading-none">
              Jewelry that becomes part of your legacy.
            </h2>

            <button className="rounded-full bg-white px-6 py-3 sm:px-8 sm:py-4 transition duration-300 hover:scale-105">
              Discover More
            </button>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-32">
          <div className="grid items-center gap-12 lg:gap-20 lg:grid-cols-2">
            <div
              className="group relative overflow-hidden rounded-[28px] lg:rounded-[40px]"
              data-aos="zoom-in"
            >
              <Image
                src="/collection/img8.png"
                alt="Featured Ring"
                width={900}
                height={1200}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/30 via-black/10 to-transparent" />
            </div>

            <div className="text-center lg:text-left" data-aos="fade-down-left">
              <p className="mb-4 text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#b88b3a]">
                Featured Piece
              </p>

              <h2 className="mb-6 text-4xl sm:text-5xl lg:text-6xl font-light leading-[0.95]">
                Where Craft
                <br />
                Meets Legacy.
              </h2>

              <p className="mx-auto lg:mx-0 mb-8 max-w-xl text-sm sm:text-base leading-7 lg:leading-8 text-neutral-500">
                Every curve, every diamond setting, and every polished surface
                reflects generations of craftsmanship.
              </p>

              <button className="rounded-full border border-[#d8cfbf] px-6 py-3 sm:px-8 sm:py-4 transition duration-300 hover:border-[#b88b3a] hover:text-[#b88b3a]">
                Discover Piece
              </button>
            </div>
          </div>
        </section>
        <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-32">
          <div
            className="mb-12 text-center lg:mb-16"
            data-aos="fade-up"
            data-aos-duration="2000"
          >
            <p className="mb-4 text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#b88b3a]">
              Editorial
            </p>

            <h2 className="text-4xl sm:text-5xl lg:text-7xl font-light leading-[0.95]">
              A Story Told
              <br />
              Through Details
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-3 lg:gap-8">
            <div className="group relative overflow-hidden rounded-[28px] lg:col-span-2 lg:rounded-[36px]">
              <Image
                src="/collection/img10.jpg"
                alt="Editorial"
                width={1200}
                height={900}
                className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                data-aos="zoom-in-right"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/50 via-black/10 to-transparent" />

              <div
                className="absolute bottom-6 left-6 lg:bottom-10 lg:left-10"
                data-aos="zoom-in-right"
              >
                <p className="mb-3 text-[10px] sm:text-xs uppercase tracking-[4px] lg:tracking-[6px] text-[#b88b3a]">
                  Signature
                </p>

                <h3 className="text-2xl sm:text-3xl lg:text-4xl font-light text-white">
                  Eternal Gold
                </h3>
              </div>
            </div>

            <div className="space-y-6 lg:space-y-8">
              <div className="overflow-hidden rounded-[28px] lg:rounded-[36px] group">
                <Image
                  src="/collection/img11.jpg"
                  alt="Luxury"
                  width={700}
                  height={700}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                  data-aos="zoom-in-left"
                />
              </div>

              <div
                className="rounded-[28px] lg:rounded-[36px] border border-[#d8cfbf] bg-white p-6 sm:p-8 lg:p-10"
                data-aos="zoom-in-left"
              >
                <p className="mb-4 text-[10px] sm:text-xs uppercase tracking-[4px] lg:tracking-[6px] text-[#b88b3a]">
                  Philosophy
                </p>

                <h3 className="mb-5 text-2xl lg:text-3xl font-light">
                  Luxury lives in simplicity.
                </h3>

                <p className="text-sm sm:text-base leading-7 lg:leading-8 text-neutral-500">
                  Every collection is created with patience, precision and
                  timeless elegance.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y border-[#d8cfbf] py-16 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-5 sm:px-6 lg:px-8 text-center lg:grid-cols-4">
            <div>
              <h2 className="text-4xl lg:text-5xl font-light">18K</h2>
              <p className="mt-2 text-sm text-neutral-500">Premium Gold</p>
            </div>

            <div>
              <h2 className="text-4xl lg:text-5xl font-light">250+</h2>
              <p className="mt-2 text-sm text-neutral-500">
                Handcrafted Pieces
              </p>
            </div>

            <div>
              <h2 className="text-4xl lg:text-5xl font-light">35</h2>
              <p className="mt-2 text-sm text-neutral-500">Years Experience</p>
            </div>

            <div>
              <h2 className="text-4xl lg:text-5xl font-light">100%</h2>
              <p className="mt-2 text-sm text-neutral-500">Natural Stones</p>
            </div>
          </div>
        </section>

        <CTA />
      </main>

      <Footer />
    </>
  );
}
