'use client';

import Link from "next/link";

type Category = {
  num: string;
  slug: string;
  name: [string, string];
  desc: string;
  icon: string;
  code: string;
  href: string;
};

const CATEGORIES: Category[] = [
  {
    num: "01",
    slug: "protein-bars",
    name: ["Protein", "Bars"],
    desc: "High-protein, low-sugar bars crafted for peak performance. 24 flavors, zero compromise on taste.",
    icon: "🍫",
    code: "BAR",
    href: "/products",
  },
  {
    num: "02",
    slug: "protein-shakes",
    name: ["Protein", "Shakes"],
    desc: "Fast-absorbing whey and plant-based blends. 40g protein per scoop, mixes clean every time.",
    icon: "🥤",
    code: "SHK",
    href: "/products",
  },
  {
    num: "03",
    slug: "snacks",
    name: ["Power", "Snacks"],
    desc: "Guilt-free snacks loaded with clean protein and real ingredients. Grab-and-go fuel for every session.",
    icon: "⚡",
    code: "SNK",
    href: "/products",
  },
];

export default function Categories() {
  return (
    <section className="px-5 md:px-12 py-24">
      
      {/* Header */}
      <div className="mb-14">
        <p
          className="flex items-center gap-[10px] text-[12px] font-medium tracking-[0.18em]
                     uppercase text-[#c8f135] mb-[14px]
                     before:content-[''] before:block before:w-[22px] before:h-[2px] before:bg-[#c8f135]"
        >
          What we make
        </p>

        <h2
          className="font-display font-black text-[clamp(38px,5vw,62px)] uppercase leading-[0.95]
                     tracking-[-0.01em] text-[#f4f4f0]"
        >
          Shop by
          <br />
          <em className="not-italic text-[#c8f135]">Category</em>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 grid-cols-1 gap-[2px]">
        {CATEGORIES.map(({ slug, num, name, desc, icon, code, href }) => (
          <Link key={slug} href={href} className="group block">
            <div
              className="bg-[#111111] p-12 relative overflow-hidden flex flex-col
                         justify-between min-h-[360px]
                         hover:bg-[#1a1a1a] transition-all duration-300
                         group-hover:-translate-y-1
                         after:content-[''] after:absolute after:bottom-0 after:left-0 after:right-0
                         after:h-[3px] after:bg-[#c8f135] after:scale-x-0 after:origin-left
                         after:transition-transform after:duration-300
                         group-hover:after:scale-x-100"
            >
              
              {/* Ghost Code */}
              <span
                className="absolute top-9 right-9 font-display font-black text-[58px]
                           text-white/[0.04] leading-none pointer-events-none"
              >
                {code}
              </span>

              <div>
                
                {/* Icon */}
                <span
                  className="text-[48px] mb-8 block grayscale brightness-150
                             group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-300"
                >
                  {icon}
                </span>

                {/* Meta */}
                <p
                  className="font-light text-[13px] tracking-[0.2em] uppercase text-[#888880] mb-3"
                >
                  {num} / {slug}
                </p>

                {/* Title */}
                <h3
                  className="font-display font-black text-[34px] uppercase tracking-[0.02em]
                             leading-none text-[#f4f4f0] mb-[14px]"
                >
                  {name.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </h3>

                {/* Description */}
                <p
                  className="text-[14px] font-light leading-[1.65] text-[#888880] mb-8 max-w-[260px]"
                >
                  {desc}
                </p>
              </div>

              {/* CTA */}
              <div
                className="inline-flex items-center gap-[10px] text-[12px] font-semibold
                           tracking-[0.14em] uppercase text-[#c8f135]
                           group-hover:gap-4 transition-all duration-200
                           after:content-['→'] after:text-[14px]"
              >
                Shop {name[1]}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}