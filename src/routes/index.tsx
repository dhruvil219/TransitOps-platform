import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import {
  Sparkles, Route as RouteIcon, Wrench, Fuel, Users, MapPin, Wallet,
  BarChart3, ArrowRight, Zap, ChevronDown,
} from "lucide-react";
import heroImg from "@/assets/hero-fleet.jpg";
import { AnimatedCounter } from "@/components/fx/AnimatedCounter";
import { Particles, GlowBlobs } from "@/components/fx/Particles";

export const Route = createFileRoute("/")({
  component: Landing,
});

const stats = [
  { value: 1000, suffix: "+", label: "Vehicles Managed" },
  { value: 98, suffix: "%", label: "Fleet Efficiency" },
  { value: 40, suffix: "%", label: "Fuel Savings" },
  { value: 24, suffix: "/7", label: "Operations Monitoring" },
];

const features = [
  { icon: Sparkles, title: "AI Fleet Copilot", desc: "A conversational co-pilot that surfaces risks, answers questions and recommends actions in real time." },
  { icon: RouteIcon, title: "Smart Dispatch", desc: "Auto-match loads to the best vehicle and driver using live telemetry and cost models." },
  { icon: Wrench, title: "Predictive Maintenance", desc: "Catch failures weeks early with health scoring and service-window forecasting." },
  { icon: Fuel, title: "Fuel Analytics", desc: "Track burn rates per route, detect anomalies and cut fuel spend up to 40%." },
  { icon: Users, title: "Driver Management", desc: "Safety scoring, hours-of-service tracking and license compliance in one view." },
  { icon: MapPin, title: "Trip Tracking", desc: "Live route visualization with ETAs, geofences and milestone timelines." },
  { icon: Wallet, title: "Expense Analytics", desc: "Every dollar mapped to a vehicle, trip and route — no more black-box costs." },
  { icon: BarChart3, title: "Reports", desc: "Board-ready KPIs, exports and trend analysis generated automatically." },
];

const fadeUp = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

function Landing() {
  return (
    <div className="relative min-h-screen overflow-x-clip">
      {/* Glass nav */}
      <motion.header
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50 px-4 pt-4"
      >
        <nav className="glass-strong mx-auto flex max-w-6xl items-center justify-between rounded-2xl px-5 py-3">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="bg-aurora glow-cyan flex h-8 w-8 items-center justify-center rounded-lg">
              <Zap className="h-4 w-4 text-primary-foreground" />
            </div>
            <span className="font-display text-lg font-bold">
              Transit<span className="text-gradient">Ops</span>
            </span>
          </Link>
          <div className="hidden items-center gap-7 text-sm text-muted-foreground md:flex">
            <a href="#features" className="transition-colors hover:text-foreground">Platform</a>
            <a href="#stats" className="transition-colors hover:text-foreground">Impact</a>
            <Link to="/copilot" className="transition-colors hover:text-foreground">AI Copilot</Link>
          </div>
          <Link
            to="/dashboard"
            className="bg-brand rounded-xl px-4 py-2 text-sm font-semibold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            Launch Console
          </Link>
        </nav>
      </motion.header>

      {/* Hero */}
      <section className="relative flex min-h-screen items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroImg}
            alt="TransitOps fleet background"
            className="h-full w-full object-cover opacity-60 animate-kenburns"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/60 to-background" />
        </div>
        <Particles count={28} />

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-28 pb-20 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass mx-auto mb-6 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-medium text-muted-foreground"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-success status-pulse" />
            Live: 1,042 vehicles in motion across 3 regions
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-4xl leading-[1.05] font-bold tracking-tight text-balance sm:text-6xl md:text-7xl"
          >
            Smarter Fleet Management{" "}
            <span className="text-gradient">Starts Here.</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.55, duration: 0.6 }}
            className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground md:text-lg"
          >
            AI-powered transport operations platform for intelligent fleet, driver and logistics
            management.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.6 }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <Link
              to="/dashboard"
              className="bg-brand glow-cyan group flex items-center gap-2 rounded-xl px-6 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
            >
              Explore Dashboard
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              to="/fleet"
              className="glass gradient-border rounded-xl px-6 py-3.5 font-semibold transition-transform hover:scale-105 active:scale-95"
            >
              Live Demo
            </Link>
          </motion.div>
        </div>

        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-muted-foreground"
        >
          <ChevronDown className="h-6 w-6" />
        </motion.div>
      </section>

      {/* Stats */}
      <section id="stats" className="relative py-20">
        <GlowBlobs />
        <div className="relative mx-auto grid max-w-5xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              {...fadeUp}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass gradient-border hover-lift rounded-2xl p-6 text-center md:p-8"
            >
              <p className="font-display text-4xl font-bold md:text-5xl">
                <AnimatedCounter value={s.value} suffix={s.suffix} className="text-gradient" />
              </p>
              <p className="mt-2 text-xs tracking-wider text-muted-foreground uppercase">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="relative py-20">
        <div className="grid-bg absolute inset-0 opacity-40 [mask-image:radial-gradient(60%_60%_at_50%_40%,black,transparent)]" />
        <div className="relative mx-auto max-w-6xl px-6">
          <motion.div {...fadeUp} transition={{ duration: 0.6 }} className="mb-14 text-center">
            <h2 className="font-display text-3xl font-bold tracking-tight md:text-5xl">
              One platform. <span className="text-gradient">Total control.</span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-muted-foreground">
              Everything a modern logistics operation needs — unified into a single command center.
            </p>
          </motion.div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div
                key={f.title}
                {...fadeUp}
                transition={{ delay: (i % 4) * 0.08, duration: 0.55 }}
                className="glass gradient-border hover-lift group rounded-2xl p-6"
              >
                <div className="bg-aurora mb-4 flex h-11 w-11 items-center justify-center rounded-xl transition-transform group-hover:scale-110 group-hover:rotate-3">
                  <f.icon className="h-5 w-5 text-primary-foreground" />
                </div>
                <h3 className="font-display text-base font-bold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative px-6 py-24">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.7 }}
          className="glass-strong gradient-border relative mx-auto max-w-4xl overflow-hidden rounded-3xl p-10 text-center md:p-16"
        >
          <Particles count={14} />
          <h2 className="font-display relative text-3xl font-bold md:text-4xl">
            Your fleet, <span className="text-gradient">on autopilot.</span>
          </h2>
          <p className="relative mx-auto mt-4 max-w-md text-muted-foreground">
            Step into the command center and see what intelligent operations feel like.
          </p>
          <Link
            to="/dashboard"
            className="bg-brand glow-cyan relative mt-8 inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-primary-foreground transition-transform hover:scale-105 active:scale-95"
          >
            Explore Dashboard <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </section>

      <footer className="border-t border-border px-6 py-8 text-center text-xs text-muted-foreground">
        TransitOps — Smart Transport Operations Platform
      </footer>
    </div>
  );
}
