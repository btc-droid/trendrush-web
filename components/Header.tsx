"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ShoppingCart } from "lucide-react";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  // Ambil jumlah cart dari localStorage
  useEffect(() => {
    const cart = localStorage.getItem("cart");
    if (cart) {
      setCartCount(JSON.parse(cart).length);
    }
  }, []);

  return (
    <header className="w-full bg-white shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <Link href="/" className="text-2xl font-bold tracking-wide">
          TrendRush
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/" className="text-gray-600 hover:text-black">Home</Link>
          <Link href="/product" className="text-gray-600 hover:text-black">Products</Link>
          <Link href="/categories" className="text-gray-600 hover:text-black">Categories</Link>
          <Link href="/profile" className="text-gray-600 hover:text-black">Profile</Link>
        </nav>

        {/* RIGHT: SEARCH + CART */}
        <div className="hidden md:flex items-center gap-6">

          {/* SEARCH BAR */}
          <input
            type="text"
            placeholder="Search products..."
            className="border rounded-lg px-3 py-1 text-sm w-48 focus:outline-none"
          />

          {/* CART */}
          <Link href="/cart" className="relative">
            <ShoppingCart size={22} />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-red-600 text-white text-xs px-2 py-[2px] rounded-full">
                {cartCount}
              </span>
            )}
          </Link>
        </div>

        {/* MOBILE MENU BUTTON */}
        <button className="md:hidden" onClick={() => setMenuOpen(true)}>
          <Menu size={25} />
        </button>
      </div>

      {/* MOBILE NAV DRAWER */}
      {menuOpen && (
        <div className="fixed inset-0 bg-black/40 z-50">
          <div className="absolute right-0 top-0 w-64 h-full bg-white shadow-xl p-6 animate-slideLeft">

            {/* CLOSE BUTTON */}
            <button className="mb-6" onClick={() => setMenuOpen(false)}>
              <X size={25} />
            </button>

            {/* NAV ITEMS */}
            <nav className="flex flex-col gap-4">
              <Link href="/" onClick={() => setMenuOpen(false)} className="text-gray-700">Home</Link>
              <Link href="/product" onClick={() => setMenuOpen(false)} className="text-gray-700">Products</Link>
              <Link href="/categories" onClick={() => setMenuOpen(false)} className="text-gray-700">Categories</Link>
              <Link href="/profile" onClick={() => setMenuOpen(false)} className="text-gray-700">Profile</Link>
            </nav>

            {/* CART (MOBILE) */}
            <div className="mt-6">
              <Link href="/cart" onClick={() => setMenuOpen(false)} className="flex items-center gap-3">
                <ShoppingCart size={22} /> Cart ({cartCount})
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
