'use client';

import Link from "next/link";
import Script from "next/script";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/components/CartContext";

declare global {
  interface Window {
    Razorpay: any;
  }
}

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("online");

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + shipping;

  const saveOrderAndRedirect = (method: string) => {
    const order = {
      orderId: `APEX-${Date.now()}`,
      items: cart.map((item) => ({
        id: item.id,
        name: item.name,
        price: item.price,
        quantity: item.quantity,
      })),
      subtotal,
      shipping,
      total,
      paymentMethod: method,
    };

    localStorage.setItem("lastOrder", JSON.stringify(order));
    localStorage.removeItem("cart");

    router.push("/order-success");
  };

  const handlePayment = async () => {
    if (paymentMethod === "cod") {
      saveOrderAndRedirect("Cash on Delivery");
      return;
    }

    try {
      setIsProcessing(true);

      const response = await fetch("/api/razorpay/create-order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ amount: total }),
      });

      const order = await response.json();

      if (!response.ok) {
        alert("Failed to create order.");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Apex Nutrition",
        description: "Protein Store Order",
        order_id: order.id,

        handler: function () {
          saveOrderAndRedirect("Online Payment");
        },

        prefill: {
          name: "Demo Customer",
          email: "customer@example.com",
          contact: "9999999999",
        },

        theme: {
          color: "#c8f135",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error(error);
      alert("Something went wrong while starting payment.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] text-white px-6 py-20">
        <div className="max-w-3xl mx-auto text-center bg-[#111] border border-[#252525] rounded-3xl p-10">
          <h1 className="text-4xl font-black mb-4">
            Your cart is empty
          </h1>

          <p className="text-gray-400 mb-8">
            Add products before checkout.
          </p>

          <Link
            href="/products"
            className="inline-flex bg-[#c8f135] text-black px-8 py-4 rounded-2xl font-bold hover:bg-[#a8cc1a] transition"
          >
            Shop Products
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <main className="min-h-screen bg-[#0a0a0a] text-white px-5 py-12">
        <section className="max-w-7xl mx-auto">
          <div className="mb-10">
            <p className="text-[#c8f135] uppercase tracking-[0.22em] text-xs font-semibold mb-3">
              Checkout
            </p>

            <h1 className="text-4xl md:text-6xl font-black">
              Complete your order
            </h1>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-8">
            <form className="bg-[#111] border border-[#252525] rounded-3xl p-6 md:p-8 space-y-6">
              <div>
                <h2 className="text-2xl font-black mb-5">
                  Delivery Details
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    className="bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 outline-none focus:border-[#c8f135]"
                    placeholder="First name"
                  />

                  <input
                    className="bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 outline-none focus:border-[#c8f135]"
                    placeholder="Last name"
                  />

                  <input
                    className="md:col-span-2 bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 outline-none focus:border-[#c8f135]"
                    placeholder="Email address"
                  />

                  <input
                    className="md:col-span-2 bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 outline-none focus:border-[#c8f135]"
                    placeholder="Phone number"
                  />

                  <input
                    className="md:col-span-2 bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 outline-none focus:border-[#c8f135]"
                    placeholder="Full address"
                  />

                  <input
                    className="bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 outline-none focus:border-[#c8f135]"
                    placeholder="City"
                  />

                  <input
                    className="bg-[#0a0a0a] border border-[#252525] rounded-xl px-4 py-3 outline-none focus:border-[#c8f135]"
                    placeholder="Pincode"
                  />
                </div>
              </div>

              <div>
                <h2 className="text-2xl font-black mb-5">
                  Payment Method
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label
                    className={`rounded-xl p-4 bg-[#0a0a0a] cursor-pointer border transition ${
                      paymentMethod === "online"
                        ? "border-[#c8f135]"
                        : "border-[#252525]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "online"}
                      onChange={() => setPaymentMethod("online")}
                      className="mr-3"
                    />
                    Online Payment
                  </label>

                  <label
                    className={`rounded-xl p-4 bg-[#0a0a0a] cursor-pointer border transition ${
                      paymentMethod === "cod"
                        ? "border-[#c8f135]"
                        : "border-[#252525]"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="mr-3"
                    />
                    Cash on Delivery
                  </label>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full bg-[#c8f135] text-black py-4 rounded-2xl font-black hover:bg-[#a8cc1a] transition disabled:opacity-60"
              >
                {isProcessing
                  ? "Opening Payment..."
                  : `Place Order ₹${total.toFixed(2)}`}
              </button>
            </form>

            <aside className="bg-[#111] border border-[#252525] rounded-3xl p-6 h-fit sticky top-24">
              <h2 className="text-2xl font-black mb-6">
                Order Summary
              </h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between gap-4 text-sm"
                  >
                    <span className="text-gray-300">
                      {item.name} × {item.quantity}
                    </span>

                    <span>
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-[#252525] pt-4 space-y-4 text-gray-300">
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
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}