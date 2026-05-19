import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black border-t border-white/10 text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-12 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">

          <div className="md:col-span-2">
            <h2 className="text-3xl md:text-4xl font-black mb-4 uppercase tracking-[0.1em]">
              Protein Cartel
            </h2>

            <p className="text-white/45 max-w-md leading-relaxed mb-6">
              High-protein meals built for disciplined eating. Clean rice bowls,
              protein salads, and performance-focused fuel made for everyday consistency.
            </p>

            <Link
              href="/products"
              className="inline-flex bg-white text-black px-6 py-3 rounded-xl font-bold hover:bg-neutral-200 transition"
            >
              Explore Menu
            </Link>
          </div>

          <div>
            <h3 className="text-sm uppercase tracking-[0.22em] text-white font-bold mb-5">
              Navigation
            </h3>

            <ul className="space-y-3 text-white/45">
              <li>
                <Link href="/" className="hover:text-white transition">
                  Home
                </Link>
              </li>

              <li>
                <Link href="/products" className="hover:text-white transition">
                  Menu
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

          <div>
            <h3 className="text-sm uppercase tracking-[0.22em] text-white font-bold mb-5">
              Contact
            </h3>

            <ul className="space-y-3 text-white/45">
              <li>proteincartelofficial@gmail.com</li>
              <li>+91 72088 68475</li>
              <li>Mumbai, India</li>
            </ul>

            <div className="flex gap-3 mt-6">
              {["IG", "X", "YT"].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-6 flex flex-col md:flex-row justify-between gap-4 text-sm text-white/35">
          <p>© 2026 Protein Cartel. All rights reserved.</p>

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