"use client";

import { useState } from "react";

export default function CheckoutPage() {
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    address: "",
    city: "",
    postal: "",
    payment: "cod",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const cartTotal = 899000; // contoh (bisa diganti dari API)

  const handleSubmit = (e: any) => {
    e.preventDefault();
    console.log("Checkout Data:", form);
    alert("Order berhasil dibuat!");
  };

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* SHIPPING INFO */}
        <div className="space-y-3">
          <h2 className="font-semibold text-lg">Informasi Pengiriman</h2>

          <input
            type="text"
            name="fullName"
            placeholder="Nama Lengkap"
            value={form.fullName}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-xl"
          />

          <input
            type="text"
            name="phone"
            placeholder="No. Telepon"
            value={form.phone}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-xl"
          />

          <input
            type="text"
            name="address"
            placeholder="Alamat Lengkap"
            value={form.address}
            onChange={handleChange}
            required
            className="w-full p-3 border rounded-xl"
          />

          <div className="grid grid-cols-2 gap-4">
            <input
              type="text"
              name="city"
              placeholder="Kota/Kabupaten"
              value={form.city}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-xl"
            />

            <input
              type="text"
              name="postal"
              placeholder="Kode Pos"
              value={form.postal}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-xl"
            />
          </div>
        </div>

        {/* PAYMENT METHOD */}
        <div className="space-y-3">
          <h2 className="font-semibold text-lg">Metode Pembayaran</h2>

          <div className="flex flex-col gap-3">
            <label className="flex items-center gap-3 border p-3 rounded-xl cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="cod"
                checked={form.payment === "cod"}
                onChange={handleChange}
              />
              <span>Cash on Delivery (COD)</span>
            </label>

            <label className="flex items-center gap-3 border p-3 rounded-xl cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="bank"
                checked={form.payment === "bank"}
                onChange={handleChange}
              />
              <span>Transfer Bank</span>
            </label>

            <label className="flex items-center gap-3 border p-3 rounded-xl cursor-pointer">
              <input
                type="radio"
                name="payment"
                value="ewallet"
                checked={form.payment === "ewallet"}
                onChange={handleChange}
              />
              <span>E-Wallet (OVO / Dana / Gopay)</span>
            </label>
          </div>
        </div>

        {/* ORDER SUMMARY */}
        <div className="border-t pt-4">
          <h2 className="text-lg font-semibold mb-2">Ringkasan Pembelian</h2>

          <div className="flex justify-between text-gray-600 mb-1">
            <span>Total Produk</span>
            <span>Rp {cartTotal.toLocaleString()}</span>
          </div>

          <div className="flex justify-between text-gray-600 mb-1">
            <span>Ongkir</span>
            <span>Rp {15000 .toLocaleString()}</span>
          </div>

          <div className="flex justify-between text-lg font-bold mt-3">
            <span>Grand Total</span>
            <span>
              Rp {(cartTotal + 15000).toLocaleString()}
            </span>
          </div>
        </div>

        <button
          type="submit"
          className="w-full bg-black text-white py-3 rounded-xl font-semibold hover:bg-gray-800"
        >
          Buat Pesanan
        </button>
      </form>
    </div>
  );
}
