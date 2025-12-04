"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import { ShoppingCart } from "lucide-react";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category?: string;
  description?: string;
}

export default function ProductDetailPage() {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);

  // LOAD PRODUK DARI SUPABASE
  useEffect(() => {
    async function loadProduct() {
      const { data } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      setProduct(data);
    }
    loadProduct();
  }, [id]);

  // Jika data belum ada
  if (!product) {
    return (
      <div className="text-center py-20 text-gray-500">Loading product...</div>
    );
  }

  const addToCart = () => {
    const oldCart = JSON.parse(localStorage.getItem("cart") || "[]");

    const newCart = [...oldCart, { ...product, qty: 1 }];
    localStorage.setItem("cart", JSON.stringify(newCart));

    alert("Produk ditambahkan ke keranjang!");
  };

  return (
    <div className="max-w-md mx-auto pb-24">
      {/* IMAGE SECTION */}
      <div className="relative w-full h-80 bg-gray-100 rounded-lg overflow-hidden">
        <Image
          src={product.image}
          alt={product.name}
          fill
          className="object-cover"
        />
      </div>

      {/* TITLE & PRICE */}
      <div className="p-4">
        <h1 className="text-xl font-bold">{product.name}</h1>

        <div className="mt-2 flex items-center gap-3">
          <p className="text-green-600 text-2xl font-extrabold">
            Rp {product.price.toLocaleString()}
          </p>

          {/* Contoh harga coret opsional */}
          <p className="text-gray-400 line-through text-sm">
            Rp {(product.price * 1.2).toLocaleString()}
          </p>

          <span className="text-red-500 text-sm font-semibold">
            20% OFF
          </span>
        </div>

        {/* Category */}
        {product.category && (
          <p className="mt-1 text-gray-500 text-sm">
            Kategori: {product.category}
          </p>
        )}
      </div>

      {/* DESCRIPTION */}
      <div className="bg-white p-4 mt-3 rounded-xl shadow-sm">
        <h2 className="font-semibold mb-2">Deskripsi Produk</h2>
        <p className="text-sm text-gray-600 leading-relaxed whitespace-pre-line">
          {product.description || "Tidak ada deskripsi."}
        </p>
      </div>

      {/* PRODUCT DETAILS */}
      <div className="bg-white p-4 mt-3 rounded-xl shadow-sm">
        <h2 className="font-semibold mb-2">Detail Produk</h2>

        <div className="text-sm text-gray-700 space-y-2">
          <p>
            <strong>ID Produk:</strong> {product.id}
          </p>
          <p>
            <strong>Kategori:</strong> {product.category || "Tidak ada kategori"}
          </p>
          <p>
            <strong>Berat:</strong> ± 500gr
          </p>
          <p>
            <strong>Kondisi:</strong> Baru
          </p>
        </div>
      </div>

      {/* ADD TO CART (STICKY) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-xl">
        <div className="max-w-md mx-auto flex items-center justify-between px-4 py-3">
          <div>
            <p className="text-xs text-gray-500">Harga</p>
            <p className="text-lg font-bold text-green-600">
              Rp {product.price.toLocaleString()}
            </p>
          </div>

          <button
            onClick={addToCart}
            className="bg-green-600 text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:bg-green-700"
          >
            <ShoppingCart size={20} />
            Tambah ke Keranjang
          </button>
        </div>
      </div>
    </div>
  );
}
