"use client";

import Image from "next/image";

const items = [
  {
    number: "01",
    title: "18K Solid Gold",
    desc: "Every piece is handcrafted using premium solid gold for timeless elegance.",
  },
  {
    number: "02",
    title: "Natural Diamonds",
    desc: "Only carefully selected natural diamonds with exceptional brilliance.",
  },
  {
    number: "03",
    title: "Handcrafted",
    desc: "Created by master jewelers with attention to every tiny detail.",
  },
];

export default function Craft() {
  return (
    <section id="craft" className="bg-[#f7f5f1] py-20 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 items-center gap-14 lg:gap-24">
          <div className="order-1 lg:order-2">
            <div
              className="relative h-105 sm:h-140 lg:h-225 overflow-hidden rounded-[28px] lg:rounded-[42px]"
              data-aos="fade-left"
            >
              <Image
                src="/images/images.png"
                alt="Craft"
                fill
                priority
                className="object-cover transition duration-700 hover:scale-105"
              />
            </div>
          </div>

          <div className="order-2 lg:order-1 flex flex-col justify-center items-center text-center sm:items-start sm:text-left h-full">
            <span
              className="text-[10px] sm:text-xs lg:text-sm uppercase tracking-[4px] lg:tracking-[8px] text-[#C6A15B]"
              data-aos="fade-right"
            >
              Craftsmanship
            </span>

            <h2
              className="mt-5 text-5xl sm:text-6xl md:text-7xl lg:text-[82px] leading-[0.9] font-light text-[#111] text-center sm:text-left"
              data-aos="fade-right"
            >
              Made
              <br />
              With Care
            </h2>

            <div className="mt-12 lg:mt-16 w-full space-y-8 lg:space-y-10">
              {items.map((item) => (
                <div
                  key={item.number}
                  className="border-b border-zinc-200 pb-8 text-center sm:text-left"
                  data-aos="fade-right"
                >
                  <span className="text-sm tracking-[3px] text-[#C6A15B]">
                    {item.number}
                  </span>

                  <h3 className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-light text-[#111]">
                    {item.title}
                  </h3>

                  <p className="mx-auto sm:mx-0 mt-4 max-w-md text-sm sm:text-base leading-7 lg:leading-8 text-zinc-500">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
