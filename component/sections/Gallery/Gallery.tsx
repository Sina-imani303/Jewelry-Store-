"use client";

import { motion, MotionValue, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const images = [
  "/gallery/img (1).jpg",
  "/gallery/img (2).jpg",
  "/gallery/img (3).jpg",
  "/gallery/img (4).jpg",
  "/gallery/img (5).jpg",
  "/gallery/img (6).jpg",
  "/gallery/img (7).jpg",
  "/gallery/img (8).jpg",
  "/gallery/img (9).jpg",
  "/gallery/img (10).jpg",
  "/gallery/img (11).jpg",
  "/gallery/img (12).jpg",
  "/gallery/img (13).jpg",
];

export default function Gallery() {
  const gallery = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  const { scrollYProgress } = useScroll({
    target: gallery,
    offset: ["start end", "end start"],
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, height * 1.8]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, height * 3]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, height * 2.2]);
  const y4 = useTransform(scrollYProgress, [0, 1], [0, height * 2.8]);

  useEffect(() => {
    const resize = () => setHeight(window.innerHeight);

    resize();
    window.addEventListener("resize", resize);

    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <main className="w-full bg-[#f8f5ef] hidden md:block">
      <section className="flex h-screen items-center justify-center">
        <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
          Scroll Down
        </span>
      </section>

      <section
        ref={gallery}
        className="relative flex h-[220vh] gap-8 overflow-hidden px-8"
      >
        <Column
          images={[images[0], images[1], images[2], images[3]]}
          y={y1}
          offset="-10%"
        />

        <Column
          images={[images[4], images[5], images[6]]}
          y={y2}
          offset="-40%"
        />

        <Column
          images={[images[7], images[8], images[9]]}
          y={y3}
          offset="-20%"
        />

        <Column
          images={[images[10], images[11], images[12]]}
          y={y4}
          offset="-50%"
        />
      </section>

      <section className="flex h-screen items-center justify-center">
        <span className="text-xs uppercase tracking-[0.35em] text-neutral-500">
          Scroll Up
        </span>
      </section>
    </main>
  );
}

type ColumnProps = {
  images: string[];
  y: MotionValue<number>;
  offset: string;
};

function Column({ images, y, offset }: ColumnProps) {
  return (
    <motion.div
      style={{ y, top: offset }}
      className="relative flex w-1/4 min-w-65 flex-col gap-8"
    >
      {images.map((src, index) => (
        <div
          key={index}
          className="relative h-130 overflow-hidden rounded-[28px]"
        >
          <Image
            src={src}
            alt=""
            fill
            sizes="25vw"
            className="object-cover transition-transform duration-700 hover:scale-105"
          />
        </div>
      ))}
    </motion.div>
  );
}
