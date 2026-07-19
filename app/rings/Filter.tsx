"use client";

type Props = {
  selected: string;
  onChange: (category: string) => void;
};

const categories = ["All", "Engagement", "Wedding", "Diamond", "Gold"];

export default function Filter({ selected, onChange }: Props) {
  return (
    <section className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-4 px-6 py-16">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onChange(category)}
          className={`rounded-full border px-7 py-3 text-sm uppercase tracking-[0.25em] transition-all duration-300 ${
            selected === category
              ? "border-black bg-black text-white"
              : "border-[#ddd2c3] bg-white text-[#555] hover:border-black hover:bg-black hover:text-white"
          }`}
        >
          {category}
        </button>
      ))}
    </section>
  );
}
