"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import ProtectedRoute from "@/components/ProtectedRoute";
import Image from "next/image";
import { Trash2 } from "lucide-react";

interface CartItem {
  id: string;
  name: string;
  price: number;
  qty: number;
  image?: string;
}

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);

  // Ambil data cart dari localStorage
  useEffect(() => {
    const storedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCart(storedCart);
  }, []);

  const updateQty = (id: string, type: "inc" | "dec") => {
    const updated = cart.map((item) =>
      item.id === id
        ? {
            ...item,
            qty: type === "inc" ? item.qty + 1 : Math.max(1, item.qty - 1),
          }
        : item
    );
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const removeItem = (id: string) => {
    const updated = cart.filter((item) => item.id !== id);
    setCart(updated);
    localStorage.setItem("cart", JSON.stringify(updated));
  };

  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  return (
    <ProtectedRoute>
      <div className="max-w-md mx-auto pb-32 px-4 pt-4">

        <h1 className="text-xl font-bold mb-4">Keranjang</h1>

        {cart.length === 0 ? (
          <p className="text-gray-500 text-sm">Keranjang kamu kosong.</p>
        ) : (
          <div className="space-y-4">
            {cart.map((item) => (
              <div
                key={item.id}
                className="bg-white p-4 rounded-xl shadow-sm flex gap-3"
              >
                {/* FOTO PRODUK */}
                <div className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-100">
                  <Image
                    src={item.image || "/placeholder.png"}
                    alt={item.name}
                    fill
                    className="object-cover"
                  />
                </div>

                {/* INFO PRODUK */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h2 className="text-sm font-semibold leading-tight line-clamp-2">
                      {item.name}
                    </h2>
                    <p className="text-green-600 font-bold mt-1">
                      Rp {item.price.toLocaleString()}
                    </p>
                  </div>

                  {/* QTY */}
                  <div className="flex items-center gap-3 mt-2">
                    <button
                      onClick={() => updateQty(item.id, "dec")}
                      className="w-8 h-8 border rounded-lg flex items-center justify-center"
                    >
                      -
                    </button>

                    <span className="text-base font-semibold">{item.qty}</span>

                    <button
                      onClick={() => updateQty(item.id, "inc")}
                      className="w-8 h-8 border rounded-lg flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* HAPUS ITEM */}
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-red-500 hover:text-red-700"
                >
                  <Trash2 size={18} />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* CHECKOUT BAR */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 bg-white shadow-xl border-t">
          <div className="max-w-md mx-auto px-4 py-3 flex justify-between items-center">
            <div>
              <p className="text-xs text-gray-500">Total Harga</p>
              <p className="text-lg font-bold text-green-600">
                Rp {total.toLocaleString()}
              </p>
            </div>

            <button className="bg-green-600 text-white px-5 py-3 rounded-xl font-semibold hover:bg-green-700">
              Checkout
            </button>
          </div>
        </div>
      )}
    </ProtectedRoute>
  );
}
