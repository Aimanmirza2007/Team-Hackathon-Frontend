"use client";
import { useState } from "react";
import Link from "next/link";
import "./globals.css"; // make sure Tailwind CSS is imported

export default function RootLayout({ children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentLabel, setCurrentLabel] = useState("Login"); // initial label

  return (
    <html lang="en">
      <body className="min-h-screen bg-teal-800">
        {/* Navbar */}
        <nav className="bg-gradient-to-l from-pink-900 via-[#b9b9b993] to-pink-800 shadow p-4 flex justify-between items-center px-15 sticky top-0 z-50">
          <Link href="/" className="text-4xl font-bold text-white">
            TeamWork
          </Link>

          <div className="relative">
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className=" border-white border text-white px-8 text-xl py-2 rounded cursor-pointer hover:bg-white transition hover:text-pink-800 "
            >
              {currentLabel}
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 bg-white border rounded shadow-md w-32 z-10">
                <Link
                  href="/signup"
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setCurrentLabel("Sign Up");
                    setMenuOpen(false);
                  }}
                >
                  Sign Up
                </Link>
                <Link
                  href="/login"
                  className="block px-4 py-2 hover:bg-gray-100 text-sm"
                  onClick={() => {
                    setCurrentLabel("Login");
                    setMenuOpen(false);
                  }}
                >
                  Login
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* Page Content */}
        <main>{children}</main>
      </body>
    </html>
  );
}
