'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/components/CartContext';

export default function Navbar() {
  const { cart } = useCart();
  const pathname = usePathname();

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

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
    <header className="sticky top-0 z-[100] w-full border-b border-white/10 bg-black">
      <input id="mobile-menu-toggle" type="checkbox" className="peer hidden" />

      <div className="max-w-7xl mx-auto px-5 md:px-6 py-4 flex items-center justify-between">
        <Link href="/">
          <div className="text-xl md:text-3xl font-black tracking-[0.12em] uppercase text-white">
            Protein Cartel
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-10 text-sm uppercase tracking-[0.2em]">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href === '/products' && pathname.startsWith('/product'));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`transition ${
                  isActive ? 'text-white' : 'text-white/45 hover:text-white'
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/products"
          className="hidden md:block bg-white text-black px-5 py-2.5 rounded-xl font-bold hover:bg-neutral-200 transition"
        >
          Explore Menu
        </Link>

        <label
          htmlFor="mobile-menu-toggle"
          className="md:hidden cursor-pointer text-white text-4xl leading-none select-none"
        >
          ☰
        </label>
      </div>

      <div className="hidden peer-checked:block md:hidden fixed inset-0 top-[73px] z-[99] bg-black px-6 py-8 border-t border-white/10">
        <nav className="flex flex-col gap-6 text-xl uppercase tracking-[0.18em]">
          {links.map((link) => {
            const isActive =
              pathname === link.href ||
              (link.href === '/products' && pathname.startsWith('/product'));

            return (
              <Link
                key={link.href}
                href={link.href}
                className={isActive ? 'text-white' : 'text-white/50'}
              >
                {link.label}
              </Link>
            );
          })}

          <Link
            href="/products"
            className="mt-6 bg-white text-black px-5 py-4 rounded-2xl font-black text-center"
          >
            Explore Menu
          </Link>
        </nav>
      </div>
    </header>
  );
}