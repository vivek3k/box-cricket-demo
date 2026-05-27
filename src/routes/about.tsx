import { createFileRoute, Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import heroArena from "@/assets/hero-arena.jpg";

export const Route = createFileRoute("/about")({
  component: AboutPage,
});

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, delay, ease: [0.2, 0.7, 0, 1] as any },
});

const stats = [
  { value: "48+",    label: "Active Turfs",      color: "text-lime" },
  { value: "12,400+",label: "Matches Played",    color: "text-sky" },
  { value: "500+",   label: "Teams Registered",  color: "text-orange" },
  { value: "4.9★",   label: "Average Rating",    color: "text-yellow" },
];

const team = [
  { name: "Rohan Kapoor",   role: "Founder & CEO",       avatar: "RK", color: "bg-lime" },
  { name: "Sneha Verma",    role: "Head of Operations",  avatar: "SV", color: "bg-sky" },
  { name: "Arjun Mehta",    role: "Product & Tech",       avatar: "AM", color: "bg-orange" },
  { name: "Priya Nair",     role: "Customer Experience", avatar: "PN", color: "bg-pink" },
];

const values = [
  { icon: "🏏", title: "Cricket First",     desc: "Everything we build starts with what players actually need on the ground." },
  { icon: "⚡", title: "Instant Access",    desc: "No calls, no back-and-forth. Book a turf in under 60 seconds." },
  { icon: "🤝", title: "Fair Play",         desc: "Transparent pricing, honest availability — no hidden fees, ever." },
  { icon: "🌱", title: "Community Driven",  desc: "We partner with local turf owners and reinvest in neighbourhood sports." },
];

function AboutPage() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteNav />

      {/* ── Hero ─────────────────────────────── */}
      <section className="relative pt-36 pb-24 px-6 overflow-hidden">
        <div className="absolute -top-32 -left-32 size-[500px] bg-lime/30 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute top-20 -right-32 size-[400px] bg-sky/20 blur-[130px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 ambient-grid pointer-events-none" />

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.p {...fadeUp(0)} className="text-xs font-bold uppercase tracking-widest text-orange mb-3">
              Our Story
            </motion.p>
            <motion.h1 {...fadeUp(0.06)} className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl uppercase leading-[0.95] mb-6">
              Built for <br />
              <span className="text-gradient-brand">box cricket</span><br />
              lovers.
            </motion.h1>
            <motion.p {...fadeUp(0.14)} className="text-muted-foreground text-lg max-w-lg mb-8">
              BoxPlay started in 2023 with one simple idea — finding and booking a box cricket turf should be as easy as ordering food online. No more calling turf owners, no more manual slot registers, no more confusion.
            </motion.p>
            <motion.div {...fadeUp(0.2)} className="flex flex-wrap gap-3">
              <Link to="/book" className="px-7 py-3.5 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all">
                BOOK YOUR TURF
              </Link>
              <Link to="/contact" className="px-7 py-3.5 bg-card text-ink border border-border font-bold rounded-2xl hover:bg-secondary transition-colors">
                GET IN TOUCH
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94, rotate: 3 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.2, 0.7, 0, 1] as any }}
            className="relative"
          >
            <div className="p-3 bg-card rounded-[32px] border border-border shadow-lime">
              <img src={heroArena} alt="Box cricket turf" className="w-full aspect-video object-cover rounded-[24px]" />
            </div>
            <motion.div
              initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.4, duration: 0.5 }}
              className="absolute -bottom-5 -left-5 bg-card border border-border p-4 rounded-2xl shadow-orange hidden sm:block"
            >
              <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-0.5">Founded</p>
              <p className="font-display font-extrabold text-2xl text-orange">2023</p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: -16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: 0.5, duration: 0.5 }}
              className="absolute -top-5 -right-5 bg-lime text-ink p-4 rounded-2xl shadow-lime hidden sm:block"
            >
              <p className="text-xs font-bold uppercase tracking-widest mb-0.5">Cities</p>
              <p className="font-display font-extrabold text-2xl">Mumbai</p>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats ────────────────────────────── */}
      <section className="py-16 px-6 bg-secondary border-y border-border">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className="card-soft rounded-2xl p-6 text-center"
            >
              <p className={`font-display font-extrabold text-4xl mb-1 ${s.color}`}>{s.value}</p>
              <p className="text-xs text-muted-foreground font-bold uppercase tracking-widest">{s.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── Mission ──────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp()} className="max-w-2xl mb-16">
            <p className="text-xs font-bold uppercase tracking-widest text-sky mb-3">Our Mission</p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl uppercase mb-5">
              Make the game<br />more accessible.
            </h2>
            <p className="text-muted-foreground text-lg">
              We believe cricket shouldn't be stuck behind phone calls and paper registers. BoxPlay connects players with turf owners in real time — making it simple to find open slots, split costs with teammates, and get on the field faster.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.09, duration: 0.55, ease: [0.2, 0.7, 0, 1] as any }}
                whileHover={{ y: -5 }}
                className="card-soft rounded-2xl p-6"
              >
                <div className="text-3xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-base mb-2">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ─────────────────────────────── */}
      <section className="py-24 px-6 bg-secondary border-y border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div {...fadeUp()} className="text-center mb-14">
            <p className="text-xs font-bold uppercase tracking-widest text-pink mb-3">The Team</p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl uppercase">
              People behind<br />
              <span className="text-gradient-brand">the platform.</span>
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((m, i) => (
              <motion.div
                key={m.name}
                initial={{ opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.55, ease: [0.2, 0.7, 0, 1] as any }}
                whileHover={{ y: -6 }}
                className="card-soft rounded-2xl p-7 text-center"
              >
                <div className={`size-16 ${m.color} rounded-full flex items-center justify-center font-display font-extrabold text-xl text-ink mx-auto mb-4 shadow-lime`}>
                  {m.avatar}
                </div>
                <h3 className="font-bold text-base">{m.name}</h3>
                <p className="text-xs text-muted-foreground font-semibold mt-1">{m.role}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────── */}
      <section className="py-24 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp()}>
            <p className="text-xs font-bold uppercase tracking-widest text-lime mb-4">Ready to play?</p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl uppercase mb-6">
              Your next match<br />starts here.
            </h2>
            <p className="text-muted-foreground mb-8">
              Find a turf near you, pick your slot, and play. No registration required to browse.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link to="/book" className="px-8 py-4 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all inline-block">
                  BOOK NOW →
                </Link>
              </motion.div>
              <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
                <Link to="/turfs" className="px-8 py-4 bg-card text-ink border border-border font-bold rounded-2xl hover:bg-secondary transition-colors inline-block">
                  BROWSE TURFS
                </Link>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
