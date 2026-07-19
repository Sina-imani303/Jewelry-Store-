"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { NeatGradient } from "@firecms/neat";

export default function Hero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const gradient = new NeatGradient({
      ref: canvasRef.current,
      colors: [
        { color: "#F3E8EA", enabled: true },
        { color: "#EEF3F3", enabled: true },
        { color: "#DCB787", enabled: true },
        { color: "#EDB47C", enabled: true },
        { color: "#F5DBA5", enabled: true },
        { color: "#FF9A9E", enabled: true },
      ],
      speed: 2.5,
      horizontalPressure: 3,
      verticalPressure: 4,
      waveFrequencyX: 2,
      waveFrequencyY: 3,
      waveAmplitude: 5,
      shadows: 1,
      highlights: 5,
      colorBrightness: 1,
      colorSaturation: 7,
      wireframe: false,
      colorBlending: 8,
      backgroundColor: "#F5F2EB",
      backgroundAlpha: 1,
      resolution: 1,
      shapeType: "plane",
    });

    const handleScroll = () => {
      gradient.yOffset = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden">
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      <div className="absolute inset-0 bg-white/20" />

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-70 w-70 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-[120px] sm:h-105 sm:w-105 lg:h-175 lg:w-175 lg:blur-[180px]" />

      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-5 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="grid w-full items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9 }}
            className="order-2 lg:order-1 text-center lg:text-left"
          >
            <p className="mb-4 text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#C8A45D]">
              Luxury Collection
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[0.9] text-[#111]">
              Crafted
              <br />
              Beyond
              <br />
              Time.
            </h1>

            <p className="mx-auto lg:mx-0 mt-6 max-w-lg text-base lg:text-lg leading-7 lg:leading-8 text-neutral-600">
              Discover handcrafted jewelry designed with 18K gold and natural
              diamonds. Every piece is made to become part of your story.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 sm:gap-5">
              <button className="group flex w-full sm:w-auto items-center justify-center gap-3 rounded-full bg-white px-8 py-4 shadow-lg transition hover:scale-105">
                Explore
                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </button>

              <button className="w-full sm:w-auto rounded-full px-8 py-4 text-black transition hover:text-[#C8A45D]">
                Watch Film
              </button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: -5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1 }}
            className="order-1 lg:order-2 relative flex justify-center"
          >
            <div className="absolute h-55 w-55   sm:rounded-3xl md:rounded-4xl rounded-full bg-[#D4AF37]/15 blur-[80px] sm:h-80 sm:w-[320px] lg:h-125 lg:w-125 lg:blur-[120px]" />

            <Image
              src="/collection/img1.png"
              alt="Luxury Jewelry"
              width={600}
              height={700}
              priority
              className="relative z-10 h-auto w-70 sm:w-90 md:w-107.5 lg:w-full lg:max-w-140 object-contain 
              sm:rounded-3xl md:rounded-4xl"
            />
          </motion.div>
        </div>
      </div>

      <div className="relative z-10 pb-10 px-5">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 sm:gap-8 lg:gap-12 text-[10px] sm:text-xs lg:text-sm uppercase tracking-[3px] lg:tracking-[5px] text-neutral-600">
          <span>18K Gold</span>
          <span>Natural Diamonds</span>
          <span>Handcrafted</span>
        </div>
      </div>
    </section>
  );
}
