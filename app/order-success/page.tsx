'use client';

import Link from "next/link";
import { useEffect, useState } from "react";

type OrderItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

type Order = {
  orderId: string;
  items: OrderItem[];
  subtotal: number;
  shipping: number;
  total: number;
  paymentMethod: string;
};

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const storedOrder = localStorage.getItem("lastOrder");

    if (storedOrder) {
      setOrder(JSON.parse(storedOrder));
    }
  }, []);

  if (!order) {
    return (
      <main className="min-h-screen bg-black text-white px-5 py-20">
        <div className="max-w-3xl mx-auto text-center bg-[#0b0b0b] border border-white/10 rounded-3xl p-10">
          <h1 className="text-4xl font-black uppercase tracking-[-0.04em] mb-4">
            No order found
          </h1>

          <p className="text-white/45 mb-8">
            We could not find your recent order details.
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

  return (
    <main className="min-h-screen bg-black text-white">
      <section className="px-5 md:px-12 py-16 border-b border-white/10">
        <div className="max-w-6xl mx-auto text-center">

          <div className="mx-auto mb-8 h-24 w-24 rounded-full border border-white/10 bg-white text-black flex items-center justify-center text-5xl font-black">
            ✓
          </div>

          <p className="text-white/45 uppercase tracking-[0.24em] text-xs font-semibold mb-4">
            Order Confirmed
          </p>

          <h1 className="text-5xl md:text-7xl font-black uppercase tracking-[-0.05em] leading-[0.9] mb-6">
            Order
            <br />
            Confirmed
          </h1>

          <p className="max-w-2xl mx-auto text-white/45 leading-relaxed text-lg">
            Your Protein Cartel order has been received successfully.
            Our kitchen team will begin preparing your meals shortly.
          </p>

        </div>
      </section>

      <section className="px-5 md:px-12 py-12">
        <div className="max-w-5xl mx-auto">

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-8">

            <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6">
              <p className="text-white/35 uppercase tracking-[0.18em] text-xs mb-3">
                Order ID
              </p>

              <p className="text-xl font-black">
                {order.orderId}
              </p>
            </div>

            <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6">
              <p className="text-white/35 uppercase tracking-[0.18em] text-xs mb-3">
                Payment Method
              </p>

              <p className="text-xl font-black">
                {order.paymentMethod}
              </p>
            </div>

          </div>

          <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6 md:p-8 mb-8">

            <div className="flex items-center justify-between mb-8">
              <div>
                <p className="text-white/35 uppercase tracking-[0.18em] text-xs mb-2">
                  Ordered Meals
                </p>

                <h2 className="text-3xl font-black uppercase tracking-[-0.03em]">
                  Your Cart
                </h2>
              </div>
            </div>

            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between border border-white/10 bg-black rounded-2xl px-5 py-5"
                >
                  <div>
                    <p className="font-bold text-lg">
                      {item.name}
                    </p>

                    <p className="text-white/40 text-sm mt-1">
                      Quantity × {item.quantity}
                    </p>
                  </div>

                  <p className="text-lg font-black">
                    ₹{item.price * item.quantity}
                  </p>
                </div>
              ))}
            </div>

          </div>

          <div className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6 md:p-8">

            <div className="space-y-5 text-white/60">

              <div className="flex justify-between text-lg">
                <span>Subtotal</span>
                <span>₹{order.subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between text-lg">
                <span>Shipping</span>
                <span>₹{order.shipping.toFixed(2)}</span>
              </div>

              <div className="border-t border-white/10 pt-5 flex justify-between text-white text-3xl font-black">
                <span>Total Paid</span>
                <span>₹{order.total.toFixed(2)}</span>
              </div>

            </div>

          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">

            <Link
              href="/products"
              className="bg-white text-black px-8 py-4 rounded-2xl font-black text-center hover:bg-neutral-200 transition uppercase tracking-[0.08em]"
            >
              Order More Meals
            </Link>

            <Link
              href="/"
              className="border border-white/10 px-8 py-4 rounded-2xl font-black text-center hover:border-white/40 transition uppercase tracking-[0.08em]"
            >
              Back Home
            </Link>

          </div>

        </div>
      </section>
    </main>
  );
}