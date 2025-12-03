"use client";

import Link from "next/link";
import { useMemo } from "react";

const stats = [
  { label: "Energy Savings", value: "38%" },
  { label: "Max Flow Rate", value: "12,500 L/h" },
  { label: "Noise Level", value: "42 dB" },
  { label: "Warranty", value: "5 Years" }
];

const features = [
  {
    title: "Adaptive Flow Intelligence",
    description:
      "Real-time sensors monitor demand and automatically adjust flow dynamics to maintain perfect pressure while conserving power.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-12 w-12 text-primary-light"
        aria-hidden
      >
        <path
          d="M12 3a9 9 0 109 9"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeDasharray="4 4"
        />
        <path
          d="M7 11l3 3 7-7"
          stroke="currentColor"
          strokeWidth={1.6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  },
  {
    title: "IoT Cloud Dashboard",
    description:
      "Monitor flow, pressure, and performance analytics anywhere. Predictive alerts keep teams ahead of maintenance cycles.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-12 w-12 text-accent"
        aria-hidden
      >
        <path
          d="M4 12a6 6 0 016-6 6 6 0 0111.196 2.109A5 5 0 0118 20H6a4 4 0 01-2-7.516V12z"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M9 14h6M9 17h3"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinecap="round"
        />
      </svg>
    )
  },
  {
    title: "Industrial-Grade Durability",
    description:
      "Marine-grade composite housing, IP68 ingress protection, and ceramic bearings ensure continuous uptime in harsh environments.",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className="h-12 w-12 text-primary"
        aria-hidden
      >
        <path
          d="M12 2l8 4v6c0 5.25-3.75 9.75-8 10-4.25-.25-8-4.75-8-10V6l8-4z"
          stroke="currentColor"
          strokeWidth={1.5}
          strokeLinejoin="round"
        />
        <path
          d="M9 12l3 3 4-4"
          stroke="currentColor"
          strokeWidth={1.7}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    )
  }
];

const tiers = [
  {
    name: "AquaPulse Pro 1500",
    price: "Starting at $1,499",
    highlight: "Best for smart homes and mid-scale irrigation.",
    specs: [
      "9,200 L/h max flow",
      "Wi-Fi + LTE connectivity",
      "Self-priming up to 8 meters",
      "Solar-ready power interface"
    ]
  },
  {
    name: "AquaPulse Pro 3000",
    price: "Starting at $2,899",
    highlight: "High-performance package for commercial operations.",
    specs: [
      "12,500 L/h max flow",
      "Redundant dual impellers",
      "Edge AI diagnostics",
      "Modbus & BACnet compatible"
    ]
  }
];

const testimonials = [
  {
    quote:
      "We reduced our pumping energy usage by 41% in the first quarter. The adaptive flow intelligence keeps pressure perfectly balanced across all irrigation zones.",
    name: "Sonia Patel",
    role: "Operations Director, GreenFields Agriculture"
  },
  {
    quote:
      "Installation took under three hours. The remote monitoring dashboard gives our facilities team live insights and predictive maintenance schedules.",
    name: "Michael Grant",
    role: "Facility Manager, Horizon Resorts"
  }
];

const navLinks = [
  { href: "#features", label: "Features" },
  { href: "#technology", label: "Technology" },
  { href: "#specs", label: "Models" },
  { href: "#testimonials", label: "Testimonials" },
  { href: "#contact", label: "Contact" }
];

export default function Home() {
  const signals = useMemo(() => {
    return Array.from({ length: 6 }).map((_, index) => (
      <span
        key={index}
        className="absolute rounded-full border border-accent/40"
        style={{
          inset: `${index * 16}px`,
          opacity: 0.2 + index * 0.1
        }}
      />
    ));
  }, []);

  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden text-white">
      <div className="absolute inset-0 -z-20 bg-slate-950" />
      <div className="absolute inset-0 -z-10 bg-slate-950 bg-grid-radial opacity-80" />

      <header className="relative z-10 border-b border-white/10 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20">
              <div className="absolute h-8 w-8 rounded-full border border-primary/50" />
              <div className="absolute h-6 w-6 rounded-full border border-accent/50 opacity-60" />
              <span className="relative text-xl font-semibold text-accent">
                AQ
              </span>
            </div>
            <span className="text-lg font-semibold tracking-wide">
              AquaPulse Pro
            </span>
          </div>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition hover:text-accent"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <Link
            href="#contact"
            className="rounded-full bg-accent px-5 py-2 text-sm font-semibold text-slate-950 shadow-glow transition hover:bg-white"
          >
            Request Quote
          </Link>
        </div>
      </header>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 py-20 md:flex-row md:items-center">
        <div className="flex-1">
          <p className="tagline mb-6 text-sm text-accent/80">
            Intelligent Fluid Dynamics
          </p>
          <h1 className="text-4xl font-extrabold leading-tight text-white md:text-6xl">
            Precision Water Management for the Next Generation of Smart
            Infrastructure
          </h1>
          <p className="mt-6 max-w-xl text-lg text-white/70">
            AquaPulse Pro integrates adaptive flow control, predictive analytics,
            and industrial-grade engineering to deliver uninterrupted performance
            while cutting operational costs.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="#technology"
              className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-3 text-sm font-semibold text-white shadow-glow transition hover:bg-primary-light"
            >
              Explore Technology
            </Link>
            <Link
              href="#specs"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 py-3 text-sm font-semibold text-white/80 transition hover:border-accent hover:text-accent"
            >
              View Technical Specs
            </Link>
          </div>
          <div className="mt-12 grid grid-cols-2 gap-6 text-sm text-white/70 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label} className="glass rounded-2xl p-4 text-center">
                <p className="text-2xl font-bold text-accent">{stat.value}</p>
                <p className="mt-2 uppercase tracking-wide text-xs text-white/60">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex-1">
          <div className="signal-grid relative mx-auto h-[440px] max-w-md overflow-hidden rounded-[32px] border border-white/10 bg-slate-900/50 p-8">
            {signals}
            <div className="relative z-10 flex h-full flex-col justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.4em] text-white/40">
                  AquaPulse Core
                </p>
                <h2 className="mt-4 text-2xl font-semibold">
                  Self-Optimizing Pump Engine
                </h2>
                <p className="mt-4 text-sm text-white/60">
                  Embedded AI continuously calibrates impeller speed and torque to
                  match demand curves, ensuring optimal flow while minimizing
                  cavitation.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4 text-xs text-white/70">
                <div className="glass rounded-2xl p-4">
                  <p className="text-3xl font-bold text-accent">±0.2 PSI</p>
                  <p className="mt-2 uppercase tracking-wide">
                    Pressure Accuracy
                  </p>
                </div>
                <div className="glass rounded-2xl p-4">
                  <p className="text-3xl font-bold text-primary-light">
                    98.7%
                  </p>
                  <p className="mt-2 uppercase tracking-wide">
                    Uptime Reliability
                  </p>
                </div>
                <div className="glass rounded-2xl p-4 col-span-2">
                  <p className="uppercase tracking-wide text-white/50">
                    Live Sensors
                  </p>
                  <div className="mt-3 flex flex-wrap gap-3">
                    {["Flow", "Pressure", "Vibration", "Thermal", "Humidity"].map(
                      (sensor) => (
                        <span
                          key={sensor}
                          className="rounded-full border border-white/20 px-3 py-1 text-xs text-white/80"
                        >
                          {sensor}
                        </span>
                      )
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="features"
        className="relative z-10 bg-slate-950/70 py-20 backdrop-blur"
      >
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-6 md:grid-cols-3">
          <div className="md:col-span-1">
            <p className="tagline text-sm text-accent/80">Key Differentiators</p>
            <h2 className="mt-4 text-3xl font-bold md:text-4xl">
              Built for Mission-Critical Water Distribution
            </h2>
            <p className="mt-6 text-base text-white/70">
              Every AquaPulse Pro pump is calibrated in our fluid dynamics lab,
              integrating smart telemetry and ruggedized hardware to deliver
              uncompromising performance in the field.
            </p>
          </div>
          <div className="md:col-span-2 grid gap-6">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="glass flex flex-col gap-5 rounded-3xl p-8 md:flex-row md:items-start"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-white/5">
                  {feature.icon}
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-white">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/70">
                    {feature.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="technology"
        className="relative z-10 border-y border-white/10 bg-slate-950 py-20"
      >
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-16 px-6 lg:flex-row">
          <div className="glass relative flex-1 overflow-hidden rounded-[32px] p-10">
            <div className="absolute right-[-60px] top-[-60px] h-60 w-60 rounded-full bg-primary/30 blur-3xl" />
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              SmartFlow Orchestrator™
            </h2>
            <p className="mt-4 text-sm text-white/70">
              Proprietary control software learns usage patterns across your
              distribution network, optimizing schedules and auto-adapting for
              peak demand.
            </p>
            <ul className="mt-8 space-y-4 text-sm text-white/70">
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                Edge AI models forecast demand and pre-pressurize to eliminate
                pressure drops.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                Automatic over-the-air firmware updates keep your systems secure
                and future-ready.
              </li>
              <li className="flex items-start gap-3">
                <span className="mt-1 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-accent" />
                APIs integrate with SCADA, building management, and precision ag
                platforms.
              </li>
            </ul>
          </div>
          <div className="flex flex-1 flex-col gap-6">
            <div className="glass rounded-[28px] p-8">
              <h3 className="text-lg font-semibold text-white">
                Predictive Maintenance Suite
              </h3>
              <p className="mt-3 text-sm text-white/60">
                Machine learning models detect early-stage vibration anomalies and
                thermal events, dispatching maintenance alerts before downtime
                occurs.
              </p>
              <div className="mt-6 grid grid-cols-2 gap-4 text-xs text-white/70">
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-2xl font-bold text-accent">24/7</p>
                  <p className="mt-2 uppercase text-white/50">Monitoring</p>
                </div>
                <div className="rounded-2xl bg-white/5 p-4">
                  <p className="text-2xl font-bold text-primary-light">-63%</p>
                  <p className="mt-2 uppercase text-white/50">
                    Emergency Repairs
                  </p>
                </div>
              </div>
            </div>
            <div className="glass rounded-[28px] p-8">
              <h3 className="text-lg font-semibold text-white">
                Sustainability Impact
              </h3>
              <p className="mt-3 text-sm text-white/60">
                AquaPulse Pro maximizes resource efficiency with intelligent load
                balancing, solar interfacing, and automated leak detection to
                conserve every drop.
              </p>
              <div className="mt-6 grid items-center gap-6 md:grid-cols-3">
                <div>
                  <p className="text-3xl font-bold text-accent">41%</p>
                  <p className="mt-2 text-xs uppercase text-white/50">
                    Avg. Energy Savings
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-primary-light">99.5%</p>
                  <p className="mt-2 text-xs uppercase text-white/50">
                    Leak Detection Accuracy
                  </p>
                </div>
                <div>
                  <p className="text-3xl font-bold text-white">ISO 14001</p>
                  <p className="mt-2 text-xs uppercase text-white/50">
                    Environmental Compliance
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="specs" className="relative z-10 bg-slate-950 py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <p className="tagline text-sm text-accent/80">Engineering Specs</p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Precision-Calibrated Models for Any Scale
              </h2>
            </div>
            <Link
              href="#contact"
              className="rounded-full border border-white/20 px-6 py-2 text-sm font-semibold text-white/70 transition hover:border-accent hover:text-accent"
            >
              Talk to Engineering
            </Link>
          </div>
          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {tiers.map((tier) => (
              <div key={tier.name} className="glass rounded-3xl p-8">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-2xl font-bold text-white">{tier.name}</h3>
                  <span className="rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-accent">
                    Featured
                  </span>
                </div>
                <p className="mt-4 text-sm text-white/60">{tier.highlight}</p>
                <p className="mt-6 text-lg font-semibold text-accent">
                  {tier.price}
                </p>
                <ul className="mt-6 space-y-3 text-sm text-white/70">
                  {tier.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-3">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="testimonials"
        className="relative z-10 border-y border-white/10 bg-slate-950 py-20"
      >
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="md:flex md:items-end md:justify-between">
            <div>
              <p className="tagline text-sm text-accent/80">Trusted Partners</p>
              <h2 className="mt-4 text-3xl font-bold md:text-4xl">
                Proven Across Agriculture, Hospitality & Industry
              </h2>
            </div>
            <p className="mt-6 max-w-xl text-sm text-white/60 md:mt-0">
              AquaPulse Pro clients experience rapid ROI through decreased energy
              consumption, predictive maintenance, and real-time diagnostics that
              keep their operations running around the clock.
            </p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.map((testimonial) => (
              <blockquote
                key={testimonial.name}
                className="glass rounded-3xl p-8 text-sm text-white/70"
              >
                <p className="text-lg font-medium text-white">
                  “{testimonial.quote}”
                </p>
                <cite className="mt-6 block text-xs uppercase tracking-wide text-accent">
                  {testimonial.name}
                </cite>
                <span className="mt-1 block text-xs text-white/50">
                  {testimonial.role}
                </span>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="relative z-10 bg-slate-950 py-20">
        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 rounded-[32px] border border-white/10 bg-slate-900/60 p-10 md:flex-row md:items-center">
          <div className="flex-1">
            <p className="tagline text-sm text-accent/80">Request a Demo</p>
            <h2 className="mt-4 text-3xl font-bold">
              Partner with our fluid engineering specialists.
            </h2>
            <p className="mt-4 text-sm text-white/70">
              Connect with our solutions team to model AquaPulse Pro for your
              network. We provide flow simulations, ROI analysis, and on-site
              commissioning globally.
            </p>
          </div>
          <form className="glass flex-1 rounded-3xl p-8">
            <div className="grid gap-6">
              <label className="text-sm text-white/70">
                <span className="block text-xs uppercase tracking-wide text-white/40">
                  Full Name
                </span>
                <input
                  type="text"
                  name="name"
                  placeholder="Samantha Lee"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                />
              </label>
              <label className="text-sm text-white/70">
                <span className="block text-xs uppercase tracking-wide text-white/40">
                  Business Email
                </span>
                <input
                  type="email"
                  name="email"
                  placeholder="you@company.com"
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                />
              </label>
              <label className="text-sm text-white/70">
                <span className="block text-xs uppercase tracking-wide text-white/40">
                  Application Focus
                </span>
                <select
                  name="application"
                  className="mt-2 w-full appearance-none rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white focus:border-accent focus:outline-none"
                  defaultValue="Agriculture"
                >
                  {[
                    "Agriculture",
                    "Commercial",
                    "Industrial",
                    "Municipal",
                    "Residential Estate"
                  ].map((option) => (
                    <option key={option} value={option} className="bg-slate-900">
                      {option}
                    </option>
                  ))}
                </select>
              </label>
              <label className="text-sm text-white/70">
                <span className="block text-xs uppercase tracking-wide text-white/40">
                  Project Requirements
                </span>
                <textarea
                  name="requirements"
                  rows={4}
                  placeholder="Describe throughput goals, pumping challenges, and deployment timelines."
                  className="mt-2 w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
                />
              </label>
              <button
                type="submit"
                className="mt-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-white"
              >
                Schedule Strategy Call
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="relative z-10 border-t border-white/10 bg-slate-950/80 py-10 text-sm text-white/60">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="font-semibold text-white">AquaPulse Dynamics</span>
            <p className="mt-2 text-xs text-white/40">
              © {new Date().getFullYear()} AquaPulse Dynamics. All rights
              reserved.
            </p>
          </div>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-accent">
              Privacy
            </Link>
            <Link href="#" className="hover:text-accent">
              Terms
            </Link>
            <Link href="#" className="hover:text-accent">
              Support
            </Link>
          </div>
        </div>
      </footer>
    </main>
  );
}
