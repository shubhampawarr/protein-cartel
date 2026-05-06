export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="max-w-3xl mb-20">
          <p className="text-[#c8f135] uppercase tracking-[0.25em] text-sm font-semibold mb-4">
            About Apex Nutrition
          </p>

          <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
            Built for performance. Designed for consistency.
          </h1>

          <p className="text-gray-400 text-lg leading-relaxed">
            Apex Nutrition was created for athletes, creators, and high-performers
            who demand better nutrition without compromising on quality, taste,
            or results.
          </p>
        </div>

        {/* Story Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-24">
          
          <div className="bg-[#111] border border-[#252525] rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-5">
              Our Mission
            </h2>

            <p className="text-gray-400 leading-relaxed">
              We aim to make premium fitness nutrition simple, accessible,
              and effective for everyone — from beginners starting their
              fitness journey to experienced athletes pushing their limits.
            </p>
          </div>

          <div className="bg-[#111] border border-[#252525] rounded-3xl p-8">
            <h2 className="text-3xl font-bold mb-5">
              Why Choose Apex
            </h2>

            <p className="text-gray-400 leading-relaxed">
              Every product is designed with high-quality ingredients,
              performance-focused nutrition, and modern lifestyles in mind.
              No unnecessary fillers. No compromise.
            </p>
          </div>
        </div>

        {/* Features */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          
          <div className="bg-[#111] border border-[#252525] rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-4">
              Premium Ingredients
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Carefully selected ingredients to support strength,
              recovery, endurance, and daily wellness.
            </p>
          </div>

          <div className="bg-[#111] border border-[#252525] rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-4">
              Athlete Focused
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Built for gym performance, active lifestyles,
              and long-term consistency.
            </p>
          </div>

          <div className="bg-[#111] border border-[#252525] rounded-3xl p-8">
            <h3 className="text-2xl font-bold mb-4">
              Trusted Quality
            </h3>

            <p className="text-gray-400 leading-relaxed">
              Products engineered with attention to quality,
              taste, and nutritional balance.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="bg-[#111] border border-[#252525] rounded-3xl p-10 text-center">
          <h2 className="text-4xl font-black mb-5">
            Ready to fuel your performance?
          </h2>

          <p className="text-gray-400 max-w-2xl mx-auto mb-8">
            Explore our range of premium supplements, protein snacks,
            and performance-focused nutrition products.
          </p>

          <a
            href="/products"
            className="inline-flex bg-[#c8f135] text-black px-8 py-4 rounded-2xl font-bold hover:bg-[#a8cc1a] transition"
          >
            Explore Products
          </a>
        </div>
      </div>
    </main>
  );
}