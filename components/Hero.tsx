'use client';

import Link from "next/link";

type Stat = {
  num: string;
  unit: string;
  label: string;
};

const STATS: Stat[] = [
  { num: "6", unit: "+", label: "Clean meals" },
  { num: "50", unit: "g", label: "Protein add-ons" },
  { num: "0", unit: "", label: "Weak formulas" },
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden px-5 md:px-12 pt-[120px] pb-20 bg-black">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.12),transparent_35%),linear-gradient(135deg,#000000,#0a0a0a,#111111)]" />

      <div
        className="absolute right-[-80px] top-0 bottom-0 w-[55%] bg-white/[0.04] hidden md:block"
        style={{ clipPath: "polygon(12% 0, 100% 0, 100% 100%, 0% 100%)" }}
      />

      <div className="relative z-10 max-w-[760px]">
        <p className="flex items-center gap-[10px] text-[12px] font-medium tracking-[0.18em] uppercase text-white/60 mb-7 before:content-[''] before:block before:w-7 before:h-[2px] before:bg-white">
          High Protein Meals
        </p>

        <h1 className="font-black uppercase leading-[0.88] text-[clamp(58px,9vw,124px)] tracking-[-0.04em] text-white mb-7">
          Clean
          <br />
          Fuel for
          <br />
          <span className="text-white/40">Serious</span>
          <br />
          Training
        </h1>

        <p className="text-[17px] font-light leading-[1.65] text-white/55 max-w-[480px] mb-11">
          Protein Cartel serves high-protein rice bowls, protein salads, and clean add-ons built for lifters, athletes, and disciplined everyday eating.
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <Link
            href="/products"
            className="bg-white text-black text-[14px] font-bold tracking-[0.1em] uppercase px-9 py-4 hover:bg-neutral-200 hover:-translate-y-0.5 transition-all duration-200"
          >
            Explore Menu
          </Link>

          <Link
            href="/about"
            className="text-white text-[14px] font-medium tracking-[0.08em] uppercase px-8 py-[15px] border border-white/15 hover:border-white/60 hover:-translate-y-0.5 transition-all duration-200"
          >
            Our Story
          </Link>
        </div>

        <div className="mt-16 flex flex-wrap gap-10 md:gap-12 pt-9 border-t border-white/10">
          {STATS.map(({ num, unit, label }) => (
            <div key={label}>
              <div className="font-black text-[34px] md:text-[38px] tracking-[-0.02em] text-white leading-none">
                {num}
                <span className="text-white/40">{unit}</span>
              </div>

              <div className="text-[11px] md:text-[12px] font-medium tracking-[0.1em] uppercase text-white/45 mt-1">
                {label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}