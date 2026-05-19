'use client';

type Feature = {
  num: string;
  title: string;
  desc: string;
};

const FEATURES: Feature[] = [
  {
    num: "01",
    title: "High Protein",
    desc: "Meals built around chicken, paneer, soya, chickpeas, and clean protein sources.",
  },
  {
    num: "02",
    title: "Clean Ingredients",
    desc: "Fresh vegetables, Greek yogurt, olive oil, basmati rice, and simple seasonings.",
  },
  {
    num: "03",
    title: "Made for Training",
    desc: "Balanced bowls and salads designed for recovery, energy, and consistency.",
  },
  {
    num: "04",
    title: "Easy Daily Fuel",
    desc: "Simple meals that fit workdays, gym routines, and disciplined eating.",
  },
];

export default function FeatureStrip() {
  return (
    <section className="border-t border-white/10 px-5 md:px-12 bg-black">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {FEATURES.map(({ num, title, desc }) => (
          <div
            key={title}
            className="p-8 md:p-10 relative hover:bg-white/[0.04] hover:-translate-y-0.5 transition-all duration-200 md:border-r md:border-white/10 md:[&:nth-child(4)]:border-r-0 border-b border-white/10 [&:nth-child(2n)]:border-r-0 border-r last:border-b-0"
          >
            <span className="text-[26px] mb-4 block leading-none font-black text-white/25">
              {num}
            </span>

            <p className="font-bold text-[18px] uppercase tracking-[0.03em] text-white mb-2">
              {title}
            </p>

            <p className="text-[13px] font-light text-white/45 leading-[1.6]">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}