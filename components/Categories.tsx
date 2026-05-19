'use client';

import Link from "next/link";

type Category = {
  num: string;
  slug: string;
  name: [string, string];
  desc: string;
  icon: string;
  href: string;
};

const CATEGORIES: Category[] = [
  {
    num: "01",
    slug: "rice-bowls",
    name: ["Rice", "Bowls"],
    desc:
      "High-protein rice bowls crafted with lean meats, fresh paneer, basmati rice, and clean ingredients.",
    icon: "🍱",
    href: "/products",
  },

  {
    num: "02",
    slug: "protein-salads",
    name: ["Protein", "Salads"],
    desc:
      "Fresh salads packed with protein, healthy fats, vegetables, and performance-focused nutrition.",
    icon: "🥗",
    href: "/products",
  },

  {
    num: "03",
    slug: "extra-protein",
    name: ["Extra", "Protein"],
    desc:
      "Boost your meals with additional grilled chicken or paneer for higher protein intake.",
    icon: "🍗",
    href: "/products",
  },
];

export default function Categories() {
  return (
    <section className="px-5 md:px-12 py-24 bg-black">

      <div className="mb-14">
        <p
          className="flex items-center gap-[10px] text-[12px] font-medium tracking-[0.18em]
                     uppercase text-white/50 mb-[14px]
                     before:content-[''] before:block before:w-[22px] before:h-[2px] before:bg-white"
        >
          Explore Menu
        </p>

        <h2
          className="font-black text-[clamp(38px,5vw,62px)] uppercase leading-[0.95]
                     tracking-[-0.03em] text-white"
        >
          Shop by
          <br />
          <span className="text-white/50">
            Category
          </span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 grid-cols-1 gap-[2px]">
        {CATEGORIES.map(({ slug, num, name, desc, icon, href }) => (
          <Link key={slug} href={href} className="group block">
            <div
              className="bg-[#0b0b0b] p-12 relative overflow-hidden flex flex-col
                         justify-between min-h-[360px]
                         hover:bg-[#111111] transition-all duration-300
                         group-hover:-translate-y-1
                         border border-white/10"
            >

              <span
                className="absolute top-9 right-9 font-black text-[58px]
                           text-white/[0.04] leading-none pointer-events-none"
              >
                {num}
              </span>

              <div>

                <span className="text-[48px] mb-8 block">
                  {icon}
                </span>

                <p
                  className="font-light text-[13px] tracking-[0.2em] uppercase text-white/35 mb-3"
                >
                  {slug}
                </p>

                <h3
                  className="font-black text-[34px] uppercase tracking-[0.02em]
                             leading-none text-white mb-[14px]"
                >
                  {name.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>

                <p
                  className="text-[14px] font-light leading-[1.65] text-white/45 mb-8 max-w-[260px]"
                >
                  {desc}
                </p>
              </div>

              <div
                className="inline-flex items-center gap-[10px] text-[12px] font-semibold
                           tracking-[0.14em] uppercase text-white
                           group-hover:gap-4 transition-all duration-200"
              >
                Explore Menu →
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}