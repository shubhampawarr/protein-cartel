'use client';

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

const categories = [
  "All",
  "Rice Bowls",
  "Protein Salads",
  "Add-ons",
];

export default function ProductsPage() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch = product.name
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "All" ||
        product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-5 md:px-12 py-12 md:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-white/50 uppercase tracking-[0.24em] text-xs font-semibold mb-4">
            Protein Cartel Menu
          </p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_420px] gap-8 lg:items-end">
            <div>
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-[-0.05em] leading-[0.9]">
                Clean
                <br />
                Protein Meals
              </h1>

              <p className="mt-6 max-w-2xl text-white/50 text-base md:text-lg leading-relaxed">
                High-protein rice bowls, fresh protein salads, and extra protein add-ons
                built for disciplined eating, training days, and clean daily fuel.
              </p>
            </div>

            <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-5">
              <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-3">
                Search Menu
              </p>

              <input
                type="text"
                placeholder="Search chicken, paneer, soya..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black border border-white/10 rounded-2xl px-4 py-4 text-white placeholder:text-white/30 outline-none focus:border-white/60 transition"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-12 py-8 border-b border-white/10 bg-[#050505]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-5 md:items-center md:justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-white/35">
              Filter by category
            </p>

            <p className="text-white/60 mt-1 text-sm">
              Showing {filteredProducts.length} of {products.length} meals
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-5 py-3 rounded-2xl text-sm font-bold transition ${
                  selectedCategory === category
                    ? "bg-white text-black"
                    : "bg-black text-white/60 border border-white/10 hover:text-white hover:border-white/40"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="px-5 md:px-12 py-10 md:py-14">
        <div className="max-w-7xl mx-auto">
          {filteredProducts.length === 0 ? (
            <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-10 text-center">
              <h2 className="text-2xl font-bold mb-2">
                No meals found
              </h2>

              <p className="text-white/40">
                Try another search term or category.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  id={product.id}
                  name={product.name}
                  price={product.price}
                  image={product.image}
                  stock={product.stock}
                  calories={product.calories}
                  protein={product.protein}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}