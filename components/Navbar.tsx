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
    { label: 'Menu', href: '/products' },
    { label: 'About', href: '/about' },
    {
      label: `Cart${cartCount > 0 ? ` (${cartCount})` : ''}`,
      href: '/cart',
    },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-black/90 backdrop-blur">
      <div className="max-w-7xl mx-auto px-5 md:px-6 py-4 flex items-center justify-between">
        <Link
          href="/"
          className="leading-none"
          onClick={() => setMenuOpen(false)}
        >
          <div className="text-xl md:text-3xl font-black tracking-[0.12em] uppercase text-white">
            Protein Cartel
          </div>
          <div className="hidden sm:block text-[10px] md:text-[11px] uppercase tracking-[0.28em] text-white/35 mt-1">
            High Protein Meals
          </div>
        </Link>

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
                    ? 'text-white'
                    : 'text-white/45 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Link
            href="/products"
            className="bg-white text-black px-5 py-2.5 rounded-xl font-bold hover:bg-neutral-200 transition"
          >
            Explore Menu
          </Link>
        </div>

        <button
          onClick={() => setMenuOpen((prev) => !prev)}
          className="md:hidden text-white text-3xl leading-none"
          aria-label="Toggle menu"
        >
          {menuOpen ? '×' : '☰'}
        </button>
      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-white/10 bg-black px-6 py-5">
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
                      ? 'text-white'
                      : 'text-white/50 hover:text-white'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}

            <Link
              href="/products"
              onClick={() => setMenuOpen(false)}
              className="bg-white text-black px-5 py-3 rounded-xl font-bold text-center hover:bg-neutral-200 transition"
            >
              Explore Menu
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}