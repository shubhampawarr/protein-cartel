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
      <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
        <div className="max-w-3xl mx-auto text-center bg-[#111] border border-[#252525] rounded-3xl p-10">
          <h1 className="text-4xl font-black mb-4">No order found</h1>

          <p className="text-gray-400 mb-8">
            We could not find your recent order details.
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
    <main className="min-h-screen bg-[#0a0a0a] text-white px-5 py-16">
      <section className="max-w-4xl mx-auto">
        <div className="bg-[#111] border border-[#252525] rounded-3xl p-6 md:p-10">
          <div className="text-center mb-10">
            <div className="mx-auto mb-6 h-20 w-20 rounded-full bg-[#c8f135] text-black flex items-center justify-center text-4xl font-black">
              ✓
            </div>

            <p className="text-[#c8f135] uppercase tracking-[0.22em] text-xs font-semibold mb-3">
              Order Confirmed
            </p>

            <h1 className="text-4xl md:text-6xl font-black mb-4">
              Order placed successfully
            </h1>

            <p className="text-gray-400">
              Thank you for shopping with Apex Nutrition. Your order has been received.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            <div className="bg-[#0a0a0a] border border-[#252525] rounded-2xl p-5">
              <p className="text-gray-400 text-sm mb-1">Order ID</p>
              <p className="font-bold">{order.orderId}</p>
            </div>

            <div className="bg-[#0a0a0a] border border-[#252525] rounded-2xl p-5">
              <p className="text-gray-400 text-sm mb-1">Payment Method</p>
              <p className="font-bold">{order.paymentMethod}</p>
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-[#252525] rounded-2xl p-5 mb-8">
            <h2 className="text-2xl font-black mb-5">Order Items</h2>

            <div className="space-y-4">
              {order.items.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between gap-4 text-sm border-b border-[#252525] pb-4 last:border-b-0 last:pb-0"
                >
                  <span className="text-gray-300">
                    {item.name} × {item.quantity}
                  </span>

                  <span className="font-bold">
                    ₹{item.price * item.quantity}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[#0a0a0a] border border-[#252525] rounded-2xl p-5">
            <div className="space-y-4 text-gray-300">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>₹{order.subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>₹{order.shipping.toFixed(2)}</span>
              </div>

              <div className="border-t border-[#252525] pt-4 flex justify-between text-white text-2xl font-black">
                <span>Total Paid</span>
                <span>₹{order.total.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link
              href="/products"
              className="bg-[#c8f135] text-black px-8 py-4 rounded-2xl font-bold text-center hover:bg-[#a8cc1a] transition"
            >
              Continue Shopping
            </Link>

            <Link
              href="/"
              className="border border-[#252525] px-8 py-4 rounded-2xl font-bold text-center hover:border-[#c8f135] transition"
            >
              Back to Home
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}