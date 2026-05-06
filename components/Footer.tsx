import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#050505] border-t border-[#252525] text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          
          {/* Brand */}
          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Apex Nutrition
            </h2>

            <p className="text-gray-400 max-w-md leading-relaxed mb-6">
              Premium performance nutrition built for athletes, lifters, and
              everyday high-performers. Clean fuel. Stronger results.
            </p>

            <Link
              href="/products"
              className="inline-flex bg-[#c8f135] text-black px-6 py-3 rounded-xl font-bold hover:bg-[#a8cc1a] transition"
            >
              Shop Products
            </Link>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-sm uppercase tracking-[0.22em] text-[#c8f135] font-bold mb-5">
              Explore
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition">
                  About
                </Link>
              </li>
              <li>
                <Link href="/cart" className="hover:text-white transition">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm uppercase tracking-[0.22em] text-[#c8f135] font-bold mb-5">
              Contact
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>support@apexnutrition.com</li>
              <li>+91 98765 43210</li>
              <li>Mumbai, India</li>
            </ul>

            <div className="flex gap-3 mt-6">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#111] border border-[#252525] flex items-center justify-center hover:bg-[#c8f135] hover:text-black transition"
              >
                IG
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#111] border border-[#252525] flex items-center justify-center hover:bg-[#c8f135] hover:text-black transition"
              >
                X
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-[#111] border border-[#252525] flex items-center justify-center hover:bg-[#c8f135] hover:text-black transition"
              >
                YT
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-[#252525] mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4 text-sm text-gray-500">
          <p>© 2026 Apex Nutrition. All rights reserved.</p>

          <div className="flex gap-5">
            <a href="#" className="hover:text-white transition">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition">
              Terms
            </a>
            <a href="#" className="hover:text-white transition">
              Shipping
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}