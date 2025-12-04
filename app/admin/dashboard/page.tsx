"use client";

import { useState } from "react";
import { BarChart3, Package, Users, ShoppingBag } from "lucide-react";

export default function AdminDashboardPage() {
  const [stats] = useState([
    {
      label: "Total Products",
      value: 128,
      icon: <Package className="w-6 h-6 text-white" />,
      color: "bg-blue-500",
    },
    {
      label: "Total Users",
      value: 892,
      icon: <Users className="w-6 h-6 text-white" />,
      color: "bg-green-500",
    },
    {
      label: "Monthly Orders",
      value: 214,
      icon: <ShoppingBag className="w-6 h-6 text-white" />,
      color: "bg-orange-500",
    },
    {
      label: "Revenue",
      value: "Rp 72.4Jt",
      icon: <BarChart3 className="w-6 h-6 text-white" />,
      color: "bg-purple-500",
    },
  ]);

  return (
    <div className="p-6">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6">Admin Dashboard</h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
        {stats.map((item, idx) => (
          <div
            key={idx}
            className="p-5 rounded-xl border shadow-sm bg-white flex items-center justify-between"
          >
            <div>
              <p className="text-sm text-gray-500">{item.label}</p>
              <p className="text-xl font-semibold mt-1">{item.value}</p>
            </div>
            <div
              className={`${item.color} p-3 rounded-lg shadow flex items-center justify-center`}
            >
              {item.icon}
            </div>
          </div>
        ))}
      </div>

      {/* Table */}
      <div className="bg-white border shadow-sm rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Orders</h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b bg-gray-50 text-left">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <td className="py-3 px-4">#00123</td>
                <td className="py-3 px-4">Rizky</td>
                <td className="py-3 px-4">Rp 412.000</td>
                <td className="py-3 px-4">
                  <span className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-xs">
                    Completed
                  </span>
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-3 px-4">#00124</td>
                <td className="py-3 px-4">Dewi</td>
                <td className="py-3 px-4">Rp 198.000</td>
                <td className="py-3 px-4">
                  <span className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full text-xs">
                    Pending
                  </span>
                </td>
              </tr>

              <tr className="border-b">
                <td className="py-3 px-4">#00125</td>
                <td className="py-3 px-4">Adit</td>
                <td className="py-3 px-4">Rp 320.000</td>
                <td className="py-3 px-4">
                  <span className="bg-red-100 text-red-600 px-3 py-1 rounded-full text-xs">
                    Canceled
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}