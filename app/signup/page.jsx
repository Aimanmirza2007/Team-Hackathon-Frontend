"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [form, setForm] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    const res = await fetch(`${process.env.NEXT_PUBLIC_API_BASE_URL}/api/auth/signup`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (res.ok) {
      alert(data.message || "Signup successful!");
      router.push("/dashboard"); // ✅ Redirect to login page
    } else {
      alert(data.message || "Signup failed");
    }
  };

  return (
    <div className="max-h-screen bg-teal-800 flex items-center justify-center p-4">
      <div className=" bg-[#f7f4f460]  rounded-xl w-full max-w-md p-8 border border-white">
        <h2 className="text-3xl font-bold text-center text-pink-900 mb-6">
          Signup
        </h2>
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label
              htmlFor="email"
              className="block mb-1 text-lg font-semibold text-pink-800"
            >
              Name
            </label>
            <input
              name="name"
              type="string"
              id="name"
              required
              placeholder="Enter your name"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:outline-none"
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="email"
              className="block mb-1 text-lg font-semibold text-pink-800"
            >
              Email
            </label>
            <input
              name="email"
              type="email"
              id="email"
              required
              placeholder="Enter your email"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:outline-none"
              onChange={handleChange}
            />
          </div>
          <div>
            <label
              htmlFor="password"
              className="block mb-1 text-lg font-semibold text-pink-800"
            >
              Password
            </label>
            <input
              name="password"
              type="password"
              id="password"
              required
              placeholder="Enter your password"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-pink-500 focus:outline-none"
              onChange={handleChange}
            />
          </div>
          <button
            type="submit"
            className="w-full py-2 cursor-pointer font-semibold text-white rounded-md bg-gradient-to-r from-pink-900 to-pink-700 hover:from-pink-800 hover:to-pink-600 transition"
          >
            Signup
          </button>
        </form>

        <p className="text-sm text-center text-gray-600 mt-6">
          Already have an account{" "}
          <a
            href="/login"
            className="text-pink-800 font-semibold hover:underline"
          >
            login{" "}
          </a>
        </p>
      </div>
    </div>
  );
}
