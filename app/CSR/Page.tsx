"use client";
import { useEffect, useState } from "react";

interface User {
  id: string;
  full_name: string;
  email: string;
  country: string;
  phone_number: string;
  isActive: boolean;
}

export default function CSR() {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://686519fe5b5d8d03397fb476.mockapi.io/ap/v1/users")
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Server xatosi: ${res.status}`);
        }
        return res.json();
      })
      .then((data) => setUsers(data))
      .catch((err) => {
        console.log(err);
        setError(err instanceof Error ? err.message : "Xatolik yuz berdi");
      })
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-indigo-200 border-t-indigo-600" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-gray-50">
        <p className="rounded-lg border border-red-200 bg-red-50 px-6 py-4 text-red-600">
          Xatolik: {error}
        </p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-indigo-50 via-white to-pink-50 px-4 py-10 sm:px-8">
      <div className="mx-auto max-w-5xl">
        <h1 className="mb-2 text-2xl font-semibold text-gray-900">
          Foydalanuvchilar ro'yxati
        </h1>
        <p className="mb-8 text-sm text-gray-500">
          Jami {users.length} ta foydalanuvchi topildi
        </p>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {users.map((user, i) => (
            <li
              key={user.id}
              style={{ animationDelay: `${i * 50}ms` }}
              className={`animate-in fade-in slide-in-from-bottom-2 rounded-xl border-2 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${
                user.isActive
                  ? "border-green-200 hover:border-green-300"
                  : "border-red-200 hover:border-red-300"
              }`}
            >
              <div className="mb-4 flex items-center gap-3">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-full text-sm font-semibold ${
                    user.isActive
                      ? "bg-linear-to-br from-green-400 to-emerald-500 text-white"
                      : "bg-linear-to-br from-red-300 to-rose-400 text-white"
                  }`}
                >
                  {user.full_name?.charAt(0).toUpperCase() ?? "?"}
                </div>
                <div className="min-w-0">
                  <p className="truncate font-medium text-gray-900">
                    {user.full_name}
                  </p>
                  <p className="text-xs text-gray-500">{user.country}</p>
                </div>
                <span
                  className={`ml-auto flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                    user.isActive
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      user.isActive ? "animate-pulse bg-green-500" : "bg-red-500"
                    }`}
                  />
                  {user.isActive ? "Faol" : "Nofaol"}
                </span>
              </div>

              <div className="space-y-1.5 border-t border-gray-100 pt-3 text-sm">
                <p className="flex items-center justify-between gap-2">
                  <span className="text-gray-500">Email</span>
                  <span className="truncate text-gray-800">{user.email}</span>
                </p>
                <p className="flex items-center justify-between gap-2">
                  <span className="text-gray-500">Telefon</span>
                  <span className="text-gray-800">{user.phone_number}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}