'use client';

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/CartContext";

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity } = useCart();

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + shipping;

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-black text-white px-5 py-20">
        <div className="max-w-3xl mx-auto text-center bg-[#0b0b0b] border border-white/10 rounded-3xl p-8 md:p-12">
          <p className="text-white/45 uppercase tracking-[0.24em] text-xs font-semibold mb-4">
            Protein Cartel
          </p>

          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-[-0.04em] mb-5">
            Your cart is empty
          </h1>

          <p className="text-white/45 mb-8 max-w-xl mx-auto leading-relaxed">
            Add a rice bowl, protein salad, or extra protein add-on to start building your clean meal stack.
          </p>

          <Link
            href="/products"
            className="inline-flex bg-white text-black px-8 py-4 rounded-2xl font-bold hover:bg-neutral-200 transition"
          >
            Explore Menu
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-5 md:px-12 py-12 md:py-16 border-b border-white/10">
        <div className="max-w-7xl mx-auto">
          <p className="text-white/50 uppercase tracking-[0.25em] text-xs font-semibold mb-4">
            Cart
          </p>

          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <h1 className="text-5xl md:text-7xl font-black uppercase tracking-[-0.05em] leading-[0.9]">
                Your Meal
                <br />
                Stack
              </h1>

              <p className="mt-5 max-w-2xl text-white/45 leading-relaxed">
                Review your selected meals before checkout. Adjust quantities based on your daily protein target.
              </p>
            </div>

            <Link
              href="/products"
              className="w-fit border border-white/10 px-6 py-3 rounded-2xl text-sm font-bold uppercase tracking-[0.12em] text-white/70 hover:text-white hover:border-white/40 transition"
            >
              Add More Meals
            </Link>
          </div>
        </div>
      </section>

      <section className="px-5 md:px-12 py-10 md:py-14">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-8">
          <div className="space-y-5">
            {cart.map((item) => {
              const hasReachedStockLimit =
                item.stock !== undefined && item.quantity >= item.stock;

              return (
                <div
                  key={item.id}
                  className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-4 md:p-5"
                >
                  <div className="grid grid-cols-[96px_1fr] md:grid-cols-[128px_1fr_auto] gap-5 items-center">
                    <div className="relative h-24 w-24 md:h-32 md:w-32 shrink-0 overflow-hidden rounded-2xl bg-white/5">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="128px"
                        className="object-cover"
                      />
                    </div>

                    <div>
                      <p className="text-xs uppercase tracking-[0.18em] text-white/35 mb-2">
                        Protein Meal
                      </p>

                      <h2 className="text-xl md:text-2xl font-black uppercase tracking-[-0.03em] leading-tight">
                        {item.name}
                      </h2>

                      <p className="text-white/45 mt-2">
                        ₹{item.price} each
                      </p>

                      {item.stock !== undefined && (
                        <p className="text-xs text-white/35 mt-1">
                          {item.stock} available
                        </p>
                      )}

                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="text-white/40 text-sm mt-4 hover:text-white transition"
                      >
                        Remove meal
                      </button>
                    </div>

                    <div className="col-span-2 md:col-span-1 flex md:flex-col items-center md:items-end justify-between gap-4 border-t md:border-t-0 border-white/10 pt-4 md:pt-0">
                      <div className="flex items-center gap-3 bg-black border border-white/10 rounded-2xl px-4 py-2">
                        <button
                          onClick={() => {
                            if (item.quantity === 1) {
                              removeFromCart(item.id);
                            } else {
                              updateQuantity(item.id, item.quantity - 1);
                            }
                          }}
                          className="text-2xl px-2 hover:text-white/60 transition"
                        >
                          -
                        </button>

                        <span className="w-8 text-center font-black">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          disabled={hasReachedStockLimit}
                          className={`text-2xl px-2 transition ${
                            hasReachedStockLimit
                              ? "text-white/20 cursor-not-allowed"
                              : "hover:text-white/60"
                          }`}
                        >
                          +
                        </button>
                      </div>

                      <p className="text-xl font-black">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>

                  {hasReachedStockLimit && (
                    <p className="mt-4 text-xs text-white/35">
                      Max available quantity reached.
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          <aside className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6 h-fit sticky top-24">
            <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-3">
              Checkout Summary
            </p>

            <h2 className="text-3xl font-black uppercase tracking-[-0.03em] mb-6">
              Order Total
            </h2>

            <div className="space-y-4 text-white/60">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹{shipping.toFixed(2)}</span>
              </div>

              <div className="border-t border-white/10 pt-5 flex justify-between text-white text-2xl font-black">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block text-center w-full mt-8 bg-white text-black py-4 rounded-2xl font-black hover:bg-neutral-200 transition uppercase tracking-[0.08em]"
            >
              Checkout
            </Link>

            <div className="mt-5 rounded-2xl border border-white/10 bg-black p-4">
              <p className="text-sm text-white/45 leading-relaxed">
                Cash on Delivery is available while payment integration is being finalized.
              </p>
            </div>

            <Link
              href="/products"
              className="block text-center mt-5 text-white/45 hover:text-white transition"
            >
              Continue browsing menu
            </Link>
          </aside>
        </div>
      </section>
    </main>
  );
}