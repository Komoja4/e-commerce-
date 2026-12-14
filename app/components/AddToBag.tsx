"use client";

import { useState } from "react";
import { Check, Plus } from "lucide-react";
import type { Product } from "@/lib/products";

export default function AddToBag({ product }: { product: Product }) {
  const [added, setAdded] = useState(false);
  function add() {
    const key = "goodthings-bag";
    const current = JSON.parse(localStorage.getItem(key) || "[]") as { productId: number; quantity: number }[];
    const line = current.find((item) => item.productId === product.id);
    if (line) line.quantity += 1;
    else current.push({ productId: product.id, quantity: 1 });
    localStorage.setItem(key, JSON.stringify(current));
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }
  return <button className="primary-button detail-add-button" onClick={add}>{added ? <>Added to your bag <Check size={17}/></> : <>Add to bag <Plus size={17}/></>} <span>${product.price.toFixed(2)}</span></button>;
}
