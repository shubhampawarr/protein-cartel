'use client';

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { products } from "@/data/products";
import { useCart } from "@/components/CartContext";

export default function ProductDetailsPage() {
  const params = useParams();
  const { addToCart } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product = products.find((item) => item.id === params.id);

  if (!product) {
    return (
      <main className="min-h-screen bg-black text-white px-6 py-20">
        <div className="max-w-3xl mx-auto text-center bg-[#0b0b0b] border border-white/10 rounded-3xl p-10">
          <h1 className="text-4xl font-black mb-4">Meal not found</h1>

          <p className="text-white/45 mb-8">
            This meal may have been removed or the link is incorrect.
          </p>

          <Link
            href="/products"
            className="inline-flex bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-neutral-200 transition"
          >
            Back to Menu
          </Link>
        </div>
      </main>
    );
  }

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(product.price);

  const isOutOfStock = product.stock <= 0;
  const hasReachedStockLimit = quantity >= product.stock;

  return (
    <main className="min-h-screen bg-black text-white px-5 py-10">
      <section className="max-w-7xl mx-auto">
        <Link
          href="/products"
          className="inline-flex mb-8 text-sm uppercase tracking-[0.18em] text-white/45 hover:text-white transition"
        >
          ← Back to Menu
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="relative w-full h-[360px] sm:h-[460px] md:h-[620px] bg-[#0b0b0b] rounded-3xl overflow-hidden border border-white/10">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />

            <div className="absolute left-5 top-5 rounded-full bg-black/70 border border-white/10 px-4 py-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
              Protein Cartel
            </div>
          </div>

          <div className="lg:pt-4">
            <div className="inline-flex bg-white/5 text-white border border-white/10 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] mb-5">
              {product.category}
            </div>

            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-[-0.04em] leading-[0.95] mb-5">
              {product.name}
            </h1>

            <p className="text-white/55 text-lg leading-relaxed mb-7 max-w-2xl">
              {product.description}
            </p>

            <div className="border-y border-white/10 py-6 mb-8">
              <div className="flex items-end justify-between gap-6 mb-6">
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-white/35 mb-2">
                    Price
                  </p>

                  <p className="text-4xl font-black">
                    {formattedPrice}
                  </p>
                </div>

                <div className="text-right">
                  <p className="text-xs uppercase tracking-[0.18em] text-white/35 mb-2">
                    Availability
                  </p>

                  <p className="text-sm font-bold uppercase tracking-[0.12em] text-white/60">
                    {isOutOfStock ? "Sold Out" : `${product.stock} meals left`}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-4">
                  <p className="text-white/35 text-xs uppercase mb-1">
                    Calories
                  </p>
                  <p className="text-xl font-black">
                    {product.calories}
                  </p>
                </div>

                <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-4">
                  <p className="text-white/35 text-xs uppercase mb-1">
                    Protein
                  </p>
                  <p className="text-xl font-black">
                    {product.protein}g
                  </p>
                </div>

                <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-4">
                  <p className="text-white/35 text-xs uppercase mb-1">
                    Carbs
                  </p>
                  <p className="text-xl font-black">
                    {product.carbs}g
                  </p>
                </div>

                <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-4">
                  <p className="text-white/35 text-xs uppercase mb-1">
                    Fats
                  </p>
                  <p className="text-xl font-black">
                    {product.fats}g
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-10">
              <div className="flex items-center gap-5 bg-[#0b0b0b] border border-white/10 rounded-2xl px-5 py-3">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="text-2xl hover:text-white/60 transition"
                >
                  -
                </button>

                <span className="text-lg font-black w-8 text-center">
                  {quantity}
                </span>

                <button
                  onClick={() => {
                    if (hasReachedStockLimit) return;
                    setQuantity((prev) => prev + 1);
                  }}
                  disabled={hasReachedStockLimit}
                  className={`text-2xl transition ${
                    hasReachedStockLimit
                      ? "text-white/20 cursor-not-allowed"
                      : "hover:text-white/60"
                  }`}
                >
                  +
                </button>
              </div>

              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    addToCart({
                      id: product.id,
                      name: product.name,
                      price: product.price,
                      image: product.image,
                      stock: product.stock,
                    });
                  }
                }}
                disabled={isOutOfStock}
                className="w-full sm:w-auto bg-white text-black px-10 py-4 rounded-2xl font-black hover:bg-neutral-200 transition active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed uppercase tracking-[0.08em]"
              >
                {isOutOfStock ? "Sold Out" : "Add Meal"}
              </button>
            </div>

            {hasReachedStockLimit && !isOutOfStock && (
              <p className="text-sm text-white/40 mb-6">
                Max available quantity reached.
              </p>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-5">
                <h3 className="font-bold mb-2">High Protein</h3>
                <p className="text-sm text-white/45">
                  Built around chicken, paneer, soya, or legumes.
                </p>
              </div>

              <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-5">
                <h3 className="font-bold mb-2">Clean Ingredients</h3>
                <p className="text-sm text-white/45">
                  Fresh vegetables, rice, Greek yogurt, herbs, and simple seasoning.
                </p>
              </div>

              <div className="bg-[#0b0b0b] border border-white/10 rounded-2xl p-5">
                <h3 className="font-bold mb-2">Daily Fuel</h3>
                <p className="text-sm text-white/45">
                  Made for training routines, workdays, and disciplined eating.
                </p>
              </div>
            </div>

            <div className="mt-8 bg-white text-black rounded-3xl p-6">
              <p className="text-xs uppercase tracking-[0.18em] text-black/50 font-bold mb-3">
                Cartel Note
              </p>

              <p className="text-lg font-black leading-tight">
                Pair this meal with an extra chicken or paneer add-on if you want to push your protein higher.
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}