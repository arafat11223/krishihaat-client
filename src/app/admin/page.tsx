"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Operator = {
  _id: string;
  name: string;
  email: string;
  role: string;
  operatorVerified: boolean;
  createdAt: string;
};

export default function AdminDashboard() {
  const [token, setToken] = useState("");
  const [operators, setOperators] = useState<Operator[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const loadOperators = useCallback(async (authToken: string) => {
    const response = await fetch(`${API}/api/admin/operators/pending`, {
      headers: { Authorization: `Bearer ${authToken}` },
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Could not load pending operators.");
    }

    setOperators(Array.isArray(result.data) ? result.data : []);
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

        if (!result.token) {
          throw new Error("Authentication token unavailable.");
        }

        setToken(result.token);
        await loadOperators(result.token);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Dashboard could not load.");
      } finally {
        setLoading(false);
      }
    }

    initialize();
  }, [loadOperators]);

  async function approveOperator(operator: Operator) {
    const confirmed = window.confirm(
      `Verify ${operator.name} as a KrishiHaat operator?`
    );

    if (!confirmed) return;

    setActionId(operator._id);
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `${API}/api/admin/operators/${operator._id}/approve`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Operator approval failed.");
      }

      setMessage(`${operator.name} has been verified successfully.`);
      await loadOperators(token);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Approval failed.");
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
        <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
          Admin Dashboard
        </h1>
        <p className="mt-2 text-gray-600">
          Review operator applications and manage platform verification.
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

        <div className="mt-8 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-gray-900">Pending Operators</h2>
              <p className="mt-1 text-sm text-gray-500">
                Verify operators before they can publish harvest batches.
              </p>
            </div>

            <span className="rounded-full bg-amber-50 px-4 py-2 text-sm font-bold text-amber-800">
              {operators.length} Pending
            </span>
          </div>

          {loading && (
            <p className="py-12 text-center text-gray-500">Loading operators...</p>
          )}

          {!loading && !error && operators.length === 0 && (
            <div className="mt-6 rounded-xl border border-dashed border-green-200 bg-green-50/50 p-10 text-center">
              <h3 className="font-bold text-gray-800">No pending applications</h3>
              <p className="mt-2 text-sm text-gray-500">
                All operator applications have been reviewed.
              </p>
            </div>
          )}

          {!loading && operators.length > 0 && (
            <div className="mt-6 overflow-x-auto">
              <table className="w-full min-w-[650px] text-left">
                <thead>
                  <tr className="border-b border-gray-200 text-sm text-gray-500">
                    <th className="px-4 py-3 font-semibold">Operator</th>
                    <th className="px-4 py-3 font-semibold">Email</th>
                    <th className="px-4 py-3 font-semibold">Applied</th>
                    <th className="px-4 py-3 font-semibold">Status</th>
                    <th className="px-4 py-3 text-right font-semibold">Action</th>
                  </tr>
                </thead>

                <tbody>
                  {operators.map((operator) => (
                    <tr key={operator._id} className="border-b border-gray-100 last:border-0">
                      <td className="px-4 py-4 font-semibold text-gray-900">
                        {operator.name}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {operator.email}
                      </td>
                      <td className="px-4 py-4 text-sm text-gray-600">
                        {operator.createdAt
                          ? new Date(operator.createdAt).toLocaleDateString()
                          : "N/A"}
                      </td>
                      <td className="px-4 py-4">
                        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-800">
                          Pending
                        </span>
                      </td>
                      <td className="px-4 py-4 text-right">
                        <button
                          onClick={() => approveOperator(operator)}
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
      </section>
    </main>
  );
}
