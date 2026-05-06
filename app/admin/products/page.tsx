'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Product = {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  category: string;
  description: string;
  stock: number;
  is_available: boolean;
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState<string | null>(null);

  const fetchProducts = async () => {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('created_at', { ascending: true });

    if (error) {
      console.error('Products error:', error.message);
    } else {
      setProducts(data || []);
    }

    setLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const updateProduct = async (
    id: string,
    updates: Partial<Product>
  ) => {
    setSavingId(id);

    const { error } = await supabase
      .from('products')
      .update(updates)
      .eq('id', id);

    if (error) {
      alert(error.message);
    } else {
      setProducts((prev) =>
        prev.map((product) =>
          product.id === id ? { ...product, ...updates } : product
        )
      );
    }

    setSavingId(null);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
        <h1 className="text-3xl font-black">Loading Products...</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white px-5 py-10">
      <section className="max-w-7xl mx-auto">
        <div className="mb-10">
          <p className="text-[#c8f135] uppercase tracking-[0.22em] text-xs font-semibold mb-3">
            Admin Dashboard
          </p>

          <h1 className="text-4xl md:text-6xl font-black">
            Product Inventory
          </h1>
        </div>

        <div className="bg-[#111] border border-[#252525] rounded-3xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left min-w-[900px]">
              <thead className="bg-[#0a0a0a] border-b border-[#252525]">
                <tr>
                  <th className="px-5 py-4 text-sm text-gray-400">Product</th>
                  <th className="px-5 py-4 text-sm text-gray-400">Category</th>
                  <th className="px-5 py-4 text-sm text-gray-400">Price</th>
                  <th className="px-5 py-4 text-sm text-gray-400">Stock</th>
                  <th className="px-5 py-4 text-sm text-gray-400">Status</th>
                  <th className="px-5 py-4 text-sm text-gray-400">Actions</th>
                </tr>
              </thead>

              <tbody>
                {products.map((product) => {
                  const isLowStock = product.stock > 0 && product.stock <= 5;
                  const isOutOfStock = product.stock <= 0;

                  return (
                    <tr
                      key={product.id}
                      className="border-b border-[#252525] last:border-b-0"
                    >
                      <td className="px-5 py-5">
                        <div>
                          <p className="font-bold">{product.name}</p>
                          <p className="text-xs text-gray-500">
                            {product.slug}
                          </p>
                        </div>
                      </td>

                      <td className="px-5 py-5 text-gray-300">
                        {product.category}
                      </td>

                      <td className="px-5 py-5">
                        <input
                          type="number"
                          value={product.price}
                          onChange={(e) =>
                            setProducts((prev) =>
                              prev.map((item) =>
                                item.id === product.id
                                  ? {
                                      ...item,
                                      price: Number(e.target.value),
                                    }
                                  : item
                              )
                            )
                          }
                          className="w-28 bg-[#0a0a0a] border border-[#252525] rounded-xl px-3 py-2 outline-none focus:border-[#c8f135]"
                        />
                      </td>

                      <td className="px-5 py-5">
                        <input
                          type="number"
                          value={product.stock}
                          onChange={(e) =>
                            setProducts((prev) =>
                              prev.map((item) =>
                                item.id === product.id
                                  ? {
                                      ...item,
                                      stock: Number(e.target.value),
                                      is_available: Number(e.target.value) > 0,
                                    }
                                  : item
                              )
                            )
                          }
                          className="w-24 bg-[#0a0a0a] border border-[#252525] rounded-xl px-3 py-2 outline-none focus:border-[#c8f135]"
                        />

                        {isOutOfStock && (
                          <p className="text-xs text-red-400 mt-2">
                            Out of stock
                          </p>
                        )}

                        {isLowStock && (
                          <p className="text-xs text-yellow-400 mt-2">
                            Low stock
                          </p>
                        )}
                      </td>

                      <td className="px-5 py-5">
                        <button
                          onClick={() =>
                            updateProduct(product.id, {
                              is_available: !product.is_available,
                            })
                          }
                          className={`px-4 py-2 rounded-xl text-xs font-bold ${
                            product.is_available
                              ? 'bg-green-500/20 text-green-300 border border-green-500/30'
                              : 'bg-red-500/20 text-red-300 border border-red-500/30'
                          }`}
                        >
                          {product.is_available ? 'Available' : 'Unavailable'}
                        </button>
                      </td>

                      <td className="px-5 py-5">
                        <button
                          onClick={() =>
                            updateProduct(product.id, {
                              price: product.price,
                              stock: product.stock,
                              is_available:
                                product.stock > 0 && product.is_available,
                            })
                          }
                          disabled={savingId === product.id}
                          className="bg-[#c8f135] text-black px-5 py-2 rounded-xl font-black hover:bg-[#a8cc1a] transition disabled:opacity-60"
                        >
                          {savingId === product.id ? 'Saving...' : 'Save'}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}