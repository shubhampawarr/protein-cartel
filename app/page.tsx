import Hero from "@/components/Hero";
import FeatureStrip from "@/components/FeatureStrip";
import Categories from "@/components/Categories";
import Testimonials from "@/components/Testimonials";
import CtaBanner from "@/components/CtaBanner";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <main className="bg-[#0a0a0a] text-white">
      <Hero />

      <FeatureStrip />

      <Categories />

      {/* Featured Products */}
      <section className="px-5 md:px-12 py-24 bg-[#0a0a0a]">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
          <div>
            <p className="text-[#c8f135] uppercase tracking-[0.22em] text-xs font-semibold mb-3">
              Best Sellers
            </p>

            <h2 className="font-display font-black text-[clamp(38px,5vw,62px)] uppercase leading-[0.95] text-[#f4f4f0]">
              Featured
              <br />
              <em className="not-italic text-[#c8f135]">Products</em>
            </h2>
          </div>

          <a
            href="/products"
            className="inline-flex bg-[#c8f135] text-black px-6 py-3 rounded-xl font-bold hover:bg-[#a8cc1a] transition w-fit"
          >
            View All Products
          </a>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              image={product.image}
            />
          ))}
        </div>
      </section>

      <Testimonials />

      <CtaBanner />
    </main>
  );
}