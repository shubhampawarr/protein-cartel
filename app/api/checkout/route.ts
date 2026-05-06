import { NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

type CheckoutItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const {
      customerName,
      customerEmail,
      items,
    }: {
      customerName: string;
      customerEmail: string;
      items: CheckoutItem[];
    } = body;

    if (!customerName || !customerEmail || !items || items.length === 0) {
      return NextResponse.json(
        { success: false, message: 'Missing checkout details' },
        { status: 400 }
      );
    }

    const totalAmount = items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );

    const { data: order, error: orderError } = await supabase
      .from('orders')
      .insert({
        customer_name: customerName,
        customer_email: customerEmail,
        total_amount: totalAmount,
        status: 'pending',
      })
      .select()
      .single();

    if (orderError) {
      return NextResponse.json(
        { success: false, message: orderError.message },
        { status: 500 }
      );
    }

    const orderItems = items.map((item) => ({
      order_id: order.id,
      product_id: item.id,
      product_name: item.name,
      quantity: item.quantity,
      price: item.price,
    }));

    const { error: itemsError } = await supabase
      .from('order_items')
      .insert(orderItems);

    if (itemsError) {
      return NextResponse.json(
        { success: false, message: itemsError.message },
        { status: 500 }
      );
    }

    for (const item of items) {
      const { data: product, error: productError } = await supabase
        .from('products')
        .select('stock')
        .eq('id', item.id)
        .single();

      if (productError || !product) {
        return NextResponse.json(
          { success: false, message: `Product not found: ${item.name}` },
          { status: 404 }
        );
      }

      if (product.stock < item.quantity) {
        return NextResponse.json(
          { success: false, message: `Not enough stock for ${item.name}` },
          { status: 400 }
        );
      }

      const newStock = product.stock - item.quantity;

      const { error: stockError } = await supabase
        .from('products')
        .update({
          stock: newStock,
          is_available: newStock > 0,
        })
        .eq('id', item.id);

      if (stockError) {
        return NextResponse.json(
          { success: false, message: stockError.message },
          { status: 500 }
        );
      }
    }

    return NextResponse.json({
      success: true,
      message: 'Order placed successfully',
      orderId: order.id,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: 'Checkout failed' },
      { status: 500 }
    );
  }
}