'use client';

import Link from "next/link";

export default function CtaBanner() {
  return (
    <section className="m-[2px] bg-white text-black px-5 md:px-12 py-20 flex flex-col md:flex-row items-start md:items-center justify-between gap-10 relative overflow-hidden">
      <span
        className="absolute right-[-20px] top-[-30px] font-black text-[180px] text-black/[0.06] uppercase pointer-events-none leading-none tracking-[-0.05em] select-none"
        aria-hidden="true"
      >
        MEALS
      </span>

      <div className="relative z-10 max-w-[620px]">
        <h2 className="font-black text-[clamp(38px,5vw,62px)] uppercase leading-[0.93] text-black tracking-[-0.04em]">
          Build your
          <br />
          clean stack.
        </h2>

        <p className="text-[16px] text-black/60 mt-[14px]">
          High-protein bowls, salads, and add-ons made for disciplined eating.
        </p>
      </div>

      <Link
        href="/products"
        className="group relative z-10 inline-flex items-center justify-center bg-black text-white text-[14px] font-bold tracking-[0.1em] uppercase px-10 py-[18px] whitespace-nowrap hover:bg-neutral-800 hover:-translate-y-0.5 transition-all duration-200"
      >
        Explore Menu
        <span className="ml-2 transition-transform duration-200 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </section>
  );
}