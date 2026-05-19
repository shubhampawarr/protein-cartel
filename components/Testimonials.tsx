'use client';

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "The chicken rice bowl is exactly what I need after training. Clean, filling, and easy to fit into my routine.",
    name: "Rahul K.",
    role: "Gym Regular · Mumbai",
    initials: "RK",
  },
  {
    quote:
      "The protein salads feel fresh but still satisfying. It is a proper meal, not just leaves in a box.",
    name: "Shreya A.",
    role: "CrossFit Athlete · Bangalore",
    initials: "SA",
  },
  {
    quote:
      "I like that the menu is simple. Chicken, paneer, soya, rice, salad — clean meals that make sense.",
    name: "Vikram P.",
    role: "Strength Coach · Delhi",
    initials: "VP",
  },
];

function Stars() {
  return (
    <div className="flex gap-[3px] mb-5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="text-white text-[14px]">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="px-5 md:px-12 py-24 bg-[#0b0b0b]">
      <div className="mb-14">
        <p className="flex items-center gap-[10px] text-[12px] font-medium tracking-[0.18em] uppercase text-white/55 mb-[14px] before:content-[''] before:block before:w-[22px] before:h-[2px] before:bg-white">
          What customers say
        </p>

        <h2 className="font-black text-[clamp(38px,5vw,62px)] uppercase leading-[0.95] tracking-[-0.03em] text-white">
          Built for
          <br />
          <span className="text-white/40">Daily Fuel</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-3 grid-cols-1 gap-6">
        {TESTIMONIALS.map(({ quote, name, role, initials }) => (
          <div
            key={name}
            className="bg-black p-8 md:p-10 border border-white/10 hover:bg-white/[0.04] hover:-translate-y-1 transition-all duration-300"
          >
            <div className="font-black text-[60px] md:text-[80px] text-white/25 leading-[0.6] mb-5">
              "
            </div>

            <p className="text-[15px] md:text-[16px] font-light leading-[1.7] text-white/80 mb-8 max-w-[420px]">
              {quote}
            </p>

            <Stars />

            <div className="flex items-center gap-[14px] border-t border-white/10 pt-5">
              <div className="w-[42px] h-[42px] rounded-full flex items-center justify-center font-bold text-[15px] uppercase flex-shrink-0 bg-white text-black">
                {initials}
              </div>

              <div>
                <p className="font-semibold text-[14px] text-white">{name}</p>
                <p className="text-[12px] text-white/45">{role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}