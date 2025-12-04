"use client";

import { useEffect, useState } from "react";

export default function OrdersPage() {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Dummy data — nanti bisa diganti GET dari /api/orders
    const dummyOrders = [
      {
        id: "ORD-20240101-001",
        date: "2025-01-01",
        total: 450000,
        status: "Dikirim",
      },
      {
        id: "ORD-20240105-002",
        date: "2025-01-05",
        total: 299000,
        status: "Selesai",
      },
      {
        id: "ORD-20240210-003",
        date: "2025-02-10",
        total: 175000,
        status: "Diproses",
      },
    ];

    setTimeout(() => {
      setOrders(dummyOrders);
      setLoading(false);
    }, 500);
  }, []);

  if (loading) {
    return (
      <div className="p-6 text-center">
        <p className="text-gray-500">Mengambil data pesanan...</p>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Pesanan Saya</h1>

      {orders.length === 0 ? (
        <p className="text-gray-600">Kamu belum memiliki pesanan.</p>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <div
              key={order.id}
              className="border p-4 rounded-xl shadow-sm hover:shadow-md transition"
            >
              <div className="flex justify-between mb-2">
                <h2 className="font-semibold">{order.id}</h2>
                <span className="text-sm text-gray-500">{order.date}</span>
              </div>

              <div className="flex justify-between text-gray-700">
                <p>Total</p>
                <p>Rp {order.total.toLocaleString()}</p>
              </div>

              <div className="flex justify-between mt-2">
                <p>Status</p>
                <span
                  className={`px-3 py-1 rounded-full text-sm ${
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

              <a
                href={`/orders/${order.id}`}
                className="block text-center mt-4 bg-black text-white py-2 rounded-xl font-semibold hover:bg-gray-800"
              >
                Lihat Detail
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
