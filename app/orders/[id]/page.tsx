"use client";

import { useEffect, useState } from "react";

export default function OrderDetailPage({ params }: any) {
  const { id } = params;

  const [order, setOrder] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dummy detail order dulu — nanti bisa diganti fetch(`/api/orders/${id}`)
    const dummyOrder = {
      id,
      date: "2025-02-10",
      total: 175000,
      status: "Diproses",
      items: [
        {
          id: "P001",
          name: "Sneakers Sport X1",
          price: 150000,
          qty: 1,
          image: "https://via.placeholder.com/120",
        },
        {
          id: "P002",
          name: "Kaos Oversize Premium",
          price: 125000,
          qty: 1,
          image: "https://via.placeholder.com/120",
        },
      ],
      shipping: {
        name: "Ahmad Setiawan",
        phone: "08123456789",
        address: "Jl. Merdeka No. 10",
        city: "Jakarta",
        postal: "12345",
      },
    };

    setTimeout(() => {
      setOrder(dummyOrder);
      setLoading(false);
    }, 400);
  }, [id]);

  if (loading) {
    return (
      <div className="p-6 text-center text-gray-500">
        Mengambil detail pesanan...
      </div>
    );
  }

  if (!order) {
    return (
      <div className="p-6 text-center text-gray-500">
        Pesanan tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6 space-y-8">
      <h1 className="text-2xl font-bold">Detail Pesanan</h1>

      {/* ORDER INFO */}
      <div className="border p-4 rounded-xl shadow-sm">
        <div className="flex justify-between">
          <h2 className="font-semibold text-lg">{order.id}</h2>
          <p className="text-gray-500">{order.date}</p>
        </div>

        <div className="mt-3 flex justify-between">
          <p className="font-medium">Status</p>
          <span
            className={`px-3 py-1 text-sm rounded-full ${
              order.status === "Selesai"
                ? "bg-green-100 text-green-700"
                : order.status === "Dikirim"
                ? "bg-blue-100 text-blue-700"
                : "bg-yellow-100 text-yellow-700"
            }`}
          >
            {order.status}
          </span>
        </div>

        <div className="flex justify-between mt-2 text-gray-700">
          <p>Total Pembayaran</p>
          <p className="font-semibold">Rp {order.total.toLocaleString()}</p>
        </div>
      </div>

      {/* ITEMS */}
      <div className="border p-4 rounded-xl shadow-sm space-y-4">
        <h2 className="font-semibold text-lg mb-2">Produk</h2>

        {order.items.map((item: any) => (
          <div
            key={item.id}
            className="flex items-center gap-4 border-b pb-4 last:border-none"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-20 h-20 rounded-lg object-cover"
            />

            <div className="flex-1">
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-gray-600 text-sm">
                Rp {item.price.toLocaleString()}
              </p>
            </div>

            <p className="font-medium">x{item.qty}</p>
          </div>
        ))}
      </div>

      {/* SHIPPING */}
      <div className="border p-4 rounded-xl shadow-sm">
        <h2 className="font-semibold text-lg mb-3">Informasi Pengiriman</h2>

        <p className="text-gray-700">
          <span className="font-medium">Nama:</span> {order.shipping.name}
        </p>
        <p className="text-gray-700">
          <span className="font-medium">Telepon:</span> {order.shipping.phone}
        </p>
        <p className="text-gray-700">
          <span className="font-medium">Alamat:</span> {order.shipping.address}
        </p>
        <p className="text-gray-700">
          <span className="font-medium">Kota:</span> {order.shipping.city}
        </p>
        <p className="text-gray-700">
          <span className="font-medium">Kode Pos:</span> {order.shipping.postal}
        </p>
      </div>

      <a
        href="/orders"
        className="block w-full bg-black text-white text-center py-3 rounded-xl font-semibold hover:bg-gray-800"
      >
        Kembali ke Pesanan
      </a>
    </div>
  );
}
