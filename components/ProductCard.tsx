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
};

const ProductCard: React.FC<ProductCardProps> = ({
  id,
  name,
  price,
  image,
  stock = 0,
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
    <div className="group bg-[#111] rounded-xl overflow-hidden border border-[#252525] hover:border-[#3a3a3a] transition-all duration-300">
      <Link
        href={`/product/${id}`}
        className="block relative w-full h-44 bg-white overflow-hidden"
      >
        <Image
          src={image}
          alt={name}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />

        {isOutOfStock && (
          <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-2 rounded-full">
              Out of Stock
            </span>
          </div>
        )}
      </Link>

      <div className="p-3 flex flex-col gap-2">
        <Link href={`/product/${id}`}>
          <h3 className="text-sm md:text-base font-semibold text-[#f4f4f0] line-clamp-2 hover:text-[#c8f135] transition-colors min-h-[42px]">
            {name}
          </h3>
        </Link>

        <p className="text-base md:text-lg font-bold text-white">
          {formattedPrice}
        </p>

        <p
          className={`text-xs font-semibold ${
            isOutOfStock ? 'text-red-400' : 'text-gray-400'
          }`}
        >
          {isOutOfStock ? 'Out of stock' : `${stock} in stock`}
        </p>

        {isOutOfStock ? (
          <button
            disabled
            className="mt-1 w-full bg-gray-700 text-gray-300 py-2 rounded-lg text-sm font-bold cursor-not-allowed"
          >
            Out of Stock
          </button>
        ) : quantity === 0 ? (
          <button
            onClick={() => addToCart({ id, name, price, image, stock })}
            className="mt-1 w-full bg-[#c8f135] text-black py-2 rounded-lg text-sm font-bold hover:bg-[#a8cc1a] transition active:scale-95"
          >
            Add to Cart
          </button>
        ) : (
          <div className="mt-1 flex items-center justify-between bg-[#1a1a1a] border border-[#252525] rounded-lg px-3 py-1.5">
            <button
              onClick={() => {
                if (quantity === 1) {
                  removeFromCart(id);
                } else {
                  updateQuantity(id, quantity - 1);
                }
              }}
              className="text-xl hover:text-[#c8f135] transition"
            >
              -
            </button>

            <span className="font-bold text-base">
              {quantity}
            </span>

            <button
              onClick={() => {
                if (hasReachedStockLimit) return;
                updateQuantity(id, quantity + 1);
              }}
              disabled={hasReachedStockLimit}
              className={`text-xl transition ${
                hasReachedStockLimit
                  ? 'text-gray-600 cursor-not-allowed'
                  : 'hover:text-[#c8f135]'
              }`}
            >
              +
            </button>
          </div>
        )}

        {quantity > 0 && hasReachedStockLimit && (
          <p className="text-xs text-yellow-400">
            Max stock reached
          </p>
        )}
      </div>
    </div>
  );
};

export default ProductCard;