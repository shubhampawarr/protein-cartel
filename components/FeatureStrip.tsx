'use client';

type Feature = {
  icon: string;
  title: string;
  desc: string;
};

const FEATURES: Feature[] = [
  {
    icon: "🧪",
    title: "Lab Tested",
    desc: "Every batch independently verified for purity and potency. No surprises in your supplement.",
  },
  {
    icon: "🌱",
    title: "Clean Label",
    desc: "No artificial colors, flavors, or sweeteners. What you read on the label is all that's inside.",
  },
  {
    icon: "🚀",
    title: "Fast Dispatch",
    desc: "Orders ship same-day on weekdays. Free delivery on orders above ₹999.",
  },
  {
    icon: "💯",
    title: "30-Day Guarantee",
    desc: "Not satisfied? Return it. We back every product with a full money-back guarantee.",
  },
];

export default function FeatureStrip() {
  return (
    <section className="border-t border-[#252525] px-5 md:px-12">
      <div className="grid grid-cols-2 md:grid-cols-4">
        {FEATURES.map(({ icon, title, desc }, i) => (
          <div
            key={title}
            className={`
              p-8 md:p-10 relative
              hover:bg-[#111111] hover:-translate-y-0.5
              transition-all duration-200

              /* Desktop borders */
              md:border-r md:border-[#252525]
              md:[&:nth-child(4)]:border-r-0

              /* Mobile borders */
              border-b border-[#252525]
              [&:nth-child(2n)]:border-r-0
              border-r border-[#252525]
              last:border-b-0
            `}
          >
            {/* Icon */}
            <span className="text-[30px] mb-4 block leading-none">
              {icon}
            </span>

            {/* Title */}
            <p className="font-display font-bold text-[18px] uppercase tracking-[0.03em]
                          text-[#f4f4f0] mb-2">
              {title}
            </p>

            {/* Description */}
            <p className="text-[13px] font-light text-[#888880] leading-[1.6]">
              {desc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}