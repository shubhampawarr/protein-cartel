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
      <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
        <div className="max-w-3xl mx-auto text-center bg-[#111] border border-[#252525] rounded-3xl p-10">
          <h1 className="text-4xl font-black mb-4">Product not found</h1>
          <p className="text-gray-400 mb-8">
            This product may have been removed or the link is incorrect.
          </p>
          <Link
            href="/products"
            className="inline-flex bg-[#c8f135] text-black px-8 py-4 rounded-2xl font-bold hover:bg-[#a8cc1a] transition"
          >
            Back to Products
          </Link>
        </div>
      </main>
    );
  }

  const formattedPrice = new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
  }).format(product.price);

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-5 py-10">
      <section className="max-w-7xl mx-auto">
        <Link
          href="/products"
          className="inline-flex mb-8 text-sm uppercase tracking-[0.18em] text-gray-400 hover:text-[#c8f135] transition"
        >
          ← Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-start">
          <div className="relative w-full h-[360px] md:h-[520px] bg-[#111] rounded-3xl overflow-hidden border border-[#252525]">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
          </div>

          <div className="lg:pt-4">
            <div className="inline-flex bg-[#c8f135]/10 text-[#c8f135] border border-[#c8f135]/20 rounded-full px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] mb-5">
              {product.category}
            </div>

            <h1 className="text-4xl md:text-6xl font-black leading-tight mb-5">
              {product.name}
            </h1>

            <p className="text-gray-400 text-lg leading-relaxed mb-7">
              {product.description}
            </p>

            <p className="text-3xl font-black mb-8">
              {formattedPrice}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center mb-10">
              <div className="flex items-center gap-4 bg-[#111] border border-[#252525] rounded-2xl px-4 py-3">
                <button
                  onClick={() => setQuantity((prev) => Math.max(1, prev - 1))}
                  className="text-2xl hover:text-[#c8f135] transition"
                >
                  -
                </button>

                <span className="text-lg font-bold w-8 text-center">
                  {quantity}
                </span>

                <button
                  onClick={() => setQuantity((prev) => prev + 1)}
                  className="text-2xl hover:text-[#c8f135] transition"
                >
                  +
                </button>
              </div>

              <button
                onClick={() => {
                  for (let i = 0; i < quantity; i++) {
                    addToCart(product);
                  }
                }}
                className="w-full sm:w-auto bg-[#c8f135] text-black px-10 py-4 rounded-2xl font-black hover:bg-[#a8cc1a] transition active:scale-95"
              >
                Add to Cart
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-[#111] border border-[#252525] rounded-2xl p-5">
                <h3 className="font-bold mb-2">High Protein</h3>
                <p className="text-sm text-gray-400">
                  Supports strength, recovery, and daily performance.
                </p>
              </div>

              <div className="bg-[#111] border border-[#252525] rounded-2xl p-5">
                <h3 className="font-bold mb-2">Clean Formula</h3>
                <p className="text-sm text-gray-400">
                  Built with simple ingredients and no unnecessary fillers.
                </p>
              </div>

              <div className="bg-[#111] border border-[#252525] rounded-2xl p-5">
                <h3 className="font-bold mb-2">Fast Delivery</h3>
                <p className="text-sm text-gray-400">
                  Quick dispatch for active customers and athletes.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}