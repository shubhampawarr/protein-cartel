import type { Metadata } from "next";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingCart from '@/components/FloatingCart';

export const metadata: Metadata = {
  title: "Protein Cartel — Performance Nutrition",
  description:
    "Protein Cartel delivers high-performance protein bars, shakes, and snacks for serious training and everyday discipline.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-black text-white">
        <CartProvider>
          <Navbar />
          <FloatingCart />
          <main>{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}