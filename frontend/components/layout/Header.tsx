"use client";

import React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { Button } from "@/components/ui/Button";

export const Header: React.FC = () => {
  const router = useRouter();
  const { user, isAuthenticated, clearAuth } = useAuthStore();

  const handleLogout = () => {
    clearAuth();
    router.push("/login");
  };

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Good Morning";
    if (hour < 18) return "Good Afternoon";
    return "Good Evening";
  };

  return (
    <header className="bg-white shadow-md">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <div>
            <Link href="/notes" className="text-2xl font-bold text-blue-600">
              Keep Notes
            </Link>
          </div>

          {isAuthenticated && user && (
            <div className="flex items-center gap-4">
              <span className="text-lg font-medium">
                {getGreeting()}, {user.user_name}!
              </span>
              <nav className="flex gap-4">
                <Link
                  href="/notes"
                  className="text-gray-700 hover:text-blue-600"
                >
                  Notes
                </Link>
                <button
                  onClick={handleLogout}
                  className="text-gray-700 hover:text-blue-600"
                >
                  Logout
                </button>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
