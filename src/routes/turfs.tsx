import { createFileRoute, Link } from "@tanstack/react-router";
import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import turfRooftop from "@/assets/turf-rooftop.jpg";
import turfSkybox from "@/assets/turf-skybox.jpg";
import heroArena from "@/assets/hero-arena.jpg";

export const Route = createFileRoute("/turfs")({
  component: TurfsPage,
});

const tierColors = [
  "bg-lime text-ink",
  "bg-sky text-white",
  "bg-orange text-white",
  "bg-yellow text-ink",
  "bg-pink text-white",
  "bg-ink text-cream",
];

const turfs = [
  { name: "The Green Box",    area: "Andheri West",  price: "₹399", priceNum: 399, rating: 4.9, tier: "POPULAR",  img: heroArena,   fill: 65, type: "indoor",  available: true  },
  { name: "SixHitter Arena",  area: "Bandra East",   price: "₹599", priceNum: 599, rating: 4.8, tier: "PREMIUM",  img: turfSkybox,  fill: 88, type: "indoor",  available: true  },
  { name: "Rooftop Cage",     area: "Juhu",           price: "₹449", priceNum: 449, rating: 4.7, tier: "OUTDOOR",  img: turfRooftop, fill: 80, type: "outdoor", available: true  },
  { name: "Yorker Yard",      area: "Powai",          price: "₹379", priceNum: 379, rating: 4.9, tier: "BUDGET",   img: heroArena,   fill: 42, type: "indoor",  available: true  },
  { name: "Boundary Box",     area: "South Mumbai",   price: "₹699", priceNum: 699, rating: 5.0, tier: "PRO NETS", img: turfSkybox,  fill: 30, type: "indoor",  available: false },
  { name: "Cover Drive Cage", area: "Andheri East",   price: "₹499", priceNum: 499, rating: 4.6, tier: "INDOOR",   img: turfRooftop, fill: 95, type: "indoor",  available: true  },
];

const filters = [
  { label: "All Locations",    fn: () => true },
  { label: "Under ₹500",       fn: (t: typeof turfs[0]) => t.priceNum < 500 },
  { label: "Available Tonight", fn: (t: typeof turfs[0]) => t.available },
  { label: "Top Rated",        fn: (t: typeof turfs[0]) => t.rating >= 4.8 },
  { label: "Indoor",           fn: (t: typeof turfs[0]) => t.type === "indoor" },
  { label: "Outdoor",          fn: (t: typeof turfs[0]) => t.type === "outdoor" },
];

function TurfsPage() {
  const [active, setActive] = useState(0);

  const filtered = useMemo(
    () => turfs.filter(filters[active].fn),
    [active]
  );

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* Header */}
      <section className="pt-36 pb-10 px-6 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 size-[400px] bg-yellow/40 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 size-[300px] bg-lime/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-orange mb-2"
          >All turfs</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.2, 0.7, 0, 1] as any }}
            className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-7xl mb-4 leading-none"
          >
            Find your <span className="text-gradient-brand">turf</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-muted-foreground max-w-xl"
          >
            Filter by location, price or rating. Real-time availability across the network.
          </motion.p>

          {/* Filter chips */}
          <motion.div
            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22, duration: 0.5 }}
            className="mt-8 card-soft rounded-2xl p-3 flex flex-wrap gap-2"
          >
            {filters.map((f, i) => (
              <motion.button
                key={f.label}
                onClick={() => setActive(i)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className={`px-4 py-2 rounded-xl text-sm font-bold transition-all ${
                  active === i
                    ? "bg-ink text-cream shadow-sm"
                    : "bg-secondary text-muted-foreground hover:bg-lime hover:text-ink"
                }`}
              >
                {f.label}
              </motion.button>
            ))}
          </motion.div>

          {/* Result count */}
          <motion.p
            key={active}
            initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className="mt-4 text-xs text-muted-foreground font-semibold"
          >
            {filtered.length} turf{filtered.length !== 1 ? "s" : ""} found
          </motion.p>
        </div>
      </section>

      {/* Grid */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="popLayout">
            {filtered.length === 0 ? (
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-center py-24"
              >
                <p className="text-5xl mb-4">🏏</p>
                <p className="font-display font-extrabold uppercase text-2xl mb-2">No turfs found</p>
                <p className="text-muted-foreground text-sm">Try a different filter</p>
              </motion.div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filtered.map((t, idx) => {
                  const tierIdx = turfs.indexOf(t);
                  return (
                    <motion.article
                      key={t.name}
                      layout
                      initial={{ opacity: 0, y: 36 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.2, 0.7, 0, 1] as any }}
                      whileHover={{ y: -6 }}
                      className="group card-soft rounded-3xl overflow-hidden hover:shadow-lime transition-all duration-300"
                    >
                      <div className="relative overflow-hidden">
                        <motion.img
                          src={t.img} alt={t.name} loading="lazy"
                          width={896} height={672}
                          className="w-full aspect-[4/3] object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <span className={`absolute top-4 left-4 text-[10px] font-extrabold px-3 py-1.5 rounded-full ${tierColors[tierIdx % tierColors.length]}`}>
                          {t.tier}
                        </span>
                        {!t.available && (
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                            <span className="bg-destructive text-white text-xs font-extrabold px-4 py-2 rounded-full uppercase tracking-widest">
                              Fully Booked Tonight
                            </span>
                          </div>
                        )}
                      </div>
                      <div className="p-6">
                        <div className="flex justify-between items-start mb-1">
                          <h3 className="text-xl font-bold">{t.name}</h3>
                          <span className="font-mono font-bold text-ink">{t.price}<span className="text-muted-foreground text-xs">/hr</span></span>
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">{t.area} · ★ {t.rating}</p>
                        <div className="flex gap-2 items-center mb-5">
                          <div className="h-1.5 flex-1 bg-secondary rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${t.fill}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.9, delay: 0.3, ease: "easeOut" }}
                              className="h-full bg-gradient-to-r from-lime via-yellow to-orange"
                            />
                          </div>
                          <span className="text-[10px] font-bold text-muted-foreground">{t.fill}% FULL</span>
                        </div>
                        <Link to="/book">
                          <motion.div
                            whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                            className={`w-full py-3 text-center font-bold rounded-xl transition-colors cursor-pointer ${
                              t.available
                                ? "bg-secondary text-ink group-hover:bg-lime"
                                : "bg-secondary/50 text-muted-foreground cursor-not-allowed pointer-events-none opacity-50"
                            }`}
                          >
                            {t.available ? "CHECK SLOTS →" : "UNAVAILABLE"}
                          </motion.div>
                        </Link>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}
          </AnimatePresence>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
