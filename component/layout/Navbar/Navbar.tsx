"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";

const links = [
  { name: "Collection", href: "/collection" },
  { name: "Rings", href: "/rings" },
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [showMenu, setShowMenu] = useState(false);

  const navbarRef = useRef<HTMLElement>(null);
  const navRef = useRef<HTMLElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", onScroll);

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = showMenu ? "hidden" : "auto";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, [showMenu]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowMenu(false);
      }
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, []);

  return (
    <>
      <header
        ref={navbarRef}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 rounded-b-full ${
          scrolled
            ? "border-b border-white/20 bg-white/60 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 pt-1 sm:px-6 lg:h-24 lg:px-8">
          <Link href="/" className="flex items-center  -translate-y-2">
            <div className=" relative  h-14 w-28  sm:h-16 sm:w-36  md:h-20 md:w-44  lg:h-24 lg:w-52">
              <Image
                src="/images/logo.png"
                alt="FURROV"
                fill
                priority
                sizes="(max-width:640px) 112px, (max-width:768px) 144px, (max-width:1024px) 176px, 208px"
                className="object-contain scale-[1.9] md:scale-[2.1] -translate-y-px"
              />
            </div>
          </Link>
          <nav ref={navRef} className="hidden lg:flex items-center gap-12">
            {links.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                className="text-sm uppercase tracking-[3px] text-zinc-800 transition hover:text-black"
                scroll={true}
              >
                {item.name}
              </Link>
            ))}
          </nav>
          <div className="group relative" ref={buttonRef}>
            <div className="absolute inset-0 rounded-full bg-amber-400/20 blur-xl opacity-0 transition duration-500 group-hover:opacity-100  sm:px-9  " />

            <button
              onClick={() => setShowMenu(true)}
              className="relative flex h-9 w-22.5 -translate-y-2 items-center justify-center gap-1.5 overflow-hidden rounded-full bg-black text-[11px] font-semibold tracking-[0.15em] text-white transition-all duration-300 hover:scale-105 active:scale-95 lg:h-11 lg:w-32 lg:translate-y-0 lg:text-sm"
            >
              <span className="absolute inset-0 -translate-x-full skew-x-[-25deg] bg-linear-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-[180%]" />

              <span className="relative z-10">MENU</span>

              <Menu
                size={18}
                className="relative z-10 transition-transform duration-300 group-hover:rotate-90"
              />
            </button>
          </div>
        </div>
      </header>

      <div
        onClick={() => setShowMenu(false)}
        className={`fixed inset-0 z-90 bg-black/45 backdrop-blur-sm transition-all duration-500 ${
          showMenu
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      />

      <aside
        className={`fixed left-0 top-0 z-100 flex h-screen w-75 sm:w-85 flex-col bg-[#1d1d1d] px-6 sm:px-8 py-8 shadow-2xl transition-transform duration-500 ease-[cubic-bezier(.22,1,.36,1)] ${
          showMenu ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="mb-12 flex items-center justify-between">
          <h2 className="text-lg sm:text-xl tracking-[6px] text-white">
            FURROV
          </h2>

          <button
            onClick={() => setShowMenu(false)}
            className="rounded-full p-2 text-zinc-400 transition hover:bg-white/10 hover:text-white"
          >
            <X size={22} />
          </button>
        </div>

        <div className="space-y-2">
          {links.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              onClick={() => setShowMenu(false)}
              className="block rounded-xl px-5 py-4 text-base sm:text-lg text-zinc-400 transition-all duration-300 hover:bg-white/5 hover:text-white"
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="mt-auto">
          <input
            placeholder="Search"
            className="w-full rounded-xl border border-zinc-700 bg-transparent px-5 py-3 text-white outline-none placeholder:text-zinc-500"
          />
        </div>
      </aside>
    </>
  );
}
