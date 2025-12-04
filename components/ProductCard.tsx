"use client";

import Link from "next/link";
import Image from "next/image";

interface ProductCardProps {
  id: string;
  name: string;
  price?: number;     // dibuat optional agar tidak crash
  image: string;
  category?: string;
}

export default function ProductCard({
  id,
  name,
  price = 0,          // fallback agar tidak undefined
  image,
  category,
}: ProductCardProps) {
  return (
    <div className="border rounded-xl shadow-sm hover:shadow-md transition p-4 bg-white">
      
      {/* PRODUCT IMAGE */}
      <Link href={`/product/${id}`}>
        <div className="w-full h-56 relative mb-4 rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={image}
            alt={name}
            fill
            className="object-cover hover:scale-105 transition duration-300"
          />
        </div>
      </Link>

      {/* CATEGORY */}
      {category && (
        <p className="text-xs text-gray-400 mb-1 uppercase tracking-wider">
          {category}
        </p>
      )}

      {/* NAME */}
      <Link href={`/product/${id}`}>
        <h3 className="text-sm font-semibold text-gray-800 hover:text-black line-clamp-2 min-h-[40px]">
          {name}
        </h3>
      </Link>

      {/* PRICE */}
      <p className="text-lg font-bold mt-2">
        Rp {price?.toLocaleString("id-ID")}
      </p>

      {/* ADD TO CART BUTTON */}
      <button
        className="w-full mt-4 bg-black text-white py-2 rounded-lg text-sm font-medium hover:bg-gray-800 transition"
        onClick={() => {
          const cart = JSON.parse(localStorage.getItem("cart") || "[]");
          cart.push({ id, name, price, image, qty: 1 });
          localStorage.setItem("cart", JSON.stringify(cart));
          alert("Ditambahkan ke keranjang!");
        }}
      >
        Add to Cart
      </button>
    </div>
  );
}