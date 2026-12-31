import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="max-w-md text-center">
        <p className="text-7xl font-bold text-green-700">404</p>
        <h1 className="mt-5 text-2xl font-bold text-gray-900">
          Page Not Found
        </h1>
        <p className="mt-3 text-gray-600">
          Sorry, the page you are looking for does not exist or may have moved.
        </p>
        <Link
          href="/"
          className="mt-7 inline-block rounded-lg bg-green-700 px-6 py-3 font-semibold text-white transition hover:bg-green-800"
        >
          Back to Home
        </Link>
      </div>
    </main>
  );
}
