"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";

export default function AdminSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  const navItems = [
    { label: "Dashboard", href: "/admin/dashboard" },
    { label: "Orders", href: "/admin/orders" },
    { label: "Products", href: "/admin/products" },
    { label: "Users", href: "/admin/users" },
    { label: "Settings", href: "/admin/settings" },
  ];

  return (
    <aside>
      {/* MOBILE TOGGLE BUTTON */}
      <button
        className="md:hidden p-3 fixed top-4 left-4 z-50 bg-black text-white rounded"
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {/* SIDEBAR */}
      <div
        className={`
          fixed top-0 left-0 h-full w-64 bg-gray-900 text-white shadow-xl 
          transform transition-transform duration-300 z-40
          ${open ? "translate-x-0" : "-translate-x-64"}
          md:translate-x-0
        `}
      >
        <div className="p-6 border-b border-gray-700">
          <h2 className="text-2xl font-semibold">Admin Panel</h2>
        </div>

        <nav className="flex flex-col mt-4">
          {navItems.map((item) => {
            const isActive = pathname.startsWith(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`
                  px-6 py-3 text-sm font-medium transition-colors
                  ${isActive ? "bg-yellow-500 text-black" : "text-gray-300 hover:bg-gray-800"}
                `}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>

      {/* BACKDROP on MOBILE */}
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setOpen(false)}
        />
      )}
    </aside>
  );
}
