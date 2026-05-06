'use client';

const ITEMS = [
  "Protein Bars",
  "Whey Shakes",
  "Plant Protein",
  "Energy Snacks",
  "Recovery Blend",
  "Amino Complex",
  "Creatine",
];

export default function MarqueeStrip() {
  const doubled = [...ITEMS, ...ITEMS];

  return (
    <section className="bg-[#c8f135] py-[14px] overflow-hidden">
      <div className="relative flex w-full overflow-hidden">
        
        {/* Track */}
        <div className="flex animate-marquee whitespace-nowrap hover:[animation-play-state:paused]">
          {doubled.map((item, i) => (
            <span key={i} className="inline-flex items-center">
              <span className="font-display font-bold text-[15px] text-[#0a0a0a]
                               tracking-[0.12em] uppercase px-9">
                {item}
              </span>
              <span className="text-[#0a0a0a] opacity-35 text-[6px]">●</span>
            </span>
          ))}
        </div>

        {/* Duplicate track for seamless loop */}
        <div className="flex animate-marquee whitespace-nowrap absolute left-0 top-0
                        hover:[animation-play-state:paused]">
          {doubled.map((item, i) => (
            <span key={`dup-${i}`} className="inline-flex items-center">
              <span className="font-display font-bold text-[15px] text-[#0a0a0a]
                               tracking-[0.12em] uppercase px-9">
                {item}
              </span>
              <span className="text-[#0a0a0a] opacity-35 text-[6px]">●</span>
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}