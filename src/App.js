import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

function InfinitySVG({ className = 'w-full h-full', opacity = 0.12 }) {
  return (
    <svg viewBox="0 0 200 100" className={className} aria-hidden>
      <path d="M20 50c20-40 60-40 80 0s60 40 80 0" stroke="url(#grad)" strokeWidth="12" fill="none" />
      <defs>
        <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#00d1c1"/>
          <stop offset="50%" stopColor="#6e4bff"/>
          <stop offset="100%" stopColor="#ff4da6"/>
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function App() {
  const testimonials = [
    { quote: "AutoMa8 cut our reporting time in half. Game changer!", name: "Finance Manager" },
    { quote: "The dashboards are stunning and update automatically.", name: "Operations Lead" },
    { quote: "Finally, no more late reports — everything just works.", name: "CEO" },
  ];

  const [current, setCurrent] = useState(0);
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* NAV */}
      <nav className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src="/logos/infinity.svg" alt="AutoMa8" className="w-12 h-12" />
        </div>
        <div className="hidden md:flex gap-6 items-center text-slate-200">
          <a href="#services" className="hover:text-white">Services</a>
          <a href="#benefits" className="hover:text-white">Benefits</a>
          <a href="#testimonials-tools" className="hover:text-white">Testimonials</a>
          <a href="#contact" className="px-3 py-2 bg-gradient-to-r from-teal-400 to-pink-500 rounded-md text-slate-900 font-semibold">Free Trial</a>
        </div>
      </nav>

      {/* HERO */}
      <header className="max-w-6xl mx-auto px-6 py-16">
        <motion.h1 initial={{opacity:0, y:20}} animate={{opacity:1, y:0}} transition={{duration:0.6}} className="text-4xl md:text-5xl font-bold">
          AutoMa8 — Infinite automation. Instant insights.
        </motion.h1>
        <p className="mt-4 text-slate-300">Dashboards, reports, and processes — automated to save you time and drive decisions.</p>

        <div className="mt-8 grid grid-cols-2 gap-4 text-sm">
          <div className="p-4 bg-slate-800/40 rounded">
            <div className="text-2xl font-bold">40%</div>
            <div>Avg. reporting time reduction</div>
          </div>
          <div className="p-4 bg-slate-800/40 rounded">
            <div className="text-2xl font-bold">+20%</div>
            <div>Faster decision-making</div>
          </div>
        </div>
      </header>

      {/* SERVICES */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold">Services we offer</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <ServiceCard title="Automated Reporting" desc="Schedule, automate and distribute reports seamlessly." />
          <ServiceCard title="Dashboards" desc="Power BI & Tableau dashboards with real-time insights." />
          <ServiceCard title="Process Automation" desc="Automate repetitive tasks across your systems." />
        </div>
      </section>

      {/* BENEFITS */}
      <section id="benefits" className="max-w-6xl mx-auto px-6 py-16 bg-slate-900/40">
        <h2 className="text-3xl font-bold">Why BI matters</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          <BenefitCard title="Faster Decisions" body="Real-time dashboards reduce lag between data and action." />
          <BenefitCard title="Higher Accuracy" body="Automation reduces human error in reports." />
          <BenefitCard title="Scalability" body="Unattended processes free your team to innovate." />
        </div>
      </section>

      {/* TESTIMONIALS + TOOLS */}
      <section id="testimonials-tools" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold mb-8">What clients say</h2>
        <div className="bg-slate-800/40 p-6 rounded-lg">
          <motion.p key={current} initial={{opacity:0}} animate={{opacity:1}} transition={{duration:0.5}} className="text-xl italic">"{testimonials[current].quote}"</motion.p>
          <div className="mt-4 text-right">— {testimonials[current].name}</div>
        </div>

        <h2 className="text-3xl font-bold mt-16 mb-6">Tools We Support</h2>
        <div className="overflow-hidden relative">
          <motion.div animate={{x:["0%", "-50%"]}} transition={{repeat:Infinity, duration:50, ease:"linear"}} className="flex gap-12">
            {["powerbi","tableau","aws","azure","gcp","sqlserver","excel"].map((logo) => (
              <img key={logo} src={`/logos/${logo}.svg`} alt={logo} className="h-16 w-auto flex-shrink-0" />
            ))}
            {["powerbi","tableau","aws","azure","gcp","sqlserver","excel"].map((logo) => (
              <img key={logo+"-dup"} src={`/logos/${logo}.svg`} alt={logo} className="h-16 w-auto flex-shrink-0" />
            ))}
          </motion.div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold">Submit a Request</h2>
        <form action="https://formspree.io/f/mrbybkzl" method="POST" className="mt-6 grid md:grid-cols-2 gap-6">
          <input type="text" name="name" required placeholder="Full name" className="p-3 rounded bg-slate-800/50"/>
          <input type="email" name="email" required placeholder="Email address" className="p-3 rounded bg-slate-800/50"/>
          <input type="text" name="company" placeholder="Company" className="p-3 rounded bg-slate-800/50"/>
          <input type="text" name="_gotcha" className="hidden" />
          <textarea name="details" placeholder="Briefly describe your challenge" rows="6" className="p-3 rounded bg-slate-800/50 md:col-span-2"></textarea>
          <button type="submit" className="px-6 py-3 bg-gradient-to-r from-teal-400 to-pink-500 rounded-md text-slate-900 font-semibold md:col-span-2">Submit Request</button>
        </form>
      </section>

      <footer className="border-t border-slate-800/60 py-6 text-center text-slate-400">
        <p>© 2025 AutoMa8 • Contact: austin14lloyd@gmail.com</p>
      </footer>
    </div>
  );
}

function ServiceCard({ title, desc }) {
  return (
    <motion.div whileHover={{y:-6}} className="p-6 bg-slate-800/30 rounded-lg">
      <div className="text-xl font-semibold">{title}</div>
      <div className="mt-2 text-slate-300">{desc}</div>
    </motion.div>
  );
}

function BenefitCard({ title, body }) {
  return (
    <div className="p-6 bg-slate-800/30 rounded-lg">
      <div className="text-lg font-semibold">{title}</div>
      <div className="mt-2 text-slate-300">{body}</div>
    </div>
  );
}
