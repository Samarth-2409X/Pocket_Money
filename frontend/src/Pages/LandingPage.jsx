import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

export default function LandingPage() {
  const navigate = useNavigate();

  useEffect(() => {
    const els = document.querySelectorAll(".fade-up");
    els.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition = `opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s, transform 0.6s cubic-bezier(0.16, 1, 0.3, 1) ${i * 0.08}s`;
      setTimeout(() => {
        el.style.opacity = "1";
        el.style.transform = "translateY(0)";
      }, 60 + i * 80);
    });
  }, []);

  const users = ["Varun", "Nikhil", "Harish", "Ankush", "Irfan"];

  const features = [
    { num: "01", title: "Instant Transfers", desc: "Send money to any user in one click. Balances sync in real time across all accounts." },
    { num: "02", title: "JWT Auth", desc: "Secure login with hashed passwords. Session tokens keep your account protected." },
    { num: "03", title: "Transaction History", desc: "Every rupee tracked. Filter by sent or received with a clean history view." },
    { num: "04", title: "QR Payments", desc: "Scan any user's QR code to pay instantly — no searching required." },
  ];

  const stack = ["React", "Node.js", "Express", "MongoDB", "Mongoose", "JWT", "Tailwind CSS", "Vite"];

  return (
    <div
      className="min-h-screen bg-white text-black overflow-x-hidden selection:bg-black selection:text-white"
      style={{ fontFamily: "'DM Sans', system-ui, sans-serif" }}
    >
      {/* Subtle monochrome grid & top fade */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #000000 1px, transparent 1px), linear-gradient(to bottom, #000000 1px, transparent 1px)",
            backgroundSize: "64px 64px",
          }}
        />
        <div
          className="absolute top-0 left-0 right-0 h-[400px]"
          style={{
            background: "radial-gradient(ellipse at top, rgba(0,0,0,0.03) 0%, transparent 70%)",
          }}
        />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-6 md:px-12 py-5 border-b border-zinc-200 bg-white/80 backdrop-blur-md sticky top-0">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => navigate("/")}>
          <div className="w-9 h-9 rounded-lg bg-black flex items-center justify-center text-white font-black text-lg">
            ₹
          </div>
          <span className="font-semibold text-base tracking-tight text-black">Pocket Money</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/signin")}
            className="px-4 py-2 text-sm text-zinc-600 hover:text-black transition-colors rounded-lg"
          >
            Sign in
          </button>
          <button
            onClick={() => navigate("/signup")}
            className="px-4 py-2 text-sm font-medium bg-black text-white rounded-lg hover:bg-zinc-800 transition-all active:scale-95"
          >
            Get started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center text-center px-6 pt-24 pb-20 max-w-5xl mx-auto">
        <div className="fade-up inline-flex items-center gap-2.5 border border-zinc-200 bg-zinc-50 text-zinc-700 text-xs px-4 py-1.5 rounded-full mb-8 tracking-wide">
          <span className="w-1.5 h-1.5 bg-black rounded-full animate-pulse" />
          Full-stack MERN project · Open source
        </div>

        <h1 className="fade-up text-5xl sm:text-6xl md:text-7xl font-bold leading-[1.03] tracking-tighter mb-6">
          <span className="text-black">Send money.</span>
          <br />
          <span className="text-zinc-500">No friction.</span>
          <br />
          <span className="text-zinc-300">No delays.</span>
        </h1>

        <p className="fade-up text-zinc-600 text-base md:text-lg max-w-md mb-10 leading-relaxed font-normal">
          A minimal peer-to-peer wallet built on the MERN stack. Sign up, get a balance, and send money to anyone instantly.
        </p>

        <div className="fade-up flex flex-wrap gap-3 justify-center mb-20">
          <button
            onClick={() => navigate("/signup")}
            className="px-7 py-3.5 bg-black text-white font-semibold text-sm rounded-xl hover:bg-zinc-800 transition-all hover:-translate-y-0.5 active:translate-y-0 shadow-sm"
          >
            Create free account →
          </button>
          <button
            onClick={() => navigate("/signin")}
            className="px-7 py-3.5 border border-zinc-200 bg-white text-zinc-700 text-sm font-medium rounded-xl hover:bg-zinc-50 hover:border-zinc-400 hover:text-black transition-all"
          >
            Sign in instead
          </button>
        </div>

        {/* Dashboard Mockup */}
        <div className="fade-up w-full max-w-2xl">
          <div className="relative p-[1px] rounded-2xl bg-gradient-to-b from-zinc-300 to-zinc-200 shadow-2xl shadow-zinc-200/70">
            <div className="bg-white rounded-2xl overflow-hidden">
              {/* Browser Chrome */}
              <div className="flex items-center gap-3 px-4 py-3 border-b border-zinc-200 bg-zinc-50">
                <div className="flex gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                  <div className="w-2.5 h-2.5 rounded-full bg-zinc-300" />
                </div>
                <div className="flex-1 bg-white border border-zinc-200 rounded-md px-3 py-1 text-[11px] text-zinc-500 text-center font-mono">
                  pocketmoney.vercel.app/dashboard
                </div>
                <div className="w-2 h-2 rounded-full bg-black" />
              </div>

              {/* App UI */}
              <div className="p-5 sm:p-6">
                <div className="flex items-center justify-between mb-6 pb-4 border-b border-zinc-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-7 h-7 bg-black rounded-md flex items-center justify-center text-white font-black text-sm">
                      ₹
                    </div>
                    <span className="text-black font-semibold text-sm">Pocket Money</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="text-[11px] text-zinc-400 uppercase tracking-wider">Balance</p>
                      <p className="text-sm font-semibold text-black font-mono">₹3,715.51</p>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-xs text-black font-semibold">
                      S
                    </div>
                  </div>
                </div>

                {/* Search Bar */}
                <div className="bg-zinc-50 border border-zinc-200 rounded-lg px-4 py-2.5 mb-5 text-xs text-zinc-400 text-left flex items-center justify-between">
                  <span>Search users...</span>
                  <span className="text-[10px] border border-zinc-200 bg-white px-1.5 py-0.5 rounded text-zinc-500">
                    ⌘K
                  </span>
                </div>

                {/* User Rows */}
                <p className="text-[11px] text-zinc-400 font-medium mb-3 text-left uppercase tracking-widest">
                  Contacts
                </p>
                <div className="flex flex-col gap-2">
                  {users.map((name) => (
                    <div
                      key={name}
                      className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-white border border-zinc-200 hover:border-black/30 hover:bg-zinc-50 transition-all group"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200 flex items-center justify-center text-xs font-medium text-black">
                          {name[0]}
                        </div>
                        <span className="text-sm text-zinc-700 group-hover:text-black transition-colors">
                          {name}
                        </span>
                      </div>
                      <button className="text-xs bg-black text-white px-3.5 py-1.5 rounded-lg hover:bg-zinc-800 transition-all font-medium">
                        Send Money
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <div className="relative z-10 border-y border-zinc-200 bg-zinc-50 py-10">
        <div className="max-w-4xl mx-auto grid grid-cols-3 divide-x divide-zinc-200">
          {[
            { val: "< 1s", label: "Transfer speed" },
            { val: "MERN", label: "Full stack" },
            { val: "100%", label: "Open source" },
          ].map((s) => (
            <div key={s.label} className="text-center px-6">
              <p className="text-2xl md:text-3xl font-bold text-black tracking-tight mb-1">
                {s.val}
              </p>
              <p className="text-[11px] text-zinc-500 uppercase tracking-widest">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Features */}
      <section className="relative z-10 px-6 py-24 max-w-5xl mx-auto">
        <p className="text-center text-xs tracking-widest text-zinc-500 uppercase mb-3">
          Capabilities
        </p>
        <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight text-black mb-14">
          Built like a real product
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((f) => (
            <div
              key={f.title}
              className="group bg-white border border-zinc-200 rounded-2xl p-6 hover:border-black/40 hover:shadow-lg hover:shadow-zinc-200/50 transition-all hover:-translate-y-1 cursor-default"
            >
              <div className="text-xs font-mono text-zinc-400 group-hover:text-black transition-colors mb-8 border-b border-zinc-100 pb-3 flex justify-between items-center">
                <span>{f.num}</span>
                <span className="opacity-0 group-hover:opacity-100 transition-opacity">↗</span>
              </div>
              <h3 className="text-black font-semibold text-sm mb-2">{f.title}</h3>
              <p className="text-zinc-500 text-xs leading-relaxed group-hover:text-zinc-700 transition-colors">
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="relative z-10 px-6 py-20 max-w-2xl mx-auto">
        <p className="text-center text-xs tracking-widest text-zinc-500 uppercase mb-3">Workflow</p>
        <h2 className="text-center text-3xl md:text-4xl font-bold tracking-tight text-black mb-14">
          Up in 3 steps
        </h2>

        <div className="relative">
          <div className="absolute left-[19px] top-10 bottom-10 w-px bg-gradient-to-b from-zinc-400 via-zinc-200 to-transparent" />

          {[
            {
              n: "01",
              title: "Create your account",
              desc: "Register with name, email and password. A wallet is created automatically with a random starting balance — ready to use.",
            },
            {
              n: "02",
              title: "Find someone to pay",
              desc: "Search any registered user by name from the dashboard. Your full contact list is always visible.",
            },
            {
              n: "03",
              title: "Send & track",
              desc: "Enter an amount, hit send. Both balances update instantly and the transaction is logged with timestamp.",
            },
          ].map((s) => (
            <div key={s.n} className="flex gap-6 mb-10 last:mb-0">
              <div className="flex flex-col items-center">
                <div className="w-10 h-10 min-w-[40px] rounded-full bg-white border border-zinc-300 flex items-center justify-center text-xs font-mono font-semibold text-black shadow-sm">
                  {s.n}
                </div>
              </div>
              <div className="pt-1.5">
                <h4 className="text-black font-semibold text-base mb-1.5">{s.title}</h4>
                <p className="text-zinc-600 text-sm leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Tech stack & Final CTA */}
      <section className="relative z-10 px-6 py-20 text-center border-t border-zinc-200">
        <p className="text-xs tracking-widest text-zinc-500 uppercase mb-3">Architecture</p>
        <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-black mb-10">
          Technologies used
        </h2>
        <div className="flex flex-wrap gap-2.5 justify-center max-w-2xl mx-auto mb-20">
          {stack.map((t) => (
            <span
              key={t}
              className="bg-zinc-50 border border-zinc-200 hover:border-black/40 text-zinc-600 hover:text-black text-xs font-mono px-4 py-2 rounded-lg transition-all cursor-default"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Final CTA */}
        <div className="max-w-xl mx-auto bg-zinc-50 border border-zinc-200 rounded-3xl px-8 sm:px-12 py-12 relative overflow-hidden">
          <p className="text-3xl md:text-4xl font-bold tracking-tight text-black mb-3">
            Try it yourself
          </p>
          <p className="text-zinc-600 text-sm mb-8 leading-relaxed">
            Sign up with any name and email — you'll get a wallet with a random balance and can immediately start sending.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <button
              onClick={() => navigate("/signup")}
              className="px-7 py-3.5 bg-black text-white text-sm font-semibold rounded-xl hover:bg-zinc-800 transition-all hover:-translate-y-0.5 shadow-sm"
            >
              Create account →
            </button>
            <button
              onClick={() => navigate("/signin")}
              className="px-7 py-3.5 border border-zinc-300 bg-white text-zinc-700 text-sm font-medium rounded-xl hover:bg-zinc-100 hover:text-black transition-all"
            >
              Sign in
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 flex flex-wrap items-center justify-between gap-4 px-6 md:px-12 py-6 border-t border-zinc-200 mt-8">
        <div className="flex items-center gap-3">
          <div className="w-6 h-6 bg-black rounded-md flex items-center justify-center text-white font-black text-xs">
            ₹
          </div>
          <span className="text-zinc-500 text-xs">© 2026 Pocket Money · Samarth Shirahatti</span>
        </div>
        <div className="flex gap-6">
          <a href="#" className="text-zinc-500 text-xs hover:text-black transition-colors">
            GitHub
          </a>
          <a href="#" className="text-zinc-500 text-xs hover:text-black transition-colors">
            LinkedIn
          </a>
        </div>
      </footer>
    </div>
  );
}