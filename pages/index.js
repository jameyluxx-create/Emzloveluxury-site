import React from "react";

export default function HomePage() {
  return (
    <main className="min-h-screen bg-zinc-50 text-zinc-900 flex flex-col">
      {/* Header */}
      <header className="bg-white border-b border-zinc-200 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">emzloveluxury.com</h1>
          <p className="text-sm text-zinc-600">Authentic. Loved. Ready.</p>
        </div>
        <nav className="flex flex-wrap gap-3 text-sm text-zinc-700">
          <a href="#shop" className="hover:text-zinc-900">Shop</a>
          <a href="#live" className="hover:text-zinc-900">Live Sales</a>
          <a href="#about" className="hover:text-zinc-900">About</a>
          <a href="#contact" className="hover:text-zinc-900">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="bg-gradient-to-br from-pink-50 via-white to-amber-50 border-b border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-6">
            <h2 className="text-4xl font-bold leading-tight">
              Luxury you can actually hold.
              <span className="block text-pink-600 font-semibold">Authentic. Loved. Ready.</span>
            </h2>
            <p className="text-base text-zinc-700 leading-relaxed">
              Chanel, Gucci, Louis Vuitton, Chloé, Burberry, Coach, Miu Miu, and more — each piece
              is part of a curated collection lovingly selected to offer you the finest in luxury
              products.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#shop" className="px-4 py-2 rounded-2xl bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800">
                Shop Latest Drop
              </a>
              <a href="#live" className="px-4 py-2 rounded-2xl border border-zinc-900 text-zinc-900 text-sm font-medium hover:bg-zinc-900 hover:text-white transition-colors">
                Watch Live Sale
              </a>
            </div>
            <div className="flex flex-col text-xs text-zinc-500 leading-relaxed">
              <span>✔ Real bags, real condition — we show it all on camera</span>
              <span>✔ Certificates of authenticity available</span>
              <span>✔ U.S. shipping from Florida</span>
            </div>
          </div>
        </div>
      </section>

      {/* Shop */}
      <section id="shop" className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 flex flex-col gap-3">
          <h3 className="text-xl font-semibold">Shop the Drop</h3>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Limited-quantity pieces, each inspected, documented, and graded for clarity.
          </p>
          <a href="#contact" className="self-start px-4 py-2 rounded-2xl bg-zinc-900 text-white text-sm font-medium hover:bg-zinc-800">
            View All Inventory
          </a>
        </div>

        <div className="md:col-span-2 grid sm:grid-cols-2 gap-6">
          {[
            { name: "Burberry Blue Label Tote", details: "Rare colorway", price: "$145" },
            { name: "Prada Saffiano Wallet", details: "Classic style", price: "$110" },
          ].map((item) => (
            <div key={item.name} className="rounded-2xl border border-zinc-200 bg-white shadow-sm p-4 flex flex-col gap-4">
              <div className="aspect-[4/3] rounded-xl bg-gradient-to-br from-zinc-200 to-zinc-100 flex items-center justify-center text-[11px] text-zinc-600 text-center p-2">
                {item.name}
              </div>
              <div className="flex flex-col gap-1">
                <div className="text-sm font-semibold">{item.name}</div>
                <div className="text-xs text-zinc-500">{item.details}</div>
                <div className="text-sm font-medium">{item.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Live Sales */}
      <section id="live" className="bg-white border-y border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-center">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold">Live Claim Sales & Flash Auctions</h3>
            <p className="text-sm text-zinc-600 leading-relaxed">
              We go live to show condition honestly under bright light — no filters, no mystery boxes.
              You see the stitching, the corners, and the hardware in real time.
            </p>
            <ul className="text-sm text-zinc-700 list-disc pl-4 space-y-1">
              <li>Whatnot / Instagram Live / Facebook Live ready</li>
              <li>Lightning “flash” pricing on select pieces</li>
              <li>U.S. shipping from Florida after each show</li>
            </ul>
            <a href="#contact" className="px-4 py-2 rounded-2xl border border-zinc-900 text-zinc-900 text-sm font-medium hover:bg-zinc-900 hover:text-white transition-colors w-fit">
              Get Live Schedule
            </a>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 shadow-inner text-center text-[11px] text-zinc-600">
            <div className="aspect-video rounded-xl bg-gradient-to-br from-zinc-200 to-zinc-100 flex items-center justify-center">
              Live video preview / next show countdown
            </div>
            <p className="mt-2 text-zinc-500">Your livestream window or schedule will appear here.</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="bg-white border-y border-zinc-200">
        <div className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10 items-start">
          <div className="flex flex-col gap-4">
            <h3 className="text-xl font-semibold">Who We Are</h3>
            <p className="text-sm text-zinc-600">
              We’re a two-person team passionate about timeless luxury. Emmy is the collector and curator.
              Jamey manages operations and logistics. Together: emzloveluxury.com.
            </p>
            <p className="text-sm text-zinc-600">
              Every single piece is inspected, cataloged, and graded A/B/C so you know exactly what you’re getting.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-zinc-50 p-4 shadow-inner text-sm text-zinc-700">
            <p className="font-semibold text-base">We value authenticity and honesty above all.</p>
            <ul className="list-disc pl-4 mt-2 space-y-1">
              <li>We show flaws under bright light.</li>
              <li>We clearly grade each item’s condition.</li>
              <li>We log cost and provenance internally for accountability.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-16 grid md:grid-cols-2 gap-10">
        <div className="flex flex-col gap-4">
          <h3 className="text-xl font-semibold">Get First Dibs</h3>
          <p className="text-sm text-zinc-600">
            Want early access to live sale lineups and flash deals? Drop your email.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 text-sm">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 rounded-2xl border border-zinc-300 px-4 py-2 focus:outline-none focus:ring-2 focus:ring-zinc-900/10"
            />
            <button className="px-4 py-2 rounded-2xl bg-zinc-900 text-white font-medium hover:bg-zinc-800">
              Notify Me
            </button>
          </form>
          <p className="text-[11px] text-zinc-500">We don’t spam. We just send pretty bags.</p>
        </div>

        <div className="text-xs text-zinc-500 leading-relaxed">
          <p className="font-medium text-zinc-900 text-sm">emzloveluxury.com</p>
          <p>Deltona, Florida</p>
          <p className="font-medium text-zinc-900 text-sm mt-2">Contact</p>
          <p>DM during live shows or email info@emzloveluxury.com</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-zinc-200 bg-white text-[11px] text-zinc-500 text-center py-6">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-2">
          <span>© {new Date().getFullYear()} emzloveluxury.com. All rights reserved.</span>
          <span>Authentic • Loved • Ready</span>
        </div>
      </footer>
    </main>
  );
}
