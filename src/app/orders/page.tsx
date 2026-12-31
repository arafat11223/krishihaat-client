"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Order = {
  _id: string;
  batchId: {
    title: string;
    district: string;
    harvestDate: string;
  } | null;
  quantityKg: number;
  unitPrice: number;
  subtotal: number;
  deliveryCharge: number;
  totalAmount: number;
  status: string;
  paymentStatus: string;
  createdAt: string;
};

export default function BuyerOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [paymentError, setPaymentError] = useState("");
  const [busyOrderId, setBusyOrderId] = useState("");

  const loadOrders = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const authResponse = await fetch(`${API}/api/auth/token`, {
        credentials: "include",
        cache: "no-store",
      });

      if (!authResponse.ok) {
        throw new Error("Please login to view your orders.");
      }

      const authData = await authResponse.json();

      if (!authData.token) {
        throw new Error("Login session unavailable. Please login again.");
      }

      const response = await fetch(`${API}/api/orders/mine`, {
        headers: {
          Authorization: `Bearer ${authData.token}`,
        },
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to load orders.");
      }

      setOrders(Array.isArray(result.data) ? result.data : []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  const handlePayment = async (orderId: string) => {
    if (busyOrderId) return;

    setBusyOrderId(orderId);
    setPaymentError("");

    try {
      const authResponse = await fetch(`${API}/api/auth/token`, {
        credentials: "include",
        cache: "no-store",
      });

      if (!authResponse.ok) {
        throw new Error("Please login again to continue payment.");
      }

      const authData = await authResponse.json();
      if (!authData.token) throw new Error("Login session unavailable.");

      const response = await fetch(
        `${API}/api/payments/${orderId}/initiate`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${authData.token}`,
          },
        }
      );

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || "Payment initiation failed.");
      }

      const gatewayUrl = result.data?.gatewayUrl;
      if (!gatewayUrl) throw new Error("Payment checkout URL was not returned.");

      const parsedUrl = new URL(gatewayUrl);
      const allowedHosts = [
        "sandbox.sslcommerz.com",
        "securepay.sslcommerz.com",
      ];

      if (
        parsedUrl.protocol !== "https:" ||
        !allowedHosts.includes(parsedUrl.hostname)
      ) {
        throw new Error("Invalid payment gateway URL.");
      }

      window.location.assign(parsedUrl.toString());
    } catch (err) {
      setPaymentError(
        err instanceof Error ? err.message : "Payment could not be started."
      );
      setBusyOrderId("");
    }
  };

  const paidOrders = orders.filter(
    (order) => order.paymentStatus === "paid"
  ).length;

  const totalPaid = orders
    .filter((order) => order.paymentStatus === "paid")
    .reduce((sum, order) => sum + order.totalAmount, 0);

  return (
    <main className="min-h-screen bg-[#f6f9f3]">
      <header className="border-b border-green-100 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-extrabold text-green-700">
            KrishiHaat
          </Link>
          <Link href="/batches" className="font-semibold text-green-700">
            Browse Harvests
          </Link>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="font-bold text-green-700">BUYER WORKSPACE</p>
            <h1 className="mt-2 text-3xl font-extrabold text-gray-900">
              My Orders
            </h1>
            <p className="mt-2 text-gray-600">
              Track your orders and payment status.
            </p>
          </div>

          <button
            onClick={() => void loadOrders()}
            disabled={loading}
            className="rounded-xl bg-green-700 px-5 py-3 font-bold text-white disabled:opacity-50"
          >
            {loading ? "Loading..." : "Refresh Orders"}
          </button>
        </div>

        <div className="my-8 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border bg-white p-5">
            <p className="text-sm text-gray-500">Total Orders</p>
            <p className="mt-2 text-3xl font-bold">{orders.length}</p>
          </div>
          <div className="rounded-2xl border bg-white p-5">
            <p className="text-sm text-gray-500">Paid Orders</p>
            <p className="mt-2 text-3xl font-bold text-green-700">
              {paidOrders}
            </p>
          </div>
          <div className="rounded-2xl border bg-white p-5">
            <p className="text-sm text-gray-500">Total Paid</p>
            <p className="mt-2 text-3xl font-bold">
              ৳{totalPaid.toLocaleString("en-BD")}
            </p>
          </div>
        </div>

        {error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-5 text-red-700">
            <p>{error}</p>
            <Link href="/login" className="mt-2 inline-block font-bold underline">
              Login
            </Link>
          </div>
        )}

        {loading && (
          <div className="rounded-xl bg-white p-10 text-center text-gray-500">
            Loading your orders...
          </div>
        )}

        {!loading && !error && orders.length === 0 && (
          <div className="rounded-xl bg-white p-10 text-center">
            <h2 className="text-xl font-bold">No orders yet</h2>
            <p className="mt-2 text-gray-500">
              Browse available harvests to place your first order.
            </p>
            <Link
              href="/batches"
              className="mt-5 inline-block rounded-xl bg-green-700 px-6 py-3 font-bold text-white"
            >
              Browse Harvests
            </Link>
          </div>
        )}

        {!loading && orders.length > 0 && (
          <div className="space-y-5">
            {orders.map((order) => (
              <article key={order._id} className="rounded-2xl border bg-white p-5">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">
                      {order.batchId?.title || "Harvest batch unavailable"}
                    </h2>
                    <p className="mt-1 text-sm text-gray-500">
                      {order.batchId?.district || "Location unavailable"}
                    </p>
                  </div>
                  <div className="text-sm">
                    <p>
                      Payment: <strong>{order.paymentStatus}</strong>
                    </p>
                    <p className="mt-1">
                      Order: <strong>{order.status}</strong>
                    </p>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  <div>
                    <p className="text-xs text-gray-500">Quantity</p>
                    <p className="mt-1 font-bold">{order.quantityKg} kg</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Price per kg</p>
                    <p className="mt-1 font-bold">৳{order.unitPrice}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Delivery</p>
                    <p className="mt-1 font-bold">৳{order.deliveryCharge}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">Total Amount</p>
                    <p className="mt-1 font-bold text-green-700">
                      ৳{order.totalAmount}
                    </p>
                  </div>
                </div>

                {paymentError && busyOrderId === "" && (
                  <p className="mt-3 text-sm text-red-600">{paymentError}</p>
                )}

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                  <p className="break-all text-xs text-gray-400">
                    Order ID: {order._id}
                  </p>

                  {order.status === "pending" && order.paymentStatus === "pending" && (
                    <button
                      onClick={() => void handlePayment(order._id)}
                      disabled={Boolean(busyOrderId)}
                      className="rounded-xl bg-green-700 px-5 py-3 font-bold text-white hover:bg-green-800 disabled:opacity-50"
                    >
                      {busyOrderId === order._id
                        ? "Connecting to payment..."
                        : "Pay Now / Retry Payment"}
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}