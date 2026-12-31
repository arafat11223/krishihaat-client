"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";

type Batch = {
  _id: string;
  title: string;
  district: string;
  harvestDate: string;
  totalKg: number;
  availableKg: number;
  pricePerKg: number;
  minimumOrderKg: number;
  deliveryCharge: number;
  status: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function BatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadBatches() {
      try {
        const response = await fetch(`${API_URL}/api/batches`);
        if (!response.ok) throw new Error("Could not load harvest batches.");

        const result = await response.json();
        const items = Array.isArray(result)
          ? result
          : result.batches ?? result.data?.batches ?? result.data ?? result.results ?? [];

        setBatches(Array.isArray(items) ? items : []);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong.");
      } finally {
        setLoading(false);
      }
    }

    loadBatches();
  }, []);

  const filtered = useMemo(() => {
    const query = search.trim().toLowerCase();
    return batches.filter((batch) =>
      `${batch.title} ${batch.district}`.toLowerCase().includes(query)
    );
  }, [batches, search]);

  return (
    <main className="min-h-screen bg-[#f6f9f3]">
      <header className="border-b border-green-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-extrabold text-green-700">KrishiHaat</Link>
          <nav className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/" className="text-gray-600 hover:text-green-700">Home</Link>
            <Link href="/login" className="text-green-700">Login</Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8">
          <p className="font-semibold text-green-700">FRESH FROM FARMERS</p>
          <h1 className="mt-2 text-4xl font-extrabold text-gray-900">Available Harvest Batches</h1>
          <p className="mt-3 text-gray-600">Explore fresh harvests and order directly from verified farmers.</p>
        </div>

        <div className="mb-8 max-w-xl">
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder="Search by crop or district..."
            className="w-full rounded-xl border border-gray-300 bg-white px-5 py-4 outline-none focus:border-green-600"
          />
        </div>

        {loading && <p className="py-12 text-center text-gray-500">Loading fresh harvests...</p>}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
            {error} Make sure the backend server is running on port 5000.
          </div>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div className="rounded-2xl border border-dashed border-green-300 bg-white p-12 text-center">
            <h2 className="text-xl font-bold text-gray-800">No batches found</h2>
            <p className="mt-2 text-gray-500">Try another search or check back later.</p>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <p className="mb-5 text-sm text-gray-500">{filtered.length} harvest batch(es) available</p>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filtered.map((batch) => (
                <article key={batch._id} className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                  <div className="bg-gradient-to-br from-green-700 to-lime-600 p-7 text-white">
                    <p className="text-sm font-medium text-green-100">FRESH HARVEST</p>
                    <h2 className="mt-2 text-2xl font-bold">{batch.title}</h2>
                    <p className="mt-2 text-sm text-green-100">{batch.district}</p>
                  </div>
                  <div className="space-y-3 p-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Price per kg</span>
                      <strong className="text-green-700">৳{batch.pricePerKg}</strong>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Available quantity</span>
                      <strong>{batch.availableKg} kg</strong>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Minimum order</span>
                      <strong>{batch.minimumOrderKg} kg</strong>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Delivery charge</span>
                      <strong>৳{batch.deliveryCharge}</strong>
                    </div>
                    <div className="border-t border-gray-100 pt-4 text-sm text-gray-500">
                      Harvest date: {new Date(batch.harvestDate).toLocaleDateString()}
                    </div>
                    <Link href="/login" className="block rounded-lg bg-green-700 py-3 text-center font-semibold text-white hover:bg-green-800">
                      Login to Order
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
