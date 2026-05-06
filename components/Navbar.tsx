'use client';

import Link from 'next/link';
import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { useCart } from '@/components/CartContext';

export default function Navbar() {
  const { cart } = useCart();
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const links = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products' },
    { label: 'About', href: '/about' },
    {
      label: `Cart${cartCount > 0 ? ` (${cartCount})` : ''}`,
      href: '/cart',
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#252525] bg-[#0a0a0a]/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl md:text-3xl font-black tracking-wide text-white"
          onClick={() => setMenuOpen(false)}
        >
          Apex Nutrition
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em]">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href === '/products' &&
                pathname.startsWith('/product'));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${
                  isActive
                    ? 'text-[#c8f135]'
                    : 'text-[#888] hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <Link
            href="/products"
            className="bg-[#c8f135] text-black px-5 py-2.5 rounded-xl font-semibold hover:bg-[#a8cc1a] transition"
          >
            View Products
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden text-white text-3xl leading-none"
          aria-label="Toggle menu"
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden border-t border-[#252525] bg-[#0a0a0a] px-6 py-5">
          <nav className="flex flex-col gap-5 text-sm uppercase tracking-[0.2em]">
            {links.map((link) => {
              const isActive =
                pathname === link.href ||
                (link.href === '/products' &&
                  pathname.startsWith('/product'));

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className={`transition ${
                    isActive
                      ? 'text-[#c8f135]'
                      : 'text-[#aaa] hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/products"
              onClick={() => setMenuOpen(false)}
              className="bg-[#c8f135] text-black px-5 py-3 rounded-xl font-bold text-center hover:bg-[#a8cc1a] transition"
            >
              View Products
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}