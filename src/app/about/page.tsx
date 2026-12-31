import Link from "next/link";
import type { Metadata } from "next";
import { Leaf, Sprout, Users, ShieldCheck, TrendingUp, ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "About Us | KrishiHaat",
  description: "Learn about KrishiHaat and our mission to connect local farmers with buyers across Bangladesh."
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#fbfcf8] text-[#183b2b]">
      <nav className="border-b border-green-100 bg-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-5">
          <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold">
            <Leaf className="text-green-700" /> Krishi<span className="text-green-600">Haat</span>
          </Link>
          <div className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/batches" className="hover:text-green-700">Harvests</Link>
            <Link href="/contact" className="hover:text-green-700">Contact</Link>
            <Link href="/" className="text-green-700">Home</Link>
          </div>
        </div>
      </nav>

      <section className="bg-gradient-to-r from-[#123522] to-green-800 px-5 py-20 text-center text-white">
        <Sprout className="mx-auto mb-5 text-green-300" size={42} />
        <p className="mb-3 text-sm font-bold uppercase tracking-[0.2em] text-green-200">Who We Are</p>
        <h1 className="text-4xl font-extrabold sm:text-5xl">About KrishiHaat</h1>
        <p className="mx-auto mt-6 max-w-2xl leading-8 text-green-50">
          Connecting local farmers and families through a smarter farm-to-home harvest platform.
        </p>
      </section>

      <section className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:grid-cols-2 md:items-center">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-green-700">Our Story</p>
          <h2 className="text-3xl font-extrabold leading-tight">Making agricultural trade simpler and more transparent.</h2>
          <p className="mt-6 leading-8 text-gray-600">
            KrishiHaat is a farm-to-home harvest pre-order platform designed to connect buyers with local agricultural producers.
            Buyers can explore available harvest batches, review prices and harvest dates, and place orders directly through the platform.
          </p>
          <p className="mt-4 leading-8 text-gray-600">
            Farmers and operators can publish harvest batches after verification. Buyers can follow their orders and payment status from their account.
          </p>
          <Link href="/batches" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-700 px-6 py-3 font-bold text-white hover:bg-green-800">
            Explore Harvests <ArrowRight size={18} />
          </Link>
        </div>
        <div className="rounded-[2rem] bg-[#eaf3e4] p-8 sm:p-10">
          <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-700 text-white">
            <Leaf size={28} />
          </div>
          <h2 className="text-2xl font-extrabold">Our Mission</h2>
          <p className="mt-4 leading-8 text-gray-600">
            To create a more organised connection between farmers and buyers, encourage transparent pricing, and make harvest pre-ordering easier.
          </p>
        </div>
      </section>

      <section className="bg-[#f0f5eb] px-5 py-20">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 text-center">
            <p className="text-sm font-bold uppercase tracking-widest text-green-700">What We Focus On</p>
            <h2 className="mt-3 text-3xl font-extrabold">Building a better farm-to-home experience</h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: Users, title: "Direct Connection", description: "Help buyers discover harvest batches published by local agricultural operators." },
              { icon: ShieldCheck, title: "Verified Operators", description: "Operator verification helps build a more trusted marketplace." },
              { icon: TrendingUp, title: "Transparent Pricing", description: "Display harvest prices, quantities, minimum orders and delivery charges clearly." }
            ].map((item) => {
              const Icon = item.icon;
              return (
                <article key={item.title} className="rounded-2xl border border-green-100 bg-white p-7 shadow-sm">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-700">
                    <Icon size={25} />
                  </div>
                  <h3 className="text-xl font-extrabold">{item.title}</h3>
                  <p className="mt-3 leading-7 text-gray-600">{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="px-5 py-16 text-center">
        <h2 className="text-3xl font-extrabold">Discover what is growing near you.</h2>
        <p className="mt-4 text-gray-600">Explore available harvest batches on KrishiHaat.</p>
        <Link href="/batches" className="mt-7 inline-flex items-center gap-2 rounded-xl bg-green-700 px-7 py-3.5 font-bold text-white hover:bg-green-800">
          Browse Harvests <ArrowRight size={18} />
        </Link>
      </section>

      <footer className="bg-[#122d20] px-5 py-8 text-center text-sm text-green-100/70">
        © 2026 KrishiHaat. All rights reserved.
        <div className="mt-3 flex justify-center gap-6">
          <Link href="/" className="hover:text-white">Home</Link>
          <Link href="/contact" className="hover:text-white">Contact</Link>
          <Link href="/batches" className="hover:text-white">Harvests</Link>
        </div>
      </footer>
    </main>
  );
}
