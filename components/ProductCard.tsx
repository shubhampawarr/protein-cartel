'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { useCart } from '@/components/CartContext';

type ProductCardProps = {
  id: string;
  name: string;
  price: number;
  image: string;
  stock?: number;
  calories?: number;
  protein?: number;
};

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  image,
  stock = 0,
  calories,
  protein,
}) => {
  const { addToCart, cart, updateQuantity, removeFromCart } = useCart();

  const cartItem = cart.find((item) => item.id === id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const isOutOfStock = stock <= 0;
  const hasReachedStockLimit = quantity >= stock;

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
  }).format(price);

  return (
    <div className="group bg-[#0b0b0b] rounded-3xl overflow-hidden border border-white/10 hover:border-white/30 transition-all duration-300">
      <Link
        href={`/product/${id}`}
        className="block relative w-full h-56 sm:h-64 bg-white/5 overflow-hidden"
      >
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover group-hover:scale-105 transition-all duration-500"
        />

        <div className="absolute left-4 top-4 rounded-full bg-black/70 border border-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-white backdrop-blur">
          Protein Meal
        </div>

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/75 flex items-center justify-center">
            <span className="bg-white text-black text-xs font-black px-4 py-2 rounded-full uppercase tracking-[0.12em]">
              Sold Out
            </span>
          </div>
        )}
      </Link>

      <div className="p-5 flex flex-col gap-3">
        <div>
          <Link href={`/product/${id}`}>
            <h3 className="text-xl font-black uppercase leading-tight tracking-[-0.03em] text-white hover:text-white/70 transition-colors min-h-[52px]">
              {name}
            </h3>
          </Link>

          <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/35">
            Clean fuel · High protein
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-[11px] uppercase tracking-[0.08em]">
          {protein !== undefined && (
            <span className="bg-white text-black px-3 py-1 rounded-full font-black">
              {protein}g Protein
            </span>
          )}

          {calories !== undefined && (
            <span className="border border-white/15 px-3 py-1 rounded-full text-white/60">
              {calories} kcal
            </span>
          )}
        </div>

        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <p className="text-2xl font-black text-white">
            {formattedPrice}
          </p>

          <p
            className={`text-xs font-semibold uppercase tracking-[0.12em] ${
              isOutOfStock ? 'text-white/30' : 'text-white/45'
            }`}
          >
            {isOutOfStock ? 'Sold out' : `${stock} left`}
          </p>
        </div>

        {isOutOfStock ? (
          <button
            disabled
            className="mt-1 w-full bg-white/10 text-white/35 py-3 rounded-2xl text-sm font-black cursor-not-allowed uppercase tracking-[0.08em]"
          >
            Sold Out
          </button>
        ) : quantity === 0 ? (
          <button
            onClick={() => addToCart({ id, name, price, image, stock })}
            className="mt-1 w-full bg-white text-black py-3 rounded-2xl text-sm font-black hover:bg-neutral-200 transition active:scale-95 uppercase tracking-[0.08em]"
          >
            Add Meal
          </button>
        ) : (
          <div className="mt-1 flex items-center justify-between bg-black border border-white/10 rounded-2xl px-4 py-2">
            <button
              onClick={() => {
                if (quantity === 1) {
                  removeFromCart(id);
                } else {
                  updateQuantity(id, quantity - 1);
                }
              }}
              className="text-2xl hover:text-white/60 transition"
            >
              -
            </button>

            <span className="font-black text-base">
              {quantity}
            </span>

            <button
              onClick={() => {
                if (hasReachedStockLimit) return;
                updateQuantity(id, quantity + 1);
              }}
              disabled={hasReachedStockLimit}
              className={`text-2xl transition ${
                hasReachedStockLimit
                  ? 'text-white/20 cursor-not-allowed'
                  : 'hover:text-white/60'
              }`}
            >
              +
            </button>
          </div>
        )}

        {quantity > 0 && hasReachedStockLimit && (
          <p className="text-xs text-white/35">
            Max available quantity reached
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;