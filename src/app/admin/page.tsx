"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Person = {
  _id: string;
  name: string;
  email: string;
  createdAt?: string;
};

export default function AdminDashboard() {
  const [token, setToken] = useState("");
  const [buyers, setBuyers] = useState<Person[]>([]);
  const [operators, setOperators] = useState<Person[]>([]);
  const [activeTab, setActiveTab] = useState<"buyers" | "operators">("buyers");
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadData = useCallback(async (authToken: string) => {
    const headers = { Authorization: `Bearer ${authToken}` };

    const [buyerResponse, operatorResponse] = await Promise.all([
      fetch(`${API}/api/admin/buyers`, { headers, cache: "no-store" }),
      fetch(`${API}/api/admin/operators/pending`, { headers, cache: "no-store" }),
    ]);

    const buyerResult = await buyerResponse.json();
    const operatorResult = await operatorResponse.json();

    if (!buyerResponse.ok || !buyerResult.success) {
      throw new Error(buyerResult.message || "Could not load buyers.");
    }

    if (!operatorResponse.ok || !operatorResult.success) {
      throw new Error(operatorResult.message || "Could not load pending operators.");
    }

    setBuyers(Array.isArray(buyerResult.data) ? buyerResult.data : []);
    setOperators(Array.isArray(operatorResult.data) ? operatorResult.data : []);
  }, []);

  useEffect(() => {
    async function initialize() {
      try {
        const response = await fetch(`${API}/api/auth/token`, {
          credentials: "include",
        });

        if (!response.ok) {
          throw new Error("Please login with your admin account.");
        }

        const result = await response.json();
        if (!result.token) throw new Error("Authentication token unavailable.");

        setToken(result.token);
        await loadData(result.token);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Dashboard could not load.");
      } finally {
        setLoading(false);
      }
    }

    initialize();
  }, [loadData]);

  async function performAction(person: Person, action: "assign" | "approve") {
    const label = action === "assign" ? "assign as an operator" : "verify this operator";

    if (!window.confirm(`Are you sure you want to ${label}: ${person.name}?`)) return;

    setActionId(person._id);
    setError("");
    setMessage("");

    try {
      const endpoint = action === "assign"
        ? `${API}/api/admin/operators/${person._id}/assign`
        : `${API}/api/admin/operators/${person._id}/approve`;

      const response = await fetch(endpoint, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Action failed.");
      }

      setMessage(result.message || "Action completed successfully.");
      await loadData(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Action failed.");
    } finally {
      setActionId("");
    }
  }

  return (
    <main className="min-h-screen bg-[#f5f8f2]">
      <header className="border-b border-green-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-extrabold text-green-700">
            KrishiHaat
          </Link>
          <Link href="/" className="text-sm font-semibold text-gray-600 hover:text-green-700">
            Back to Home
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-10">
        <p className="font-semibold text-green-700">ADMINISTRATION</p>
        <h1 className="mt-2 text-3xl font-extrabold text-gray-900">Admin Dashboard</h1>
        <p className="mt-2 text-gray-600">
          Manage buyers and verify operators across the platform.
        </p>

        {error && (
          <div role="alert" className="mt-6 rounded-xl border border-red-200 bg-red-50 p-4 text-red-700">
            {error}
          </div>
        )}

        {message && (
          <div role="status" className="mt-6 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800">
            {message}
          </div>
        )}

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Registered buyers</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">{buyers.length}</p>
          </div>
          <div className="rounded-xl bg-white p-6 shadow-sm">
            <p className="text-sm text-gray-500">Pending operators</p>
            <p className="mt-2 text-3xl font-bold text-amber-700">{operators.length}</p>
          </div>
        </div>

        <section className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap gap-3 border-b border-gray-100 pb-5">
            <button
              onClick={() => setActiveTab("buyers")}
              className={`rounded-lg px-5 py-3 text-sm font-semibold ${
                activeTab === "buyers"
                  ? "bg-green-700 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Buyer Management ({buyers.length})
            </button>
            <button
              onClick={() => setActiveTab("operators")}
              className={`rounded-lg px-5 py-3 text-sm font-semibold ${
                activeTab === "operators"
                  ? "bg-green-700 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Pending Operators ({operators.length})
            </button>
          </div>

          {loading && <p className="py-12 text-center text-gray-500">Loading admin data...</p>}

          {!loading && activeTab === "buyers" && (
            <div className="mt-5">
              <h2 className="text-xl font-bold text-gray-900">Registered Buyers</h2>
              <p className="mt-1 text-sm text-gray-500">
                Assign a buyer to the operator role. Admin verification will still be required.
              </p>

              {buyers.length === 0 ? (
                <p className="py-12 text-center text-gray-500">No buyers found.</p>
              ) : (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left">
                    <thead>
                      <tr className="border-b border-gray-200 text-sm text-gray-500">
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Registered</th>
                        <th className="px-4 py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {buyers.map((buyer) => (
                        <tr key={buyer._id} className="border-b border-gray-100 last:border-0">
                          <td className="px-4 py-4 font-semibold text-gray-900">{buyer.name}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{buyer.email}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">
                            {buyer.createdAt ? new Date(buyer.createdAt).toLocaleDateString() : "N/A"}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <button
                              onClick={() => performAction(buyer, "assign")}
                              disabled={actionId === buyer._id}
                              className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                            >
                              {actionId === buyer._id ? "Assigning..." : "Assign Operator"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}

          {!loading && activeTab === "operators" && (
            <div className="mt-5">
              <h2 className="text-xl font-bold text-gray-900">Pending Operators</h2>
              <p className="mt-1 text-sm text-gray-500">
                Verify operators before they can publish harvest batches.
              </p>

              {operators.length === 0 ? (
                <p className="py-12 text-center text-gray-500">No pending applications.</p>
              ) : (
                <div className="mt-5 overflow-x-auto">
                  <table className="w-full min-w-[600px] text-left">
                    <thead>
                      <tr className="border-b border-gray-200 text-sm text-gray-500">
                        <th className="px-4 py-3">Name</th>
                        <th className="px-4 py-3">Email</th>
                        <th className="px-4 py-3">Applied</th>
                        <th className="px-4 py-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {operators.map((operator) => (
                        <tr key={operator._id} className="border-b border-gray-100 last:border-0">
                          <td className="px-4 py-4 font-semibold text-gray-900">{operator.name}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">{operator.email}</td>
                          <td className="px-4 py-4 text-sm text-gray-600">
                            {operator.createdAt ? new Date(operator.createdAt).toLocaleDateString() : "N/A"}
                          </td>
                          <td className="px-4 py-4 text-right">
                            <button
                              onClick={() => performAction(operator, "approve")}
                              disabled={actionId === operator._id}
                              className="rounded-lg bg-green-700 px-4 py-2 text-sm font-semibold text-white hover:bg-green-800 disabled:opacity-50"
                            >
                              {actionId === operator._id ? "Approving..." : "Verify Operator"}
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </section>
      </section>
    </main>
  );
}
