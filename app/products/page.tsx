'use client';

import { useEffect, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { supabase } from "@/lib/supabase";

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
};

const categories = ["All", "Bars", "Shakes", "Snacks"];

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("created_at", { ascending: true });

      if (error) {
        console.error("Error fetching products:", error.message);
      } else {
        setProducts(data || []);
      }

      setLoading(false);
    };

    fetchProducts();
  }, []);

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-5 py-10">
      <section className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <p className="text-[#c8f135] uppercase tracking-[0.22em] text-xs font-semibold mb-3">
            Shop Nutrition
          </p>

          <h1 className="text-3xl md:text-5xl font-black">
            Our Products
          </h1>
        </div>

        {/* Search + Filter */}
        <div className="mb-8 flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full md:max-w-md bg-[#111] border border-[#252525] rounded-xl px-4 py-3 text-white placeholder:text-gray-500 outline-none focus:border-[#c8f135]"
          />

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition ${
                  selectedCategory === category
                    ? "bg-[#c8f135] text-black"
                    : "bg-[#111] text-gray-300 border border-[#252525] hover:text-white"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="bg-[#111] border border-[#252525] rounded-2xl p-10 text-center">
            <h2 className="text-2xl font-bold">
              Loading products...
            </h2>
          </div>
        ) : filteredProducts.length === 0 ? (

          /* No Products */
          <div className="bg-[#111] border border-[#252525] rounded-2xl p-10 text-center">
            <h2 className="text-2xl font-bold mb-2">
              No products found
            </h2>

            <p className="text-gray-400">
              Try another search term or category.
            </p>
          </div>

        ) : (

          /* Product Grid */
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                id={product.id}
                name={product.name}
                price={product.price}
                image={product.image}
                stock={product.stock}
              />
            ))}
          </div>

        )}
      </section>
    </main>
  );
}