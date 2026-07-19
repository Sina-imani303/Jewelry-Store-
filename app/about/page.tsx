"use client";

import Footer from "@/component/layout/Footer/Footer";
import Navbar from "@/component/layout/Navbar/Navbar";
import { motion } from "framer-motion";
import Image from "next/image";

export default function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="bg-[#F7F3EC] text-[#141414] py-10 sm:py-12 lg:py-14">
        <section className="mx-auto flex min-h-[65vh] max-w-7xl flex-col justify-center px-5 sm:px-6 lg:px-8 py-14 sm:py-20 lg:min-h-[70vh]">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mb-5 text-[11px] sm:text-xs lg:text-sm uppercase tracking-[0.35em] sm:tracking-[0.45em] text-[#9D8C74]"
          >
            About Us
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-5xl text-4xl sm:text-5xl lg:text-7xl font-light leading-[1.05]"
          >
            Every piece begins
            <br />
            with a story worth
            <br />
            remembering.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="mt-8 max-w-2xl text-base sm:text-lg leading-7 sm:leading-9 text-[#666055]"
          >
            We create timeless jewelry inspired by elegance, craftsmanship, and
            the moments that deserve to last forever.
          </motion.p>
        </section>

        <section className="mx-auto max-w-7xl border-t border-[#DDD2C3] px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-32">
          <div className="grid gap-10 lg:gap-16 lg:grid-cols-[0.8fr_1.4fr]">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <span className="text-[11px] sm:text-xs lg:text-sm uppercase tracking-[0.35em] sm:tracking-[0.4em] text-[#9D8C74]">
                Our Story
              </span>

              <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-light leading-tight">
                Designed
                <br />
                for
                <br />
                Generations.
              </h2>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6 sm:space-y-8 text-base sm:text-lg leading-7 sm:leading-9 text-[#666055]"
            >
              <p>
                Every collection begins with a simple belief: jewelry should
                become part of a person`s story. It should celebrate milestones,
                preserve memories, and remain beautiful long after trends have
                faded.
              </p>

              <p>
                Our artisans combine traditional craftsmanship with contemporary
                refinement, selecting premium materials and shaping each piece
                with exceptional attention to detail.
              </p>

              <p>
                The result is timeless jewelry designed not only to be worn, but
                to be passed from one generation to the next.
              </p>
            </motion.div>
          </div>

          <motion.section
            initial={{ opacity: 0, y: 80 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mx-auto max-w-7xl pt-14 sm:pt-16 lg:pt-20"
          >
            <div className="relative h-75 sm:h-112.5 md:h-137.5 lg:h-175 overflow-hidden rounded-[24px] sm:rounded-[32px] lg:rounded-[40px]">
              <Image
                src="/images/images(8).png"
                alt="Luxury Jewelry"
                fill
                className="object-cover transition duration-1000 hover:scale-105"
              />

              <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent" />
            </div>
          </motion.section>
        </section>
        <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 py-16 sm:py-20 lg:py-32">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="mb-12 sm:mb-16 lg:mb-20 text-center"
          >
            <span className="text-[11px] sm:text-xs lg:text-sm uppercase tracking-[0.35em] sm:tracking-[0.4em] text-[#9D8C74]">
              Craftsmanship
            </span>

            <h2 className="mt-5 text-3xl sm:text-4xl lg:text-5xl font-light leading-tight">
              Created with precision,
              <br />
              finished with passion.
            </h2>
          </motion.div>

          <div className="grid gap-6 sm:gap-8 md:grid-cols-2 xl:grid-cols-3">
            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] border border-[#DDD2C3] bg-[#FAF7F2] p-6 sm:p-8 lg:p-10"
            >
              <p className="mb-6 text-4xl sm:text-5xl">✦</p>

              <h3 className="mb-4 text-xl sm:text-2xl font-light">
                Handcrafted
              </h3>

              <p className="text-sm sm:text-base leading-7 sm:leading-8 text-[#666055]">
                Every piece is carefully handcrafted by skilled artisans,
                ensuring remarkable attention to every detail.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] border border-[#DDD2C3] bg-[#FAF7F2] p-6 sm:p-8 lg:p-10"
            >
              <p className="mb-6 text-4xl sm:text-5xl">✦</p>

              <h3 className="mb-4 text-xl sm:text-2xl font-light">
                Premium Materials
              </h3>

              <p className="text-sm sm:text-base leading-7 sm:leading-8 text-[#666055]">
                We use ethically sourced diamonds and precious metals selected
                for their beauty and lasting quality.
              </p>
            </motion.div>

            <motion.div
              whileHover={{ y: -8 }}
              className="rounded-[24px] sm:rounded-[28px] lg:rounded-[32px] border border-[#DDD2C3] bg-[#FAF7F2] p-6 sm:p-8 lg:p-10 md:col-span-2 xl:col-span-1"
            >
              <p className="mb-6 text-4xl sm:text-5xl">✦</p>

              <h3 className="mb-4 text-xl sm:text-2xl font-light">
                Timeless Design
              </h3>

              <p className="text-sm sm:text-base leading-7 sm:leading-8 text-[#666055]">
                Designed beyond trends, our collections remain elegant today and
                for generations to come.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
