"use client";

import { useEffect, useState } from "react";

export default function ProductPage() {
  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dummy dulu — nanti bisa fetch dari /api/products
    const dummyProducts = [
      {
        id: "1",
        name: "Sneakers Sport X1",
        price: 350000,
        image: "https://via.placeholder.com/200",
      },
      {
        id: "2",
        name: "Hoodie Streetwear Pro",
        price: 275000,
        image: "https://via.placeholder.com/200",
      },
      {
        id: "3",
        name: "Kaos Oversize Premium",
        price: 125000,
        image: "https://via.placeholder.com/200",
      },
      {
        id: "4",
        name: "Celana Cargo Tactical",
        price: 199000,
        image: "https://via.placeholder.com/200",
      },
    ];

    setTimeout(() => {
      setProducts(dummyProducts);
      setLoading(false);
    }, 300);
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Mengambil produk...
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Semua Produk</h1>

      {products.length === 0 ? (
        <p className="text-gray-600">Belum ada produk tersedia.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6">
          {products.map((product) => (
            <a
              key={product.id}
              href={`/product/${product.id}`}
              className="border rounded-xl shadow-sm hover:shadow-md transition p-3"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-48 object-cover rounded-lg"
              />

              <h2 className="font-semibold mt-3">{product.name}</h2>

              <p className="text-gray-700 mt-1">
                Rp {product.price.toLocaleString()}
              </p>

              <button className="mt-3 w-full bg-black text-white py-2 rounded-xl hover:bg-gray-800">
                Lihat Detail
              </button>
            </a>
          ))}
        </div>
      )}
    </div>
  );
}
