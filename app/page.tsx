"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function Home() {
  const router = useRouter();
  const [user, setUser] = useState<string | null>(null);

  useEffect(() => {
    const u = localStorage.getItem("user");
    if (!u) {
      router.push("/login");
    } else {
      setUser(u);
    }
  }, [router]);

  const logout = () => {
    localStorage.removeItem("user");
    router.push("/login");
  };

  if (!user) return null;

  return (
    <main className="max-w-md mx-auto mt-20 p-6 bg-white rounded-lg shadow">
      <h1 className="text-xl font-bold mb-2">Olá, {user}</h1>
      <p className="text-gray-600 mb-6">Esta área só está acessível se estiveres autenticado.</p>
      <button
        onClick={logout}
        className="bg-red-600 text-white px-4 py-2 rounded text-sm"
      >
        Sair
      </button>
      <div className="mt-4">
        <Link href="/login" className="text-sm text-blue-600">Ir para login</Link>
      </div>
    </main>
  );
}
