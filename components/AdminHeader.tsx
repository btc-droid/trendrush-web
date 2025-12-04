"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";

export default function AdminHeader() {
  const pathname = usePathname();

  const navItems = [
    { label: "Dashboard", href: "/admin/dashboard" },
    { label: "Orders", href: "/admin/orders" },
    { label: "Products", href: "/admin/products" },
    { label: "Users", href: "/admin/users" },
  ];

  const handleLogout = () => {
    localStorage.removeItem("admin");
    window.location.href = "/admin/login";
  };

  return (
    <header className="w-full bg-black text-white px-6 py-4 flex items-center justify-between shadow">
      {/* LOGO */}
      <Link href="/admin/dashboard" className="text-2xl font-bold tracking-wide">
        TrendRush Admin
      </Link>

      {/* NAVIGATION */}
      <nav className="hidden md:flex items-center gap-6">
        {navItems.map((item) => {
          const isActive = pathname.startsWith(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`text-sm font-medium transition ${
                isActive ? "text-yellow-400" : "text-gray-300 hover:text-white"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      {/* LOGOUT BUTTON */}
      <Button variant="destructive" onClick={handleLogout}>
        Logout
      </Button>
    </header>
  );
}
