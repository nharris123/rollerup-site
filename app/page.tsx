export const metadata = {
  title: "Roller Up — High-Throughput Car Wash POS",
  description: "LPR-first POS, handhelds, and analytics for high-volume operators.",
};

function ArrowRight({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className={className}>
      <path strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
    </svg>
  );
}

const features = [
  { title: "Instant LPR Memberships", desc: "License plate recognition turns your lanes into membership scanners—no stickers required." },
  { title: "Blazing-Fast POS", desc: "Stripe S700 handhelds + optimized workflows keep cars moving and cash flowing." },
  { title: "Operator-Grade Analytics", desc: "From conversion funnels to churn prevention—actionable dashboards out of the box." },
];

const Page: React.FC = () => {
  return (
    <main className="text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-slate-900 text-white grid place-items-center font-bold">RU</div>
            <span className="font-semibold tracking-tight">Roller Up</span>
          </div>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#features" className="hover:opacity-70">Features</a>
            <a href="#demo" className="hover:opacity-70">Demo</a>
            <a href="#contact" className="hover:opacity-70">Get a demo</a>
          </nav>
          <a href="#contact" className="rounded-xl bg-slate-900 text-white px-4 py-2 text-sm font-semibold">Talk to sales</a>
        </div>
      </header>

      {/* Hero with your video */}
      <section className="relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-2 gap-10 items-center py-16 md:py-24">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-xs mb-4">
              <span className="w-2 h-2 bg-emerald-500 rounded-full"></span>
              Live at high-volume sites today
            </div>
            <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
              The car wash POS built for memberships and speed
            </h1>
            <p className="mt-4 text-lg text-slate-600">
              Roller Up unifies LPR, POS, and analytics so your lanes move fast, your members are happy,
              and your revenue keeps climbing.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a href="#contact" className="rounded-xl bg-slate-900 text-white px-5 py-3 font-semibold inline-flex items-center gap-2">
                Get a demo <ArrowRight />
              </a>
              <a href="#features" className="rounded-xl border px-5 py-3 font-semibold">Explore features</a>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border bg-black">
              <video
                className="w-full h-full object-cover"
                src="/videos/rollerup-demo.mp4"
                muted
                playsInline
                autoPlay
                loop
              />
            </div>
            <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-emerald-200 blur-3xl rounded-full opacity-60" />
            <div className="absolute -top-6 -left-6 w-40 h-40 bg-indigo-200 blur-3xl rounded-full opacity-60" />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-12 md:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-center">Why operators switch to Roller Up</h2>
          <div className="mt-10 grid sm:grid-cols-2 md:grid-cols-3 gap-8">
            {features.map((f, i) => (
              <div key={i} className="rounded-2xl border bg-white p-6 shadow-sm">
                <h3 className="text-xl font-semibold">{f.title}</h3>
                <p className="mt-2 text-slate-600">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact placeholder */}
      <section id="contact" className="py-12 md:py-20 bg-slate-50 border-t">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-semibold text-center">Request a demo</h2>
          <p className="mt-2 text-slate-600 text-center">Tell us about your operation and we’ll tailor a walkthrough.</p>
          <form className="mt-8 grid gap-3 rounded-2xl border bg-white p-6 shadow-sm">
            <div className="grid md:grid-cols-2 gap-3">
              <input required placeholder="First name" className="rounded-xl border px-3 py-2" />
              <input placeholder="Last name" className="rounded-xl border px-3 py-2" />
              <input required type="email" placeholder="Work email" className="rounded-xl border px-3 py-2 md:col-span-2" />
              <input placeholder="Company" className="rounded-xl border px-3 py-2 md:col-span-2" />
            </div>
            <button className="mt-2 rounded-xl bg-slate-900 text-white px-4 py-3 font-semibold">Get a demo</button>
            <p className="text-xs text-slate-500">This is a placeholder form — we can wire it to your CRM when you’re ready.</p>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="font-semibold">Roller Up</div>
          <div className="text-sm text-slate-600">© {new Date().getFullYear()} Roller Up. All rights reserved.</div>
        </div>
      </footer>
    </main>
  );
};

export default Page;
