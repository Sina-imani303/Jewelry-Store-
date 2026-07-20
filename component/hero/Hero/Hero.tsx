"use client";

import { Canvas } from "@react-three/fiber";
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import HeroContent from "../HeroContant/HeroContant";
import Scene from "@/component/three/Scene/Scene";

gsap.registerPlugin(ScrollTrigger);

export default function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const progress = useRef(0);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.to(progress, {
        current: 1,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=2500",
          scrub: 1.2,
          pin: true,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });

      gsap.to(".hero-content", {
        y: -180,
        opacity: 0,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "top top",
          end: "+=900",
          scrub: true,
        },
      });

      gsap.fromTo(
        ".hero-second",
        { opacity: 0, y: 150 },
        {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: heroRef.current,
            start: "+=900",
            end: "+=1700",
            scrub: true,
          },
        },
      );
    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen overflow-hidden bg-[#f7f5f1]"
    >
      <div className="relative min-h-screen overflow-hidden">
        <div className="pointer-events-none absolute inset-0 z-0">
          <Canvas camera={{ position: [0, 0, 5], fov: 28 }}>
            <Scene progress={progress} />
          </Canvas>
        </div>

        {/* <div className=" pointer-events-none absolute -right-30 top-1/2 h-80 w-[320px] -translate-y-1/2 rounded-full bg-[#d4af37]/10 blur-[140px]  sm:-right-20 sm:h-105 sm:w-105 lg:right-0 lg:h-190lg:w-190 lg:blur-[220px]  " /> */}
        <div className="hero-content relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 sm:px-8 lg:px-10">
          <HeroContent />
        </div>

        <div
          className=" hero-second absolute left-6 bottom-20 z-10 opacity-0 sm:left-10 lg:left-24  lg:top-1/2
      lg:bottom-auto lg:-translate-y-1/2 "
        >
          <span className="text-xs tracking-[4px] uppercase text-[#C6A15B] sm:text-sm lg:tracking-[8px]">
            18K GOLD
          </span>

          <h2 className=" mt-4 text-4xl leading-none text-[#111] sm:text-6xl lg:mt-6 lg:text-[90px] ">
            Natural
            <br />
            Diamond
          </h2>

          <p
            className=" mt-5 max-w-70 text-sm leading-7 text-zinc-500 sm:max-w-sm sm:text-base lg:mt-8
        lg:max-w-md  lg:text-lg lg:leading-8 "
          >
            Every masterpiece is handcrafted with precision and timeless luxury.
          </p>
        </div>
      </div>
    </section>
  );
}
