"use client";

import { useState } from "react";

export default function Page() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    const form = e.currentTarget;
    const formData = new FormData(form);

    const res = await fetch("/api/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData)),
    });

    if (res.ok) {
      setSuccess(true);
      form.reset();
    }

    setLoading(false);
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-black text-white">
      <div className="bg-zinc-900 p-8 rounded-xl w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4 text-center">
          Application Form
        </h1>

        {success && (
          <p className="text-green-400 text-center mb-4">
            Application submitted successfully!
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            name="name"
            required
            placeholder="Full Name"
            className="w-full p-2 rounded bg-zinc-800"
          />
          <input
            name="email"
            type="email"
            required
            placeholder="Email Address"
            className="w-full p-2 rounded bg-zinc-800"
          />
          <input
            name="phone"
            required
            placeholder="Phone Number"
            className="w-full p-2 rounded bg-zinc-800"
          />
          <input
            name="country"
            required
            placeholder="Country"
            className="w-full p-2 rounded bg-zinc-800"
          />

          <button
            disabled={loading}
            className="w-full bg-white text-black py-2 rounded font-bold"
          >
            {loading ? "Submitting..." : "Apply Now"}
          </button>
        </form>
      </div>
    </main>
  );
}
