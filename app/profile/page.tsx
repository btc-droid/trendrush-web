"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import ProtectedRoute from "@/components/ProtectedRoute";

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();
      setUser(data.user ?? null);
    }
    loadUser();
  }, []);

  return (
    <ProtectedRoute>
      <div className="max-w-md mx-auto py-10 px-4">
        <h1 className="text-2xl font-bold mb-6">Profil Anda</h1>

        {user && (
          <>
            <Card className="p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Informasi Akun</h2>

              <div className="space-y-2 text-sm">
                <p>
                  <span className="font-semibold">Email:</span> {user.email}
                </p>
                <p>
                  <span className="font-semibold">ID:</span> {user.id}
                </p>
              </div>
            </Card>

            <Card className="p-6 mb-6">
              <h2 className="text-lg font-semibold mb-4">Aksi Akun</h2>

              <div className="flex flex-col gap-3">
                <Button onClick={() => (window.location.href = "/orders")}>
                  Lihat Pesanan
                </Button>
                <Button onClick={() => (window.location.href = "/cart")}>
                  Lihat Keranjang
                </Button>
              </div>
            </Card>

            <Button
              variant="destructive"
              onClick={async () => {
                await supabase.auth.signOut();
                window.location.href = "/";
              }}
            >
              Logout
            </Button>
          </>
        )}
      </div>
    </ProtectedRoute>
  );
}
