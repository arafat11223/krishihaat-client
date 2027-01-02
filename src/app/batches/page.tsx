"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type Crop = { _id: string; name: string };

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

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

export default function BatchesPage() {
  const [batches, setBatches] = useState<Batch[]>([]);
  const [search, setSearch] = useState(() => {
    if (typeof window === "undefined") return "";
    return new URLSearchParams(window.location.search).get("search") || "";
  });
  const [page, setPage] = useState(() => {
    if (typeof window === "undefined") return 1;
    const value = Number(new URLSearchParams(window.location.search).get("page"));
    return Number.isInteger(value) && value > 0 ? value : 1;
  });
  const [district, setDistrict] = useState(() =>
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("district") || ""
  );
  const [cropId, setCropId] = useState(() =>
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("cropId") || ""
  );
  const [minPrice, setMinPrice] = useState(() =>
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("minPrice") || ""
  );
  const [maxPrice, setMaxPrice] = useState(() =>
    typeof window === "undefined" ? "" : new URLSearchParams(window.location.search).get("maxPrice") || ""
  );
  const [sort, setSort] = useState(() =>
    typeof window === "undefined" ? "newest" : new URLSearchParams(window.location.search).get("sort") || "newest"
  );
  const [crops, setCrops] = useState<Crop[]>([]);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<Batch | null>(null);
  const [quantity, setQuantity] = useState("5");
  const [ordering, setOrdering] = useState(false);
  const [orderError, setOrderError] = useState("");

  useEffect(() => {
    let active = true;

    fetch(`${API}/api/crops`)
      .then((response) => response.json())
      .then((result) => {
        if (!active) return;
        const items = Array.isArray(result.data)
          ? result.data
          : result.data?.crops ?? [];
        setCrops(items);
      })
      .catch(() => {
        if (active) setCrops([]);
      });

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    let active = true;

    async function loadBatches() {
      setLoading(true);
      setError("");

      try {
        const params = new URLSearchParams({
          page: String(page),
          search: search.trim(),
          sort
        });

        if (district.trim()) params.set("district", district.trim());
        if (cropId) params.set("cropId", cropId);
        if (minPrice !== "") params.set("minPrice", minPrice);
        if (maxPrice !== "") params.set("maxPrice", maxPrice);

        const response = await fetch(`${API}/api/batches?${params.toString()}`);
        const result = await response.json();

        if (!response.ok) {
          throw new Error(result.message || "Could not load batches.");
        }

        if (!active) return;

        const items = Array.isArray(result.data) ? result.data : [];

        setBatches(items);
        setTotal(Number(result.total) || 0);
        setTotalPages(Math.max(1, Number(result.totalPages) || 1));

        const url = new URL(window.location.href);

        if (search.trim()) {
          url.searchParams.set("search", search.trim());
        } else {
          url.searchParams.delete("search");
        }

        const filters: Record<string, string> = {
          district: district.trim(),
          cropId,
          minPrice,
          maxPrice,
          sort
        };

        Object.entries(filters).forEach(([key, value]) => {
          if (value && !(key === "sort" && value === "newest")) {
            url.searchParams.set(key, value);
          } else {
            url.searchParams.delete(key);
          }
        });

        url.searchParams.set("page", String(page));
        window.history.replaceState({}, "", url.toString());
      } catch (err) {
        if (active) {
          setError(err instanceof Error ? err.message : "Something went wrong.");
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    loadBatches();

    return () => {
      active = false;
    };
  }, [search, district, cropId, minPrice, maxPrice, sort, page]);

  const quantityNumber = Number(quantity);

  const validQuantity =
    Number.isFinite(quantityNumber) &&
    quantityNumber >= (selected?.minimumOrderKg ?? 1) &&
    quantityNumber <= (selected?.availableKg ?? 0);

  const subtotal = selected ? quantityNumber * selected.pricePerKg : 0;
  const orderTotal = selected ? subtotal + selected.deliveryCharge : 0;

  async function handleOrder() {
    if (!selected || !validQuantity) return;

    setOrdering(true);
    setOrderError("");

    try {
      const tokenResponse = await fetch(`${API}/api/auth/token`, {
        method: "GET",
        credentials: "include",
      });

      if (!tokenResponse.ok) {
        throw new Error("Please login first to place an order.");
      }

      const tokenData = await tokenResponse.json();
      const token = tokenData.token;

      if (!token) {
        throw new Error("Authentication token unavailable. Please login again.");
      }

      const orderResponse = await fetch(`${API}/api/orders`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          batchId: selected._id,
          quantityKg: quantityNumber,
        }),
      });

      const orderResult = await orderResponse.json();

      if (!orderResponse.ok || !orderResult.success) {
        throw new Error(orderResult.message || "Order creation failed.");
      }

      const orderId = orderResult.data?._id || orderResult.data?.id;

      if (!orderId) {
        throw new Error("Order created but order ID was not returned.");
      }

      const paymentResponse = await fetch(
        `${API}/api/payments/${orderId}/initiate`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      const paymentResult = await paymentResponse.json();

      if (!paymentResponse.ok || !paymentResult.success) {
        throw new Error(paymentResult.message || "Payment initiation failed.");
      }

      const gatewayUrl =
        paymentResult.data?.GatewayPageURL ||
        paymentResult.data?.gatewayPageURL ||
        paymentResult.data?.gatewayUrl;

      if (!gatewayUrl) {
        throw new Error("Payment session created, but checkout URL was not returned.");
      }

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
      setOrderError(
        err instanceof Error ? err.message : "Order could not be completed."
      );
      setOrdering(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f6f9f3]">
      <header className="border-b border-green-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="text-2xl font-extrabold text-green-700">
            KrishiHaat
          </Link>
          <nav className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/" className="text-gray-600 hover:text-green-700">
              Home
            </Link>
            <Link href="/assistant" className="text-green-700 hover:text-green-800">
              Harvest Assistant
            </Link>
            <Link href="/login" className="text-green-700">
              Login
            </Link>
          </nav>
        </div>
      </header>

      <section className="mx-auto max-w-7xl px-5 py-12">
        <div className="mb-8">
          <p className="font-semibold text-green-700">FRESH FROM FARMERS</p>
          <h1 className="mt-2 text-4xl font-extrabold text-gray-900">
            Available Harvest Batches
          </h1>
          <p className="mt-3 text-gray-600">
            Explore fresh harvests and order directly from verified farmers.
          </p>
        </div>

        <div className="mb-8 grid gap-4 rounded-2xl border border-green-100 bg-white p-5 shadow-sm sm:grid-cols-2 lg:grid-cols-3">
          <input
            value={search}
            onChange={(event) => {
              setSearch(event.target.value);
              setPage(1);
            }}
            placeholder="Search by crop or district..."
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
          />

          <input
            value={district}
            onChange={(event) => {
              setDistrict(event.target.value);
              setPage(1);
            }}
            placeholder="Filter by district"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
          />

          <select
            value={cropId}
            onChange={(event) => {
              setCropId(event.target.value);
              setPage(1);
            }}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
          >
            <option value="">All crops</option>
            {crops.map((crop) => (
              <option key={crop._id} value={crop._id}>{crop.name}</option>
            ))}
          </select>

          <input
            type="number"
            min="0"
            value={minPrice}
            onChange={(event) => {
              setMinPrice(event.target.value);
              setPage(1);
            }}
            placeholder="Minimum price (৳/kg)"
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />

          <input
            type="number"
            min="0"
            value={maxPrice}
            onChange={(event) => {
              setMaxPrice(event.target.value);
              setPage(1);
            }}
            placeholder="Maximum price (৳/kg)"
            className="w-full rounded-lg border border-gray-300 px-4 py-3"
          />

          <select
            value={sort}
            onChange={(event) => {
              setSort(event.target.value);
              setPage(1);
            }}
            className="w-full rounded-lg border border-gray-300 bg-white px-4 py-3"
          >
            <option value="newest">Newest first</option>
            <option value="harvestDate">Harvest date</option>
            <option value="priceLow">Price: Low to High</option>
            <option value="priceHigh">Price: High to Low</option>
          </select>

          <button
            type="button"
            onClick={() => {
              setSearch("");
              setDistrict("");
              setCropId("");
              setMinPrice("");
              setMaxPrice("");
              setSort("newest");
              setPage(1);
            }}
            className="rounded-lg border border-green-200 px-4 py-3 font-semibold text-green-700 hover:bg-green-50 sm:col-span-2 lg:col-span-3"
          >
            Clear all filters
          </button>
        </div>

        {loading && (
          <p className="py-12 text-center text-gray-500">
            Loading fresh harvests...
          </p>
        )}

        {!loading && error && (
          <div className="rounded-xl border border-red-200 bg-red-50 p-6 text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && batches.length === 0 && (
          <div className="rounded-2xl border border-dashed border-green-300 bg-white p-12 text-center">
            <h2 className="text-xl font-bold text-gray-800">No batches found</h2>
            <p className="mt-2 text-gray-500">
              Try another search or check back later.
            </p>
          </div>
        )}

        {!loading && !error && batches.length > 0 && (
          <>
            <p className="mb-5 text-sm text-gray-500">
              {total} harvest batch(es) available
            </p>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {batches.map((batch) => (
                <article
                  key={batch._id}
                  className="overflow-hidden rounded-2xl border border-green-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <div className="bg-gradient-to-br from-green-700 to-lime-600 p-7 text-white">
                    <p className="text-sm font-medium text-green-100">
                      FRESH HARVEST
                    </p>
                    <h2 className="mt-2 text-2xl font-bold">{batch.title}</h2>
                    <p className="mt-2 text-sm text-green-100">
                      {batch.district}
                    </p>
                  </div>

                  <div className="space-y-3 p-6">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Price per kg</span>
                      <strong className="text-green-700">৳{batch.pricePerKg}</strong>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-500">Available</span>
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

                    <button
                      onClick={() => {
                        setSelected(batch);
                        setQuantity(String(batch.minimumOrderKg));
                        setOrderError("");
                      }}
                      disabled={batch.status !== "open" || batch.availableKg <= 0}
                      className="w-full rounded-lg bg-green-700 py-3 text-center font-semibold text-white hover:bg-green-800 disabled:bg-gray-400"
                    >
                      Order Now
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {!loading && !error && totalPages > 1 && (
          <div className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button
              disabled={page <= 1}
              onClick={() => setPage((current) => current - 1)}
              className="rounded-lg border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (pageNumber) => (
                <button
                  key={pageNumber}
                  onClick={() => setPage(pageNumber)}
                  aria-current={page === pageNumber ? "page" : undefined}
                  className={`min-w-10 rounded-lg border px-3 py-2 text-sm font-semibold ${
                    page === pageNumber
                      ? "border-green-700 bg-green-700 text-white"
                      : "border-green-200 bg-white text-green-700 hover:bg-green-50"
                  }`}
                >
                  {pageNumber}
                </button>
              )
            )}

            <button
              disabled={page >= totalPages}
              onClick={() => setPage((current) => current + 1)}
              className="rounded-lg border border-green-200 bg-white px-4 py-2 text-sm font-semibold text-green-700 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
            </button>

            <span className="ml-2 text-sm text-gray-500">
              Page {page} of {totalPages}
            </span>
          </div>
        )}
      </section>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">
          <div className="my-auto w-full max-w-md rounded-2xl bg-white p-7 shadow-xl">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-gray-900">Order Harvest</h2>
              <button
                onClick={() => setSelected(null)}
                className="text-2xl text-gray-500"
                aria-label="Close"
              >
                ×
              </button>
            </div>

            <p className="mt-2 font-semibold text-green-700">
              {selected.title} — {selected.district}
            </p>

            <label className="mt-6 block text-sm font-semibold text-gray-700">
              Quantity (kg)
            </label>
            <input
              type="number"
              min={selected.minimumOrderKg}
              max={selected.availableKg}
              step="1"
              value={quantity}
              onChange={(event) => setQuantity(event.target.value)}
              className="mt-2 w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-green-600"
            />

            <p className="mt-2 text-xs text-gray-500">
              Minimum: {selected.minimumOrderKg} kg · Available: {selected.availableKg} kg
            </p>

            <div className="mt-6 space-y-3 rounded-xl bg-gray-50 p-4 text-sm">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <strong>{validQuantity ? `৳${subtotal.toFixed(2)}` : "—"}</strong>
              </div>
              <div className="flex justify-between">
                <span>Delivery charge</span>
                <strong>৳{selected.deliveryCharge}</strong>
              </div>
              <div className="flex justify-between border-t pt-3 text-base">
                <strong>Total</strong>
                <strong className="text-green-700">
                  {validQuantity ? `৳${orderTotal.toFixed(2)}` : "—"}
                </strong>
              </div>
            </div>

            {!validQuantity && (
              <p className="mt-3 text-sm text-red-600">
                Enter a quantity within the available range.
              </p>
            )}

            {orderError && (
              <p role="alert" className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {orderError}
              </p>
            )}

            <button
              onClick={handleOrder}
              disabled={!validQuantity || ordering}
              className="mt-5 w-full rounded-lg bg-green-700 py-3 font-semibold text-white hover:bg-green-800 disabled:opacity-50"
            >
              {ordering ? "Processing..." : "Continue to Payment"}
            </button>

            <button
              onClick={() => setSelected(null)}
              className="mt-3 w-full py-2 text-sm text-gray-500"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </main>
  );
}


