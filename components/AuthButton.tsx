"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

export default function AuthButton() {
  const [loading, setLoading] = useState(true);
  const [userEmail, setUserEmail] = useState<string | null>(null);

  useEffect(() => {
    async function getUser() {
      const { data } = await supabase.auth.getUser();
      setUserEmail(data.user?.email ?? null);
      setLoading(false);
    }

    getUser();

    // listen perubahan auth (login/logout)
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  async function handleLogin() {
    setLoading(true);
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: `${window.location.origin}/`,
      },
    });
    setLoading(false);
  }

  async function handleLogout() {
    setLoading(true);
    await supabase.auth.signOut();
    setLoading(false);
  }

  if (loading) {
    return (
      <button className="text-xs text-gray-400" disabled>
        Checking...
      </button>
    );
  }

  // Kalau sudah login → tampilkan email + logout
  if (userEmail) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-gray-600 max-w-[100px] truncate">
          {userEmail}
        </span>
        <button
          onClick={handleLogout}
          className="text-xs text-red-500 font-medium"
        >
          Logout
        </button>
      </div>
    );
  }

  // Kalau belum login → tombol Google Login
  return (
    <button
      onClick={handleLogin}
      className="bg-white border text-xs px-3 py-1 rounded-full flex items-center gap-2 shadow-sm"
    >
      <span className="bg-yellow-400 w-4 h-4 rounded-full" />
      <span className="font-medium text-gray-800">Login dengan Google</span>
    </button>
  );
}