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

type CheckoutForm = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
};

export default function CheckoutPage() {
  const { cart } = useCart();
  const router = useRouter();

  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState<CheckoutForm>({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    pincode: "",
  });

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = subtotal > 0 ? 49 : 0;
  const total = subtotal + shipping;

  const handleInputChange = (field: keyof CheckoutForm, value: string) => {
    const numericOnlyFields: (keyof CheckoutForm)[] = ["phone", "pincode"];

    const cleanedValue = numericOnlyFields.includes(field)
      ? value.replace(/\D/g, "")
      : value;

    setFormData((prev) => ({
      ...prev,
      [field]: cleanedValue,
    }));

    if (error) setError("");
  };

  const showValidationError = (message: string) => {
    setError(message);
    window.alert(message);
  };

  const validateForm = () => {
    const requiredFields: {
      key: keyof CheckoutForm;
      label: string;
    }[] = [
      { key: "firstName", label: "First name" },
      { key: "lastName", label: "Last name" },
      { key: "email", label: "Email address" },
      { key: "phone", label: "Phone number" },
      { key: "address", label: "Full address" },
      { key: "city", label: "City" },
      { key: "pincode", label: "Pincode" },
    ];

    const missingField = requiredFields.find(
      (field) => !formData[field.key].trim()
    );

    if (missingField) {
      showValidationError(`${missingField.label} is required.`);
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

    if (!emailRegex.test(formData.email.trim())) {
      showValidationError("Please enter a valid email like name@domain.com.");
      return false;
    }

    const phoneRegex = /^[6-9]\d{9}$/;

    if (!phoneRegex.test(formData.phone.trim())) {
      showValidationError("Please enter a valid 10-digit Indian phone number.");
      return false;
    }

    if (formData.pincode.trim().length !== 6) {
      showValidationError("Please enter a valid 6-digit pincode.");
      return false;
    }

    return true;
  };

  const saveOrderAndRedirect = async (method: string) => {
    try {
      setIsProcessing(true);
      setError("");

      const localOrder = {
        orderId: `PC-${Date.now()}`,
        customer: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          phone: formData.phone,
          address: formData.address,
          city: formData.city,
          pincode: formData.pincode,
        },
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

      const response = await fetch("/api/checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          customerName: `${formData.firstName} ${formData.lastName}`,
          customerEmail: formData.email,
          items: cart.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            quantity: item.quantity,
          })),
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        setError(result.message || "Failed to save order. Please try again.");
        return;
      }

      localStorage.setItem(
        "lastOrder",
        JSON.stringify({
          ...localOrder,
          supabaseOrderId: result.orderId,
        })
      );

      localStorage.removeItem("cart");

      router.push("/order-success");
    } catch (error) {
      console.error(error);
      setError("Something went wrong while saving your order.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handlePayment = async () => {
    if (!validateForm()) return;

    if (paymentMethod === "cod") {
      await saveOrderAndRedirect("Cash on Delivery");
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
        setError("Failed to create payment order. Please try again.");
        return;
      }

      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
        amount: order.amount,
        currency: order.currency,
        name: "Protein Cartel",
        description: "Protein Cartel Order",
        order_id: order.id,

        handler: async function () {
          await saveOrderAndRedirect("Online Payment");
        },

        prefill: {
          name: `${formData.firstName} ${formData.lastName}`,
          email: formData.email,
          contact: formData.phone,
        },

        theme: {
          color: "#000000",
        },
      };

      const razorpay = new window.Razorpay(options);
      razorpay.open();
    } catch (error) {
      console.error(error);
      setError("Something went wrong while starting payment.");
    } finally {
      setIsProcessing(false);
    }
  };

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-black text-white px-5 py-20">
        <div className="max-w-3xl mx-auto text-center bg-[#0b0b0b] border border-white/10 rounded-3xl p-8 md:p-12">
          <p className="text-white/45 uppercase tracking-[0.24em] text-xs font-semibold mb-4">
            Checkout
          </p>

          <h1 className="text-4xl md:text-6xl font-black uppercase tracking-[-0.04em] mb-5">
            Your cart is empty
          </h1>

          <p className="text-white/45 mb-8">
            Add meals before checkout.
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
    <>
      <Script src="https://checkout.razorpay.com/v1/checkout.js" />

      <main className="min-h-screen bg-black text-white">
        <section className="px-5 md:px-12 py-12 md:py-16 border-b border-white/10">
          <div className="max-w-7xl mx-auto">
            <p className="text-white/50 uppercase tracking-[0.25em] text-xs font-semibold mb-4">
              Checkout
            </p>

            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
              <div>
                <h1 className="text-5xl md:text-7xl font-black uppercase tracking-[-0.05em] leading-[0.9]">
                  Complete
                  <br />
                  Your Order
                </h1>

                <p className="mt-5 max-w-2xl text-white/45 leading-relaxed">
                  Enter your delivery details and confirm your Protein Cartel meal order.
                </p>
              </div>

              <Link
                href="/cart"
                className="w-fit border border-white/10 px-6 py-3 rounded-2xl text-sm font-bold uppercase tracking-[0.12em] text-white/70 hover:text-white hover:border-white/40 transition"
              >
                Back to Cart
              </Link>
            </div>
          </div>
        </section>

        <section className="px-5 md:px-12 py-10 md:py-14">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_390px] gap-8">
            <form className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6 md:p-8 space-y-8">
              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-white/35 mb-3">
                  Step 01
                </p>

                <h2 className="text-3xl font-black uppercase tracking-[-0.03em] mb-6">
                  Delivery Details
                </h2>

                {error && (
                  <div className="mb-6 rounded-2xl border border-white/20 bg-white/10 px-4 py-4 text-sm text-white">
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    value={formData.firstName}
                    onChange={(e) => handleInputChange("firstName", e.target.value)}
                    className="bg-black border border-white/10 rounded-2xl px-4 py-4 outline-none focus:border-white/60 transition"
                    placeholder="First name"
                  />

                  <input
                    value={formData.lastName}
                    onChange={(e) => handleInputChange("lastName", e.target.value)}
                    className="bg-black border border-white/10 rounded-2xl px-4 py-4 outline-none focus:border-white/60 transition"
                    placeholder="Last name"
                  />

                  <input
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="md:col-span-2 bg-black border border-white/10 rounded-2xl px-4 py-4 outline-none focus:border-white/60 transition"
                    placeholder="Email address"
                  />

                  <input
                    value={formData.phone}
                    onChange={(e) => handleInputChange("phone", e.target.value)}
                    maxLength={10}
                    className="md:col-span-2 bg-black border border-white/10 rounded-2xl px-4 py-4 outline-none focus:border-white/60 transition"
                    placeholder="10-digit phone number"
                  />

                  <input
                    value={formData.address}
                    onChange={(e) => handleInputChange("address", e.target.value)}
                    className="md:col-span-2 bg-black border border-white/10 rounded-2xl px-4 py-4 outline-none focus:border-white/60 transition"
                    placeholder="Full delivery address"
                  />

                  <input
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="bg-black border border-white/10 rounded-2xl px-4 py-4 outline-none focus:border-white/60 transition"
                    placeholder="City"
                  />

                  <input
                    value={formData.pincode}
                    onChange={(e) => handleInputChange("pincode", e.target.value)}
                    maxLength={6}
                    className="bg-black border border-white/10 rounded-2xl px-4 py-4 outline-none focus:border-white/60 transition"
                    placeholder="Pincode"
                  />
                </div>
              </div>

              <div>
                <p className="text-xs uppercase tracking-[0.22em] text-white/35 mb-3">
                  Step 02
                </p>

                <h2 className="text-3xl font-black uppercase tracking-[-0.03em] mb-6">
                  Payment Method
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <label
                    className={`rounded-2xl p-5 bg-black cursor-pointer border transition ${
                      paymentMethod === "cod"
                        ? "border-white"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="mr-3"
                    />
                    <span className="font-bold">Cash on Delivery</span>
                    <p className="text-sm text-white/40 mt-2">
                      Pay when your meal order arrives.
                    </p>
                  </label>

                  <label
                    className={`rounded-2xl p-5 bg-black cursor-pointer border transition ${
                      paymentMethod === "online"
                        ? "border-white"
                        : "border-white/10 hover:border-white/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === "online"}
                      onChange={() => setPaymentMethod("online")}
                      className="mr-3"
                    />
                    <span className="font-bold">Online Payment</span>
                    <p className="text-sm text-white/40 mt-2">
                      Razorpay integration will process online payments.
                    </p>
                  </label>
                </div>
              </div>

              <button
                type="button"
                onClick={handlePayment}
                disabled={isProcessing}
                className="w-full bg-white text-black py-4 rounded-2xl font-black hover:bg-neutral-200 transition disabled:opacity-60 uppercase tracking-[0.08em]"
              >
                {isProcessing
                  ? "Processing Order..."
                  : `Place Order ₹${total.toFixed(2)}`}
              </button>
            </form>

            <aside className="bg-[#0b0b0b] border border-white/10 rounded-3xl p-6 h-fit sticky top-24">
              <p className="text-xs uppercase tracking-[0.2em] text-white/35 mb-3">
                Order Summary
              </p>

              <h2 className="text-3xl font-black uppercase tracking-[-0.03em] mb-6">
                Your Meals
              </h2>

              <div className="space-y-4 mb-6">
                {cart.map((item) => (
                  <div key={item.id} className="flex justify-between gap-4 text-sm">
                    <span className="text-white/60">
                      {item.name} × {item.quantity}
                    </span>

                    <span className="font-bold">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-white/10 pt-5 space-y-4 text-white/60">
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

              <div className="mt-6 rounded-2xl border border-white/10 bg-black p-4">
                <p className="text-sm text-white/45 leading-relaxed">
                  Orders are prepared fresh and confirmed after checkout.
                </p>
              </div>
            </aside>
          </div>
        </section>
      </main>
    </>
  );
}