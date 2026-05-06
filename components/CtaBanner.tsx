'use client';

import Link from "next/link";

export default function CtaBanner() {
  return (
    <section
      className="m-[2px] bg-[#c8f135] px-5 md:px-12 py-20 flex flex-col md:flex-row
                 items-start md:items-center justify-between gap-10 relative overflow-hidden"
    >
      {/* Ghost background text */}
      <span
        className="absolute right-[-20px] top-[-30px] font-display font-black text-[200px]
                   text-black/[0.06] uppercase pointer-events-none leading-none tracking-[-0.04em]
                   select-none"
        aria-hidden="true"
      >
        FUEL
      </span>

      {/* Content */}
      <div className="relative z-10 max-w-[520px]">
        <h2
          className="font-display font-black text-[clamp(38px,5vw,62px)] uppercase
                     leading-[0.93] text-[#0a0a0a] tracking-[-0.01em]"
        >
          Ready to<br />level up?
        </h2>

        <p className="text-[16px] text-black/60 mt-[14px]">
          Join 50,000+ athletes already training with Apex.
        </p>
      </div>

      {/* CTA */}
      <Link
        href="/products"
        className="group relative z-10 inline-flex items-center justify-center
                   bg-[#0a0a0a] text-[#c8f135] text-[14px] font-bold
                   tracking-[0.1em] uppercase px-10 py-[18px] whitespace-nowrap
                   hover:bg-[#1a1a1a] hover:-translate-y-0.5
                   transition-all duration-200"
      >
        Shop All Products
        <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </section>
  );
}