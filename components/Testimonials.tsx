'use client';

type Testimonial = {
  quote: string;
  name: string;
  role: string;
  initials: string;
  avatarClass: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "Switched to Apex six months ago and my recovery time dropped dramatically. The whey protein mixes perfectly and the flavor is genuinely good.",
    name: "Rahul K.",
    role: "Competitive Cyclist · Mumbai",
    initials: "RK",
    avatarClass: "bg-[rgba(200,241,53,0.15)] text-[#c8f135]",
  },
  {
    quote:
      "I've tried every major protein brand out there. Apex's bars are the only ones that don't taste like cardboard and actually deliver macros that matter.",
    name: "Shreya A.",
    role: "CrossFit Athlete · Bangalore",
    initials: "SA",
    avatarClass: "bg-[rgba(255,255,255,0.08)] text-[#f4f4f0]",
  },
  {
    quote:
      "As a coach I recommend Apex to all my clients. Clean ingredients, transparent labeling, and results you can actually measure in the gym.",
    name: "Vikram P.",
    role: "Strength & Conditioning Coach · Delhi",
    initials: "VP",
    avatarClass: "bg-[rgba(200,241,53,0.08)] text-[#a8cc1a]",
  },
];

function Stars() {
  return (
    <div className="flex gap-[3px] mb-5">
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className="text-[#c8f135] text-[14px]">★</span>
      ))}
    </div>
  );
}

export default function Testimonials() {
  return (
    <section className="px-5 md:px-12 py-24 bg-[#111111]">
      
      {/* Header */}
      <div className="mb-14">
        <p className="flex items-center gap-[10px] text-[12px] font-medium tracking-[0.18em]
                      uppercase text-[#c8f135] mb-[14px]
                      before:content-[''] before:block before:w-[22px] before:h-[2px] before:bg-[#c8f135]">
          What athletes say
        </p>

        <h2 className="font-display font-black text-[clamp(38px,5vw,62px)] uppercase
                       leading-[0.95] tracking-[-0.01em] text-[#f4f4f0]">
          Built on<br />
          <em className="not-italic text-[#c8f135]">Real Results</em>
        </h2>
      </div>

      {/* Grid */}
      <div className="grid md:grid-cols-3 grid-cols-1 gap-6">
        {TESTIMONIALS.map(({ quote, name, role, initials, avatarClass }) => (
          <div
            key={name}
            className="bg-[#0a0a0a] p-8 md:p-10 border border-[#252525]
                       hover:bg-[#0f0f0f] hover:-translate-y-1
                       transition-all duration-300"
          >
            {/* Quote mark */}
            <div className="font-display font-black text-[60px] md:text-[80px]
                            text-[#c8f135] leading-[0.6] mb-5">
              "
            </div>

            {/* Quote */}
            <p className="text-[15px] md:text-[16px] font-light leading-[1.7]
                          text-[#f4f4f0] mb-8 max-w-[420px]">
              {quote}
            </p>

            {/* Stars */}
            <Stars />

            {/* User */}
            <div className="flex items-center gap-[14px] border-t border-[#252525] pt-5">
              
              <div
                className={`w-[42px] h-[42px] rounded-full flex items-center justify-center
                             font-display font-bold text-[15px] uppercase flex-shrink-0 ${avatarClass}`}
              >
                {initials}
              </div>

              <div>
                <p className="font-semibold text-[14px] text-[#f4f4f0]">{name}</p>
                <p className="text-[12px] text-[#888880]">{role}</p>
              </div>

            </div>
          </div>
        ))}
      </div>
    </section>
  );
}