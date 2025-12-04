"use client";

import { supabase } from "@/lib/supabaseClient";
import { useEffect, useState } from "react";

export default function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkUser() {
      const { data } = await supabase.auth.getUser();
      if (!data.user) {
        // Redirect jika belum login
        window.location.href = "/login";
      } else {
        setUser(data.user);
      }
      setLoading(false);
    }

    checkUser();
  }, []);

  if (loading) {
    return (
      <p className="text-center py-10 text-sm text-gray-500">
        Checking authentication...
      </p>
    );
  }

  return <>{children}</>;
}
