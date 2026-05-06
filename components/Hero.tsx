'use client';

import Link from "next/link";

type Stat = {
  num: string;
  unit: string;
  label: string;
};

const STATS: Stat[] = [
  { num: "40", unit: "g", label: "Protein per serving" },
  { num: "0", unit: "g", label: "Artificial sugar" },
  { num: "50", unit: "k+", label: "Athletes powered" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-5 md:px-12 pt-[120px] pb-20">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0a0a0a] via-[#111111] to-[#0d1400]" />

      {/* Diagonal Accent (Desktop) */}
      <div
        className="absolute right-[-80px] top-0 bottom-0 w-[55%] bg-[#1a1a1a] hidden md:block"
        style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }}
      >
        {/* Texture */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "repeating-linear-gradient(-45deg, transparent 0px, transparent 40px, rgba(200,241,53,0.03) 40px, rgba(200,241,53,0.03) 41px)",
          }}
        />
        <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-[#c8f135]" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-[620px]">
        
        {/* Tag */}
        <p className="flex items-center gap-[10px] text-[12px] font-medium tracking-[0.18em]
                      uppercase text-[#c8f135] mb-7
                      before:content-[''] before:block before:w-7 before:h-[2px] before:bg-[#c8f135]">
          Performance Nutrition
        </p>

        {/* Heading */}
        <h1
          className="font-display font-black uppercase leading-[0.92]
                     text-[clamp(64px,9vw,120px)]
                     tracking-[-0.01em] text-[#f4f4f0] mb-7"
        >
          Fuel<br />
          Your<br />
          <em className="not-italic text-[#c8f135]">Fitness</em>
        </h1>

        {/* Subtext */}
        <p className="text-[17px] font-light leading-[1.65] text-[#888880] max-w-[420px] mb-11">
          Premium protein supplements engineered for athletes who refuse to settle.
          Real ingredients. Real results.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/products"
            className="group bg-[#c8f135] text-[#0a0a0a] text-[14px] font-bold tracking-[0.1em]
                       uppercase px-9 py-4 hover:bg-[#a8cc1a] hover:-translate-y-0.5
                       transition-all duration-200"
          >
            Shop Now
          </Link>

          <Link
            href="/about"
            className="text-[#f4f4f0] text-[14px] font-medium tracking-[0.08em] uppercase
                       px-8 py-[15px] border border-[#252525]
                       hover:border-[#888880] hover:-translate-y-0.5
                       transition-all duration-200"
          >
            Our Story
          </Link>
        </div>

        {/* Stats */}
        <div className="mt-16 flex flex-wrap gap-10 md:gap-12 pt-9 border-t border-[#252525]">
          {STATS.map(({ num, unit, label }) => (
            <div key={label}>
              <div className="font-display font-black text-[34px] md:text-[38px]
                              tracking-[-0.02em] text-[#f4f4f0] leading-none">
                {num}
                <span className="text-[#c8f135]">{unit}</span>
              </div>
              <div className="text-[11px] md:text-[12px] font-medium tracking-[0.1em]
                              uppercase text-[#888880] mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}