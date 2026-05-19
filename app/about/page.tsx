import Link from "next/link";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-5 md:px-12 py-16 md:py-24 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-white/50 uppercase tracking-[0.25em] text-xs font-semibold mb-5">
            About Protein Cartel
          </p>

          <h1 className="max-w-5xl text-5xl md:text-8xl font-black uppercase tracking-[-0.06em] leading-[0.9] mb-8">
            Clean meals for people who train with intent.
          </h1>

          <p className="max-w-3xl text-white/50 text-lg md:text-xl leading-relaxed">
            Protein Cartel is a Mumbai-based high-protein meal brand built around
            simple food, clean ingredients, and disciplined eating. We make rice bowls,
            protein salads, and extra protein add-ons for people who want better daily fuel.
          </p>
        </div>
      </section>

      <section className="px-5 md:px-12 py-12 md:py-16">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-8">
            <p className="text-white/30 text-4xl font-black mb-8">01</p>

            <h2 className="text-2xl font-black uppercase tracking-[-0.03em] mb-4">
              Built for routine
            </h2>

            <p className="text-white/45 leading-relaxed">
              We focus on meals that fit into real schedules: workdays, gym routines,
              late evenings, and everyday clean eating.
            </p>
          </div>

          <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-8">
            <p className="text-white/30 text-4xl font-black mb-8">02</p>

            <h2 className="text-2xl font-black uppercase tracking-[-0.03em] mb-4">
              Real ingredients
            </h2>

            <p className="text-white/45 leading-relaxed">
              Chicken, paneer, soya, chickpeas, rice, vegetables, Greek yogurt,
              olive oil, herbs, and seeds. No unnecessary complexity.
            </p>
          </div>

          <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-8">
            <p className="text-white/30 text-4xl font-black mb-8">03</p>

            <h2 className="text-2xl font-black uppercase tracking-[-0.03em] mb-4">
              Protein first
            </h2>

            <p className="text-white/45 leading-relaxed">
              Every bowl, salad, and add-on is designed to make protein intake easier,
              cleaner, and more consistent.
            </p>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-12 py-12 md:py-16 border-y border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[0.8fr_1.2fr] gap-10 items-start">
          <div>
            <p className="text-white/40 uppercase tracking-[0.22em] text-xs font-semibold mb-4">
              What we serve
            </p>

            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-[-0.05em] leading-[0.95]">
              Meals without the noise.
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="bg-black border border-white/10 rounded-3xl p-6">
              <h3 className="text-xl font-black mb-3">Rice Bowls</h3>
              <p className="text-white/45 leading-relaxed">
                Clean chicken and paneer rice bowls made with basmati rice, salad,
                Greek yogurt, and signature herbs.
              </p>
            </div>

            <div className="bg-black border border-white/10 rounded-3xl p-6">
              <h3 className="text-xl font-black mb-3">Protein Salads</h3>
              <p className="text-white/45 leading-relaxed">
                Fresh protein salads with paneer, soya, chicken, chickpeas, black chana,
                vegetables, seeds, and Greek yogurt.
              </p>
            </div>

            <div className="bg-black border border-white/10 rounded-3xl p-6">
              <h3 className="text-xl font-black mb-3">Add-ons</h3>
              <p className="text-white/45 leading-relaxed">
                Extra chicken and paneer add-ons for people who want to increase
                protein without changing the whole meal.
              </p>
            </div>

            <div className="bg-black border border-white/10 rounded-3xl p-6">
              <h3 className="text-xl font-black mb-3">Daily Fuel</h3>
              <p className="text-white/45 leading-relaxed">
                Meals designed for people who want clean food without spending
                hours planning, prepping, and calculating.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-12 py-16">
        <div className="max-w-7xl mx-auto bg-white text-black rounded-3xl p-8 md:p-12 flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <p className="text-black/45 uppercase tracking-[0.22em] text-xs font-semibold mb-4">
              Ready to order?
            </p>

            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-[-0.05em] leading-[0.95]">
              Build your clean stack.
            </h2>

            <p className="text-black/55 mt-5 max-w-2xl leading-relaxed">
              Explore rice bowls, protein salads, and add-ons made for consistent,
              high-protein eating.
            </p>
          </div>

          <Link
            href="/products"
            className="w-fit bg-black text-white px-8 py-4 rounded-2xl font-black hover:bg-neutral-800 transition uppercase tracking-[0.08em]"
          >
            Explore Menu
          </Link>
        </div>
      </section>
    </main>
  );
}