import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import heroArena from "@/assets/hero-arena.jpg";

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.2, 0.7, 0, 1] as any },
});

export function Hero() {
  return (
    <section className="relative pt-36 pb-20 px-6 overflow-hidden">
      {/* Colour washes */}
      <div className="absolute -top-32 -left-32 size-[520px] bg-yellow/40 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-20 -right-32 size-[520px] bg-sky/30 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-1/3 size-[400px] bg-pink/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 ambient-grid pointer-events-none" />

      <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">

        {/* ── Left copy ─────────────────────────── */}
        <div className="relative z-10">
          {/* Badge */}
          <motion.div {...fadeUp(0)} className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-bold text-ink mb-6 shadow-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-lime opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-lime" />
            </span>
            12 SLOTS AVAILABLE TONIGHT
          </motion.div>

          {/* Headline */}
          <motion.h1
            {...fadeUp(0.08)}
            className="font-display font-extrabold text-4xl sm:text-5xl md:text-7xl lg:text-8xl leading-[0.95] mb-6 uppercase text-ink"
          >
            Box cricket,
            <br />
            <span className="text-gradient-brand">on tap.</span>
          </motion.h1>

          <motion.p {...fadeUp(0.16)} className="text-lg text-muted-foreground max-w-lg mb-10">
            Find your local box cricket turf, pick a time, and play. Caged turfs, real wickets, instant booking — no calls, no chasing.
          </motion.p>

          {/* CTAs */}
          <motion.div {...fadeUp(0.24)} className="flex flex-wrap gap-3">
            <Link
              to="/book"
              className="px-7 py-4 bg-lime text-ink font-bold rounded-2xl flex items-center gap-3 hover:scale-[1.03] hover:shadow-lime active:scale-[0.98] transition-all duration-200 shadow-lime group"
            >
              BOOK YOUR TURF
              <motion.span
                animate={{ x: [0, 4, 0] }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
              >
                →
              </motion.span>
            </Link>
            <Link
              to="/turfs"
              className="px-7 py-4 bg-card text-ink border border-border font-bold rounded-2xl hover:bg-secondary hover:scale-[1.02] active:scale-[0.98] transition-all duration-200"
            >
              SEE NEARBY TURFS
            </Link>
          </motion.div>

          {/* Trust strip */}
          <motion.div {...fadeUp(0.34)} className="mt-10 flex flex-wrap items-center gap-6 text-sm">
            <div className="flex items-center gap-2">
              <span className="text-yellow text-base">★★★★★</span>
              <span className="font-semibold">4.9 / 5</span>
            </div>
            <div className="text-muted-foreground">·</div>
            <div className="font-semibold">12,400+ matches played</div>
            <div className="text-muted-foreground">·</div>
            <div className="flex items-center gap-1.5">
              <span className="size-2 bg-lime rounded-full animate-pulse" />
              <span className="font-semibold text-lime">48 turfs live</span>
            </div>
          </motion.div>
        </div>

        {/* ── Right image ───────────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: 4 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ duration: 0.9, delay: 0.15, ease: [0.2, 0.7, 0, 1] as any }}
          className="relative"
          whileHover={{ rotate: 0 }}
        >
          <div className="relative z-10 p-3 bg-card rounded-[36px] shadow-lime border border-border transition-all duration-500 hover:shadow-[0_24px_60px_-12px_rgba(0,0,0,0.25)]">
            <img
              src={heroArena}
              alt="Box cricket turf with bright green artificial grass surrounded by black nets, players in action"
              width={1024}
              height={1024}
              className="w-full aspect-square object-cover rounded-[28px]"
            />

            {/* Rating chip */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.55, duration: 0.5, ease: [0.2, 0.7, 0, 1] as any }}
              className="absolute -bottom-6 -left-6 bg-card p-4 rounded-2xl shadow-orange animate-float-y border border-border hidden sm:block"
            >
              <div className="text-3xl font-display font-extrabold text-orange">4.9</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Avg Rating</div>
            </motion.div>

            {/* Teams chip */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.65, duration: 0.5, ease: [0.2, 0.7, 0, 1] as any }}
              className="absolute -top-6 -right-6 bg-card p-4 rounded-2xl shadow-sky animate-float-y [animation-delay:1.5s] border border-border hidden sm:block"
            >
              <div className="text-3xl font-display font-extrabold text-sky">500+</div>
              <div className="text-[10px] text-muted-foreground uppercase tracking-widest font-bold">Teams Playing</div>
            </motion.div>

            {/* Price chip */}
            <motion.div
              initial={{ opacity: 0, rotate: -16 }}
              animate={{ opacity: 1, rotate: -8 }}
              transition={{ delay: 0.72, duration: 0.5, ease: [0.2, 0.7, 0, 1] as any }}
              className="absolute top-1/2 -left-8 -translate-y-1/2 bg-pink text-ink p-3 rounded-2xl shadow-pink hidden md:block font-display font-extrabold text-sm uppercase"
            >
              ₹399/hr
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
