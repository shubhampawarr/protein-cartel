'use client';

import { useEffect, useState } from 'react';
import { supabase } from '@/lib/supabase';

type Order = {
  id: string;
  customer_name: string;
  customer_email: string;
  total_amount: number;
  status: string;
  created_at: string;
};

type OrderItem = {
  id: string;
  order_id: string;
  product_name: string;
  quantity: number;
  price: number;
};

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [orderItems, setOrderItems] = useState<OrderItem[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      const { data: ordersData, error: ordersError } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      const { data: itemsData, error: itemsError } = await supabase
        .from('order_items')
        .select('*');

      if (ordersError) {
        console.error('Orders error:', ordersError.message);
      }

      if (itemsError) {
        console.error('Items error:', itemsError.message);
      }

      setOrders(ordersData || []);
      setOrderItems(itemsData || []);
      setLoading(false);
    };

    fetchOrders();
  }, []);

  const getItemsForOrder = (orderId: string) => {
    return orderItems.filter((item) => item.order_id === orderId);
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center">
        <h1 className="text-3xl font-black">
          Loading Orders...
        </h1>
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
            Orders
          </h1>
        </div>

        {orders.length === 0 ? (
          <div className="bg-[#111] border border-[#252525] rounded-3xl p-10 text-center">
            <h2 className="text-2xl font-bold mb-3">
              No Orders Yet
            </h2>

            <p className="text-gray-400">
              Orders will appear here after checkout.
            </p>
          </div>
        ) : (
          <div className="space-y-6">
            {orders.map((order) => {
              const items = getItemsForOrder(order.id);

              return (
                <div
                  key={order.id}
                  className="bg-[#111] border border-[#252525] rounded-3xl p-6"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5 mb-6">
                    <div>
                      <h2 className="text-2xl font-black mb-2">
                        {order.customer_name}
                      </h2>

                      <p className="text-gray-400 text-sm">
                        {order.customer_email}
                      </p>

                      <p className="text-gray-500 text-xs mt-2">
                        Order ID: {order.id}
                      </p>
                    </div>

                    <div className="text-left md:text-right">
                      <p className="text-3xl font-black text-[#c8f135]">
                        ₹{Number(order.total_amount).toFixed(2)}
                      </p>

                      <p className="text-sm text-gray-400 mt-2">
                        {new Date(order.created_at).toLocaleString()}
                      </p>

                      <div className="inline-flex mt-3 px-3 py-1 rounded-full bg-yellow-500/20 border border-yellow-500/30 text-yellow-300 text-xs font-bold uppercase">
                        {order.status}
                      </div>
                    </div>
                  </div>

                  <div className="border-t border-[#252525] pt-5">
                    <h3 className="text-lg font-bold mb-4">
                      Ordered Items
                    </h3>

                    <div className="space-y-3">
                      {items.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-center justify-between bg-[#0a0a0a] border border-[#252525] rounded-2xl px-4 py-3"
                        >
                          <div>
                            <p className="font-semibold">
                              {item.product_name}
                            </p>

                            <p className="text-sm text-gray-400">
                              Quantity: {item.quantity}
                            </p>
                          </div>

                          <p className="font-bold">
                            ₹{Number(item.price).toFixed(2)}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}

      </section>
    </main>
  );
}