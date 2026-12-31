import Link from "next/link";

export default function PaymentSuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-green-50 p-5">
      <div className="w-full max-w-md rounded-2xl bg-white p-10 text-center shadow-lg">
        <div className="text-5xl text-green-600">✓</div>
        <h1 className="mt-5 text-3xl font-bold text-gray-900">Payment Successful</h1>
        <p className="mt-3 text-gray-600">Your payment has been validated. Thank you for ordering from KrishiHaat.</p>
        <Link href="/batches" className="mt-7 inline-block rounded-lg bg-green-700 px-7 py-3 font-semibold text-white">Explore More Batches</Link>
      </div>
    </main>
  );
}
