'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCart } from '@/components/CartContext';

export default function FloatingCart() {
  const { cart } = useCart();
  const pathname = usePathname();

  const hiddenRoutes = ['/cart', '/checkout'];

  if (hiddenRoutes.includes(pathname)) {
    return null;
  }

  const itemCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  if (itemCount === 0) {
    return null;
  }

  return (
    <div className="fixed bottom-4 left-4 right-4 z-[40] md:hidden">
      <Link
        href="/cart"
        className="flex items-center justify-between rounded-2xl border border-white/10 bg-white px-5 py-4 text-black shadow-2xl"
      >
        <div className="flex flex-col">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-black/60">
            {itemCount} item{itemCount > 1 ? 's' : ''} added
          </span>

          <span className="text-lg font-black">
            View Cart
          </span>
        </div>

        <div className="text-right">
          <p className="text-xs uppercase tracking-[0.14em] text-black/50">
            Total
          </p>

          <p className="text-xl font-black">
            ₹{total}
          </p>
        </div>
      </Link>
    </div>
  );
}