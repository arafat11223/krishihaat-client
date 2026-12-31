"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { authClient } from "../lib/auth-client";
import {
  ArrowRight,
  Leaf,
  ShoppingBasket,
  Truck,
  ShieldCheck,
  Sprout,
  Wheat,
  Carrot,
  Apple,
  MapPin,
  CalendarDays,
  Star,
  Users,
  PackageCheck,
  TrendingUp,
  ChevronRight,
  Search
} from "lucide-react";

const crops = [
  { name: "Fresh Vegetables", subtitle: "Farm fresh greens", icon: Carrot, color: "bg-orange-50 text-orange-600" },
  { name: "Seasonal Fruits", subtitle: "Naturally delicious", icon: Apple, color: "bg-red-50 text-red-600" },
  { name: "Rice & Grains", subtitle: "Quality harvest", icon: Wheat, color: "bg-amber-50 text-amber-700" },
  { name: "Organic Produce", subtitle: "Pure and natural", icon: Sprout, color: "bg-green-50 text-green-700" }
];

const harvests = [
  {
    name: "Fresh Organic Tomatoes",
    location: "Rangpur, Bangladesh",
    date: "January 08, 2027",
    price: "৳45",
    unit: "/ kg",
    available: "320 kg available",
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=700&q=85"
  },
  {
    name: "Sweet Fresh Mango",
    location: "Rajshahi, Bangladesh",
    date: "January 12, 2027",
    price: "৳85",
    unit: "/ kg",
    available: "180 kg available",
    category: "Fruits",
    image: "https://images.unsplash.com/photo-1553279768-865429fa0078?w=700&q=85"
  },
  {
    name: "Premium Fresh Potatoes",
    location: "Bogura, Bangladesh",
    date: "January 10, 2027",
    price: "৳32",
    unit: "/ kg",
    available: "500 kg available",
    category: "Vegetables",
    image: "https://images.unsplash.com/photo-1518977676601-b53f82aba655?w=700&q=85"
  }
];

export default function Home() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();

  const user = session?.user as
    | { role?: string; name?: string }
    | undefined;

  async function handleLogout() {
    await authClient.signOut();
    router.push("/login");
    router.refresh();
  }

  const dashboardHref =
    user?.role === "admin"
      ? "/admin"
      : user?.role === "operator"
        ? "/operator"
        : user?.role === "user" ? "/orders" : "/batches";
return (
    <main className="min-h-screen bg-[#fbfcf8] text-[#183b2b]">
      <nav className="sticky top-0 z-50 border-b border-green-100 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-700 text-white">
              <Leaf size={23} />
            </div>
            <span className="text-2xl font-extrabold tracking-tight">Krishi<span className="text-green-600">Haat</span></span>
          </Link>

          <div className="hidden items-center gap-8 text-sm font-semibold text-gray-600 md:flex">
            <Link href="/" className="text-green-700">Home</Link>
            <Link href="/batches" className="transition hover:text-green-700">Explore Harvest</Link>
            <Link href="/about" className="transition hover:text-green-700">About Us</Link>
            <Link href="/contact" className="transition hover:text-green-700">Contact</Link>
          </div>

          <div className="flex items-center gap-3">
            {isPending ? (
              <span className="text-sm text-gray-500">Loading...</span>
            ) : session ? (
              <>
                <Link
                  href={dashboardHref}
                  className="rounded-xl px-4 py-2.5 text-sm font-bold text-green-800 transition hover:bg-green-50"
                >
                  {user?.role === "user" ? "My Orders" : "Dashboard"}
                </Link>
                <button
                  onClick={handleLogout}
                  className="rounded-xl bg-green-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-800"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hidden rounded-xl px-4 py-2.5 text-sm font-bold text-green-800 transition hover:bg-green-50 sm:block"
                >
                  Log In
                </Link>
                <Link
                  href="/register"
                  className="rounded-xl bg-green-700 px-5 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-800"
                >
                  Get Started
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#102f20] via-[#17462d]/95 to-[#17462d]/65" />
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1800&q=90')" }}
        />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-24 md:grid-cols-2 md:py-32 lg:px-8">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-green-300/30 bg-white/10 px-4 py-2 text-sm font-medium text-green-100 backdrop-blur">
              <Sprout size={16} />
              Growing a better agricultural future
            </div>
            <h1 className="text-4xl leading-tight font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              From Local Farms
              <span className="block text-[#b7e78b]">Straight to Your Home.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-green-50/85 sm:text-lg">
              Discover fresh harvests, support local farmers, and pre-order quality farm produce directly from the source.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/batches" className="inline-flex items-center gap-2 rounded-xl bg-[#b8e986] px-6 py-3.5 font-bold text-green-950 shadow-lg transition hover:bg-white">
                Explore Harvests <ArrowRight size={19} />
              </Link>
              <Link href="/register" className="rounded-xl border border-white/50 px-6 py-3.5 font-bold text-white transition hover:bg-white/10">
                Join as a Farmer
              </Link>
            </div>
            <div className="mt-12 flex flex-wrap gap-8 text-white">
              <div><p className="text-2xl font-extrabold">100%</p><p className="mt-1 text-xs text-green-100">Farm Direct</p></div>
              <div><p className="text-2xl font-extrabold">Fair</p><p className="mt-1 text-xs text-green-100">Farmer Pricing</p></div>
              <div><p className="text-2xl font-extrabold">Fresh</p><p className="mt-1 text-xs text-green-100">Quality Harvest</p></div>
            </div>
          </div>

          <div className="hidden justify-center md:flex">
            <div className="relative w-full max-w-md rounded-[2rem] border border-white/20 bg-white/10 p-4 shadow-2xl backdrop-blur-md">
              <div className="h-80 overflow-hidden rounded-[1.5rem]">
                <div className="h-full bg-cover bg-center" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542838132-92c53300491e?w=900&q=90')" }} />
              </div>
              <div className="absolute -bottom-6 -left-8 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl">
                <div className="rounded-xl bg-green-100 p-3 text-green-700"><ShoppingBasket size={25} /></div>
                <div><p className="text-sm font-extrabold text-gray-900">Fresh from farms</p><p className="text-xs text-gray-500">Delivered with care</p></div>
              </div>
              <div className="absolute -top-5 -right-5 rounded-2xl bg-[#b8e986] px-5 py-3 font-bold text-green-950 shadow-lg">
                <span className="block text-xl">100%</span>
                <span className="text-xs">Farm Fresh</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-2 text-sm font-bold tracking-widest text-green-700 uppercase">Explore Categories</p>
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">What are you looking for?</h2>
            <p className="mt-3 text-gray-500">Explore fresh produce from trusted local farmers.</p>
          </div>
          <Link href="/batches" className="flex items-center gap-1 text-sm font-bold text-green-700 hover:text-green-900">
            View all <ChevronRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
          {crops.map((crop) => {
            const Icon = crop.icon;
            return (
              <Link href="/batches" key={crop.name} className="group rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-green-200 hover:shadow-lg">
                <div className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${crop.color}`}>
                  <Icon size={28} />
                </div>
                <h3 className="font-extrabold">{crop.name}</h3>
                <p className="mt-2 text-sm text-gray-500">{crop.subtitle}</p>
                <div className="mt-5 flex items-center text-sm font-bold text-green-700">Explore <ArrowRight className="ml-2 transition group-hover:translate-x-1" size={16} /></div>
              </Link>
            );
          })}
        </div>
      </section>

      <section className="bg-[#f0f5eb] py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-sm font-bold tracking-widest text-green-700 uppercase">Fresh from the farm</p>
              <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">Featured Harvest Batches</h2>
              <p className="mt-3 text-gray-500">Pre-order your favourite harvest before it sells out.</p>
            </div>
            <Link href="/batches" className="flex items-center gap-2 rounded-xl border border-green-200 bg-white px-5 py-3 text-sm font-bold text-green-800 transition hover:bg-green-700 hover:text-white">
              Browse All Batches <ArrowRight size={17} />
            </Link>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {harvests.map((item) => (
              <article key={item.name} className="group overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="relative h-56 overflow-hidden">
                  <div className="h-full bg-cover bg-center transition duration-500 group-hover:scale-105" style={{ backgroundImage: `url('${item.image}')` }} />
                  <span className="absolute top-4 left-4 rounded-full bg-white px-3 py-1.5 text-xs font-bold text-green-800">{item.category}</span>
                  <span className="absolute right-4 bottom-4 rounded-lg bg-green-700 px-3 py-1.5 text-xs font-bold text-white">Open for order</span>
                </div>
                <div className="p-5">
                  <h3 className="text-xl font-extrabold">{item.name}</h3>
                  <div className="mt-3 flex items-center gap-2 text-sm text-gray-500"><MapPin size={15} className="text-green-700" />{item.location}</div>
                  <div className="mt-2 flex items-center gap-2 text-sm text-gray-500"><CalendarDays size={15} className="text-green-700" />Harvest: {item.date}</div>
                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-5">
                    <div><span className="text-2xl font-extrabold text-green-700">{item.price}</span><span className="text-sm text-gray-500">{item.unit}</span><p className="mt-1 text-xs text-gray-500">{item.available}</p></div>
                    <Link href="/batches" className="rounded-xl bg-green-50 px-4 py-3 text-sm font-bold text-green-800 transition hover:bg-green-700 hover:text-white">View Details</Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="mt-6 text-center text-xs text-gray-500">Demo harvest listings — live batch data will be connected to the backend.</p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="mb-2 text-sm font-bold tracking-widest text-green-700 uppercase">Why KrishiHaat?</p>
            <h2 className="text-3xl leading-tight font-extrabold sm:text-4xl">A better connection between farmers and families.</h2>
            <p className="mt-5 leading-8 text-gray-500">We make agricultural trade simpler, more transparent, and more rewarding for everyone.</p>
            <div className="mt-8 space-y-6">
              <div className="flex gap-4"><div className="rounded-xl bg-green-100 p-3 text-green-700"><ShieldCheck size={23} /></div><div><h3 className="font-extrabold">Trusted Farmer Network</h3><p className="mt-1 text-sm leading-6 text-gray-500">Verified operators help buyers shop with confidence.</p></div></div>
              <div className="flex gap-4"><div className="rounded-xl bg-green-100 p-3 text-green-700"><TrendingUp size={23} /></div><div><h3 className="font-extrabold">Fair & Transparent Pricing</h3><p className="mt-1 text-sm leading-6 text-gray-500">Clear harvest prices directly from the source.</p></div></div>
              <div className="flex gap-4"><div className="rounded-xl bg-green-100 p-3 text-green-700"><Truck size={23} /></div><div><h3 className="font-extrabold">Organised Harvest Delivery</h3><p className="mt-1 text-sm leading-6 text-gray-500">Track your order from confirmation to delivery.</p></div></div>
            </div>
          </div>
          <div className="relative h-96 overflow-hidden rounded-[2rem] bg-cover bg-center shadow-xl" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=1000&q=90')" }}>
            <div className="absolute inset-0 bg-gradient-to-t from-green-950/70 to-transparent" />
            <div className="absolute right-5 bottom-5 left-5 rounded-2xl bg-white/95 p-6 backdrop-blur">
              <div className="flex items-center gap-2 text-green-700"><Star size={17} fill="currentColor" /><Star size={17} fill="currentColor" /><Star size={17} fill="currentColor" /><Star size={17} fill="currentColor" /><Star size={17} fill="currentColor" /></div>
              <p className="mt-3 text-lg font-extrabold">Empowering local agriculture.</p>
              <p className="mt-1 text-sm text-gray-500">Building a stronger farm-to-home community.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-green-800 py-16 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 text-center sm:grid-cols-3 lg:px-8">
          <div><Users className="mx-auto mb-3 text-green-200" size={30} /><p className="text-3xl font-extrabold">Direct</p><p className="mt-2 text-sm text-green-100">Farmer to Buyer</p></div>
          <div><PackageCheck className="mx-auto mb-3 text-green-200" size={30} /><p className="text-3xl font-extrabold">Pre-Order</p><p className="mt-2 text-sm text-green-100">Plan Your Harvest</p></div>
          <div><ShieldCheck className="mx-auto mb-3 text-green-200" size={30} /><p className="text-3xl font-extrabold">Verified</p><p className="mt-2 text-sm text-green-100">Trusted Operators</p></div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="rounded-[2rem] bg-[#e7f1df] px-7 py-14 text-center sm:px-12">
          <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-green-700 text-white"><Sprout size={28} /></div>
          <h2 className="text-3xl font-extrabold sm:text-4xl">Are you a local farmer?</h2>
          <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-600">Bring your harvest closer to buyers. Join KrishiHaat and grow your agricultural business.</p>
          <Link href="/register" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-green-700 px-7 py-3.5 font-bold text-white transition hover:bg-green-900">Join as an Operator <ArrowRight size={18} /></Link>
        </div>
      </section>

      <footer className="bg-[#122d20] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:grid-cols-2 lg:grid-cols-4 lg:px-8">
          <div>
            <Link href="/" className="flex items-center gap-2 text-2xl font-extrabold"><Leaf className="text-green-300" />KrishiHaat</Link>
            <p className="mt-5 max-w-xs text-sm leading-7 text-green-100/70">Connecting local farmers and families through a smarter farm-to-home harvest platform.</p>
          </div>
          <div><h3 className="font-bold">Explore</h3><div className="mt-5 space-y-3 text-sm text-green-100/70"><Link className="block hover:text-white" href="/batches">Harvest Batches</Link><Link className="block hover:text-white" href="/about">About Us</Link><Link className="block hover:text-white" href="/register">Join KrishiHaat</Link></div></div>
          <div><h3 className="font-bold">Account</h3><div className="mt-5 space-y-3 text-sm text-green-100/70"><Link className="block hover:text-white" href="/login">Login</Link><Link className="block hover:text-white" href="/register">Register</Link><Link className="block hover:text-white" href="/dashboard">Dashboard</Link></div></div>
          <div><h3 className="font-bold">Our Mission</h3><p className="mt-5 text-sm leading-7 text-green-100/70">Fair opportunities for farmers. Fresh harvests for families. A stronger agricultural community.</p></div>
        </div>
        <div className="border-t border-white/10 px-5 py-6 text-center text-xs text-green-100/60">© 2026 KrishiHaat. All rights reserved. Built for a better harvest.</div>
      </footer>
    </main>
  );
}


