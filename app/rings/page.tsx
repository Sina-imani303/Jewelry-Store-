"use client";

import { useMemo, useState } from "react";
import Hero from "./Hero";
import Filter from "./Filter";
import RingCard from "./ringCard";
import { rings } from "./data";
import Navbar from "@/component/layout/Navbar/Navbar";
import Footer from "@/component/layout/Footer/Footer";

export default function RingsPage() {
  const [category, setCategory] = useState("All");

  const filtered = useMemo(() => {
    if (category === "All") return rings;
    return rings.filter((ring) => ring.category === category);
  }, [category]);

  return (
    <main className="min-h-screen bg-[#F7F3EC]">
      <Navbar />

      <Hero />

      <Filter selected={category} onChange={setCategory} />

      <section className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8 pb-16 sm:pb-20 lg:pb-24">
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {filtered.map((ring) => (
            <RingCard key={ring.id} ring={ring} />
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}
