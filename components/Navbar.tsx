"use client";

import Link from "next/link";
import AuthButton from "./AuthButton";

export default function Navbar() {
  return (
    <nav className="w-full bg-green-500 px-4 py-3 flex items-center gap-3 sticky top-0 z-50">
      {/* Logo */}
      <Link href="/" className="text-white font-bold text-lg">
        TrendRush
      </Link>

      {/* Search bar sederhana (mobile) */}
      <div className="flex-1">
        <input
          className="w-full text-xs px-3 py-2 rounded-full outline-none border border-green-300"
          placeholder="Cari di TrendRush"
        />
      </div>

      {/* Auth (Login / Logout via Supabase) */}
      <div className="ml-2">
        <AuthButton />
      </div>
    </nav>
  );
}