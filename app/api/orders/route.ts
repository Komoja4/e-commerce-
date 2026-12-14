import { NextResponse } from "next/server";
import { products } from "@/lib/products";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { items, customer } = body as {
      items?: { productId: number; quantity: number }[];
      customer?: { name?: string; email?: string };
    };
    if (!customer?.name?.trim() || !customer.email?.includes("@") || !items?.length) {
      return NextResponse.json({ error: "Add your name, a valid email, and at least one item." }, { status: 400 });
    }
    const orderItems = items.map((item) => {
      const product = products.find((entry) => entry.id === item.productId);
      if (!product || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 20) return null;
      return { productId: product.id, name: product.name, quantity: item.quantity, unitPrice: product.price };
    });
    if (orderItems.some((item) => item === null)) {
      return NextResponse.json({ error: "One or more items could not be verified." }, { status: 400 });
    }
    const total = orderItems.reduce((sum, item) => sum + item!.quantity * item!.unitPrice, 0);
    return NextResponse.json({ orderId: `ST-${Date.now().toString().slice(-7)}`, status: "confirmed", total, items: orderItems }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "We couldn't process that order." }, { status: 400 });
  }
}
