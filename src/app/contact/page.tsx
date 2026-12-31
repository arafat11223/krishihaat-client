import Link from "next/link";
import type { Metadata } from "next";
import { Leaf, ShoppingBasket, UserRound, HelpCircle, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Contact Us | KrishiHaat",
  description: "Find help and guidance for using the KrishiHaat farm-to-home platform."
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#fbfcf8] text-[#183b2b]">
      <nav className="border-b border-green-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold">
            <Leaf className="text-green-700" /> Krishi<span className="text-green-600">Haat</span>
          </Link>
          <div className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/batches" className="hover:text-green-700">Harvests</Link>
            <Link href="/about" className="hover:text-green-700">About Us</Link>
            <Link href="/" className="text-green-700">Home</Link>
          </div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-[#123522] to-green-800 px-5 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold sm:text-5xl">Contact & Support</h1>
        <p className="mx-auto mt-5 max-w-2xl leading-8 text-green-50">
          Need help using KrishiHaat? Find the right place to start with the guidance below.
        </p>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-20">
        <div className="grid gap-6 md:grid-cols-2">
          <article className="rounded-2xl border border-green-100 bg-white p-8 shadow-sm">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
              <ShoppingBasket size={28} />
            </div>
            <h2 className="text-xl font-extrabold">Buyer Support</h2>
            <p className="mt-3 leading-7 text-gray-600">
              Browse harvest batches, review order details, and track your order and payment status from My Orders.
            </p>
            <Link href="/orders" className="mt-6 inline-flex items-center gap-2 font-bold text-green-700 hover:text-green-900">
              View My Orders <ArrowRight size={17} />
            </Link>
          </article>

          <article className="rounded-2xl border border-green-100 bg-white p-8 shadow-sm">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
              <UserRound size={28} />
            </div>
            <h2 className="text-xl font-extrabold">Operator Support</h2>
            <p className="mt-3 leading-7 text-gray-600">
              Registered operators can access their dashboard to manage harvest batches and update batch progress.
            </p>
            <Link href="/operator" className="mt-6 inline-flex items-center gap-2 font-bold text-green-700 hover:text-green-900">
              Operator Dashboard <ArrowRight size={17} />
            </Link>
          </article>

          <article className="rounded-2xl border border-green-100 bg-white p-8 shadow-sm md:col-span-2">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-100 text-green-700">
              <HelpCircle size={28} />
            </div>
            <h2 className="text-xl font-extrabold">Account & Platform Help</h2>
            <p className="mt-3 leading-7 text-gray-600">
              For account access, start by signing in with your registered account. New users can create an account to explore the platform.
              Operator accounts require administrator verification before publishing harvest batches.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/login" className="rounded-xl bg-green-700 px-5 py-3 font-bold text-white hover:bg-green-800">Log In</Link>
              <Link href="/register" className="rounded-xl border border-green-200 px-5 py-3 font-bold text-green-800 hover:bg-green-50">Create Account</Link>
            </div>
          </article>
        </div>

        <div className="mt-10 rounded-2xl bg-[#eaf3e4] p-7 text-center">
          <h2 className="text-xl font-extrabold">Explore KrishiHaat</h2>
          <p className="mt-3 text-gray-600">Discover available harvest batches and learn more about our platform.</p>
          <div className="mt-6 flex flex-wrap justify-center gap-4">
            <Link href="/batches" className="inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800">
              Browse Harvests <ArrowRight size={17} />
            </Link>
            <Link href="/about" className="rounded-xl border border-green-300 px-6 py-3 font-bold text-green-800 hover:bg-white">
              About KrishiHaat
            </Link>
          </div>
        </div>
      </section>

      <footer className="bg-[#122d20] px-5 py-8 text-center text-sm text-green-100/70">
        © 2026 KrishiHaat. All rights reserved.
        <div className="mt-3 flex justify-center gap-6">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/about" className="hover:text-white">About Us</Link>
          <Link href="/batches" className="hover:text-white">Harvests</Link>
        </div>
      </footer>
    </main>
  );
}
