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
      <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
        <div className="max-w-3xl mx-auto text-center bg-[#111] border border-[#252525] rounded-3xl p-10">
          <h1 className="text-4xl font-black mb-4">
            Your cart is empty
          </h1>

          <p className="text-gray-400 mb-8">
            Looks like you haven’t added anything yet. Explore our products and start building your stack.
          </p>

          <Link
            href="/products"
            className="inline-flex bg-[#c8f135] text-black px-8 py-4 rounded-2xl font-bold hover:bg-[#a8cc1a] transition"
          >
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-16">
      <div className="max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-[#c8f135] uppercase tracking-[0.25em] text-sm font-semibold mb-3">
            Shopping Cart
          </p>

          <h1 className="text-4xl md:text-6xl font-black">
            Review your order
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
          
          {/* Cart Items */}
          <section className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-[#111] border border-[#252525] rounded-3xl p-4 md:p-5 flex gap-5 items-center"
              >
                
                {/* Product Image */}
                <div className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#1a1a1a]">
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="96px"
                    className="object-cover"
                  />
                </div>

                {/* Product Info */}
                <div className="flex-1">
                  <h2 className="text-lg md:text-xl font-bold">
                    {item.name}
                  </h2>

                  <p className="text-gray-400 mt-1">
                    ₹{item.price}
                  </p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-400 text-sm mt-3 hover:text-red-300 transition"
                  >
                    Remove
                  </button>
                </div>

                {/* Quantity Controls */}
                <div className="flex items-center gap-3 bg-[#1a1a1a] border border-[#252525] rounded-xl px-3 py-2">
                  <button
                    onClick={() => {
                      if (item.quantity === 1) {
                        removeFromCart(item.id);
                      } else {
                        updateQuantity(item.id, item.quantity - 1);
                      }
                    }}
                    className="text-xl px-2 hover:text-[#c8f135] transition"
                  >
                    -
                  </button>

                  <span className="w-6 text-center font-bold">
                    {item.quantity}
                  </span>

                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="text-xl px-2 hover:text-[#c8f135] transition"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Order Summary */}
          <aside className="bg-[#111] border border-[#252525] rounded-3xl p-6 h-fit sticky top-24">
            <h2 className="text-2xl font-black mb-6">
              Order Summary
            </h2>

            <div className="space-y-4 text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹{shipping.toFixed(2)}</span>
              </div>

              <div className="border-t border-[#252525] pt-4 flex justify-between text-white text-xl font-bold">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>

            <Link
              href="/checkout"
              className="block text-center w-full mt-8 bg-[#c8f135] text-black py-4 rounded-2xl font-bold hover:bg-[#a8cc1a] transition"
            >
              Proceed to Checkout
            </Link>

            <Link
              href="/products"
              className="block text-center mt-4 text-gray-400 hover:text-white transition"
            >
              Continue Shopping
            </Link>
          </aside>
        </div>
      </div>
    </main>
  );
}