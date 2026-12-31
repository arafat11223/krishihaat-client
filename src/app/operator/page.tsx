"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Crop = {
  _id: string;
  name: string;
};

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

const initialForm = {
  title: "",
  cropId: "",
  district: "",
  harvestDate: "",
  totalKg: "",
  pricePerKg: "",
  minimumOrderKg: "",
  deliveryCharge: "0",
  description: "",
};

export default function OperatorDashboard() {
  const [token, setToken] = useState("");
  const [batches, setBatches] = useState<Batch[]>([]);
  const [crops, setCrops] = useState<Crop[]>([]);
  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadDashboard = useCallback(async (authToken: string) => {
    const headers = { Authorization: `Bearer ${authToken}` };

    const [batchResponse, cropResponse] = await Promise.all([
      fetch(`${API}/api/batches/mine`, { headers }),
      fetch(`${API}/api/crops`),
    ]);

    const batchResult = await batchResponse.json();
    const cropResult = await cropResponse.json();

    if (!batchResponse.ok) {
      throw new Error(batchResult.message || "Could not load operator batches. Verify your operator account.");
    }

    if (!cropResponse.ok) {
      throw new Error(cropResult.message || "Could not load crops.");
    }

    const batchItems = Array.isArray(batchResult.data)
      ? batchResult.data
      : batchResult.data?.batches ?? [];

    const cropItems = Array.isArray(cropResult.data)
      ? cropResult.data
      : cropResult.data?.crops ?? [];

    setBatches(batchItems);
    setCrops(cropItems);
  }, []);

  useEffect(() => {
    async function initialize() {
      try {
        const response = await fetch(`${API}/api/auth/token`, {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Please login before opening the operator dashboard.");
        }

        const result = await response.json();
        if (!result.token) throw new Error("Authentication token unavailable.");

        setToken(result.token);
        await loadDashboard(result.token);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Dashboard could not load.");
      } finally {
        setLoading(false);
      }
    }

    initialize();
  }, [loadDashboard]);

  async function createBatch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setError("");
    setMessage("");

    try {
      const payload = {
        ...form,
        totalKg: Number(form.totalKg),
        pricePerKg: Number(form.pricePerKg),
        minimumOrderKg: Number(form.minimumOrderKg),
        deliveryCharge: Number(form.deliveryCharge),
      };

      const response = await fetch(`${API}/api/batches`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Batch creation failed.");
      }

      setMessage("Harvest batch created successfully.");
      setForm(initialForm);
      await loadDashboard(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not create batch.");
    } finally {
      setSaving(false);
    }
  }

  async function updateStatus(batch: Batch, status: "dispatched" | "delivered") {
    setError("");
    setMessage("");

    try {
      const response = await fetch(`${API}/api/batches/${batch._id}/status`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ status }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Status update failed.");
      }

      setMessage(`Batch status updated to ${status}.`);
      await loadDashboard(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Could not update status.");
    }
  }

  const openCount = batches.filter((b) => b.status === "open").length;
  const dispatchedCount = batches.filter((b) => b.status === "dispatched").length;
  const totalAvailable = batches.reduce((sum, b) => sum + b.availableKg, 0);

  return (
    <main className="min-h-screen bg-[#f5f8f2]">
      <header className="border-b border-green-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-extrabold text-green-700">KrishiHaat</Link>
          <div className="flex gap-5 text-sm font-semibold">
            <Link href="/batches" className="text-gray-600 hover:text-green-700">Browse Batches</Link>
            <Link href="/" className="text-gray-600 hover:text-green-700">Home</Link>
          </div>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <p className="font-semibold text-green-700">FARMER WORKSPACE</p>
        <h1 className="mt-2 text-3xl font-extrabold text-gray-900">Operator Dashboard</h1>
        <p className="mt-2 text-gray-600">Manage your harvest batches and delivery progress.</p>

        {loading && <p className="mt-10 text-gray-500">Loading dashboard...</p>}

        {!loading && error && (
          <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">{error}</div>
        )}

        {!loading && (
          <>
            {message && <p role="status" className="mt-5 rounded-lg bg-green-50 p-4 text-green-800">{message}</p>}

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-gray-500">Total batches</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{batches.length}</p>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-gray-500">Open batches</p>
                <p className="mt-2 text-3xl font-bold text-green-700">{openCount}</p>
              </div>
              <div className="rounded-xl bg-white p-6 shadow-sm">
                <p className="text-sm text-gray-500">Available harvest</p>
                <p className="mt-2 text-3xl font-bold text-gray-900">{totalAvailable} kg</p>
                <p className="mt-1 text-xs text-gray-500">{dispatchedCount} dispatched batch(es)</p>
              </div>
            </div>

            <div className="mt-10 grid items-start gap-8 lg:grid-cols-[1fr_1.2fr]">
              <section className="rounded-2xl bg-white p-6 shadow-sm">
                <h2 className="text-xl font-bold text-gray-900">Create Harvest Batch</h2>
                <p className="mt-1 text-sm text-gray-500">Add your upcoming harvest details.</p>

                <form onSubmit={createBatch} className="mt-6 space-y-4">
                  <div>
                    <label className="mb-1 block text-sm font-semibold">Batch title</label>
                    <input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} placeholder="Fresh local tomatoes" className="w-full rounded-lg border border-gray-300 px-3 py-3" />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold">Crop</label>
                    <select required value={form.cropId} onChange={(e) => setForm({ ...form, cropId: e.target.value })} className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3">
                      <option value="">Select a crop</option>
                      {crops.map((crop) => <option key={crop._id} value={crop._id}>{crop.name}</option>)}
                    </select>
                    {crops.length === 0 && <p className="mt-1 text-xs text-amber-700">No active crops available. Ask an admin to add crops.</p>}
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold">District</label>
                    <input required value={form.district} onChange={(e) => setForm({ ...form, district: e.target.value })} placeholder="Chattogram" className="w-full rounded-lg border border-gray-300 px-3 py-3" />
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold">Harvest date</label>
                    <input type="date" required value={form.harvestDate} onChange={(e) => setForm({ ...form, harvestDate: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-3" />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="mb-1 block text-sm font-semibold">Total kg</label>
                      <input type="number" min="1" step="any" required value={form.totalKg} onChange={(e) => setForm({ ...form, totalKg: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-3" />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold">Price / kg (৳)</label>
                      <input type="number" min="0.01" step="any" required value={form.pricePerKg} onChange={(e) => setForm({ ...form, pricePerKg: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-3" />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold">Minimum kg</label>
                      <input type="number" min="0.01" step="any" required value={form.minimumOrderKg} onChange={(e) => setForm({ ...form, minimumOrderKg: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-3" />
                    </div>
                    <div>
                      <label className="mb-1 block text-sm font-semibold">Delivery (৳)</label>
                      <input type="number" min="0" step="any" required value={form.deliveryCharge} onChange={(e) => setForm({ ...form, deliveryCharge: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-3" />
                    </div>
                  </div>

                  <div>
                    <label className="mb-1 block text-sm font-semibold">Description (optional)</label>
                    <textarea rows={3} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="w-full rounded-lg border border-gray-300 px-3 py-3" />
                  </div>

                  <button disabled={saving || crops.length === 0} className="w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50">
                    {saving ? "Creating..." : "Publish Harvest Batch"}
                  </button>
                </form>
              </section>

              <section>
                <h2 className="text-xl font-bold text-gray-900">My Harvest Batches</h2>
                <p className="mt-1 text-sm text-gray-500">Track your listed harvests and update delivery status.</p>

                <div className="mt-5 space-y-4">
                  {batches.length === 0 && (
                    <div className="rounded-xl border border-dashed border-green-300 bg-white p-8 text-center text-gray-500">
                      You have not created any batches yet.
                    </div>
                  )}

                  {batches.map((batch) => (
                    <article key={batch._id} className="rounded-xl border border-green-100 bg-white p-5 shadow-sm">
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-bold text-gray-900">{batch.title}</h3>
                          <p className="mt-1 text-sm text-gray-500">{batch.district} · {new Date(batch.harvestDate).toLocaleDateString()}</p>
                        </div>
                        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold capitalize text-green-800">{batch.status.replace("_", " ")}</span>
                      </div>

                      <div className="mt-4 grid grid-cols-2 gap-3 text-sm">
                        <p><span className="text-gray-500">Total:</span> <strong>{batch.totalKg} kg</strong></p>
                        <p><span className="text-gray-500">Available:</span> <strong>{batch.availableKg} kg</strong></p>
                        <p><span className="text-gray-500">Price:</span> <strong>৳{batch.pricePerKg}/kg</strong></p>
                        <p><span className="text-gray-500">Minimum:</span> <strong>{batch.minimumOrderKg} kg</strong></p>
                      </div>

                      {batch.status === "open" && (
                        <button onClick={() => updateStatus(batch, "dispatched")} className="mt-5 rounded-lg bg-blue-700 px-4 py-2 text-sm font-semibold text-white hover:bg-blue-800">
                          Mark as Dispatched
                        </button>
                      )}

                      {batch.status === "dispatched" && (
                        <button onClick={() => updateStatus(batch, "delivered")} className="mt-5 rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800">
                          Mark as Delivered
                        </button>
                      )}
                    </article>
                  ))}
                </div>
              </section>
            </div>
          </>
        )}
      </section>
    </main>
  );
}
