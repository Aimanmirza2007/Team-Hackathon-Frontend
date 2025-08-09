"use client";
import { useState } from "react";
import Link from "next/link";

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div>
      <main className="text-center mt-50 px-4">
        <h1 className="text-6xl font-extrabold bg-gradient-to-r from-pink-900 via-[#ececec86] to-pink-900 bg-clip-text text-transparent">
          Welcome to TODO app
        </h1>
        <p className="text-xl text-white mt-2">
          Your simple task manager with authentication
        </p>
      </main>
    </div>
  );
}
