"use client";

import { useState } from "react";
import { Search, Filter } from "lucide-react";

export default function OrdersPage() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");

  const orders = [
    {
      id: "#00123",
      customer: "Rizky",
      total: "Rp 412.000",
      status: "Completed",
      date: "2025-02-10",
    },
    {
      id: "#00124",
      customer: "Dewi",
      total: "Rp 198.000",
      status: "Pending",
      date: "2025-02-11",
    },
    {
      id: "#00125",
      customer: "Adit",
      total: "Rp 320.000",
      status: "Canceled",
      date: "2025-02-09",
    },
    {
      id: "#00126",
      customer: "Bima",
      total: "Rp 287.000",
      status: "Processing",
      date: "2025-02-11",
    },
  ];

  const filteredOrders = orders.filter((order) => {
    const matchSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());

    const matchStatus =
      statusFilter === "all" ||
      order.status.toLowerCase() === statusFilter.toLowerCase();

    return matchSearch && matchStatus;
  });

  const statusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-600";
      case "Pending":
        return "bg-yellow-100 text-yellow-600";
      case "Canceled":
        return "bg-red-100 text-red-600";
      case "Processing":
        return "bg-blue-100 text-blue-600";
      default:
        return "bg-gray-100 text-gray-600";
    }
  };

  return (
    <div className="p-6">
      {/* Header */}
      <h1 className="text-2xl font-bold mb-6">Orders</h1>

      {/* Filters */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
        {/* Search */}
        <div className="flex items-center border rounded-xl px-4 py-2 bg-white shadow-sm w-full md:w-1/3">
          <Search className="w-5 h-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search orders..."
            className="ml-2 outline-none w-full"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Status Filter */}
        <div className="flex items-center gap-3">
          <Filter className="w-5 h-5 text-gray-500" />
          <select
            className="border p-2 rounded-lg shadow-sm bg-white"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="all">All Status</option>
            <option value="Completed">Completed</option>
            <option value="Pending">Pending</option>
            <option value="Processing">Processing</option>
            <option value="Canceled">Canceled</option>
          </select>
        </div>
      </div>

      {/* Orders Table */}
      <div className="bg-white border shadow-sm rounded-xl p-6">
        <h2 className="text-lg font-semibold mb-4">Order List</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-gray-50 border-b text-left">
                <th className="py-3 px-4">Order ID</th>
                <th className="py-3 px-4">Customer</th>
                <th className="py-3 px-4">Date</th>
                <th className="py-3 px-4">Total</th>
                <th className="py-3 px-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order, idx) => (
                <tr key={idx} className="border-b hover:bg-gray-50">
                  <td className="py-3 px-4 font-medium">{order.id}</td>
                  <td className="py-3 px-4">{order.customer}</td>
                  <td className="py-3 px-4">{order.date}</td>
                  <td className="py-3 px-4">{order.total}</td>
                  <td className="py-3 px-4">
                    <span
                      className={`${statusColor(
                        order.status
                      )} px-3 py-1 rounded-full text-xs`}
                    >
                      {order.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredOrders.length === 0 && (
                <tr>
                  <td
                    colSpan={5}
                    className="py-6 text-center text-gray-500 italic"
                  >
                    No orders found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
