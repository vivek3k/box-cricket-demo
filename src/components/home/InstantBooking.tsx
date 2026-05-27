import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";
import turfRooftop from "@/assets/turf-rooftop.jpg";
import turfSkybox from "@/assets/turf-skybox.jpg";
import heroArena from "@/assets/hero-arena.jpg";

const days = ["Today", "Tomorrow", "Fri, 24 Oct"];

type Slot = { time: string; price?: string; status: "open" | "booked" };
type Tier = "lime" | "sky" | "orange";

const tierClasses: Record<Tier, { badge: string; price: string; cta: string; shadow: string }> = {
  lime:   { badge: "bg-lime/15 text-ink",          price: "text-ink",    cta: "group-hover:bg-lime group-hover:text-ink",    shadow: "hover:shadow-lime" },
  sky:    { badge: "bg-sky/15 text-sky",            price: "text-sky",    cta: "group-hover:bg-sky group-hover:text-white",   shadow: "hover:shadow-sky" },
  orange: { badge: "bg-orange/15 text-orange",      price: "text-orange", cta: "group-hover:bg-orange group-hover:text-white",shadow: "hover:shadow-orange" },
};

const turfs: { name: string; area: string; badge: string; tier: Tier; img: string; slots: Slot[] }[] = [
  {
    name: "The Green Box", area: "Andheri West", badge: "POPULAR", tier: "lime", img: heroArena,
    slots: [
      { time: "06:00 PM – 07:00 PM", price: "₹399", status: "open" },
      { time: "07:00 PM – 08:00 PM", status: "booked" },
      { time: "08:00 PM – 09:00 PM", price: "₹499", status: "open" },
    ],
  },
  {
    name: "SixHitter Arena", area: "Bandra East", badge: "PREMIUM", tier: "sky", img: turfSkybox,
    slots: [
      { time: "05:00 PM – 06:00 PM", price: "₹599", status: "open" },
      { time: "06:00 PM – 07:00 PM", price: "₹599", status: "open" },
      { time: "09:00 PM – 10:00 PM", price: "₹699", status: "open" },
    ],
  },
  {
    name: "Rooftop Cage", area: "Juhu · Open-air", badge: "NEW", tier: "orange", img: turfRooftop,
    slots: [
      { time: "05:00 PM – 06:00 PM", price: "₹449", status: "open" },
      { time: "07:00 PM – 08:00 PM", status: "booked" },
      { time: "09:00 PM – 10:00 PM", price: "₹449", status: "open" },
    ],
  },
];

export function InstantBooking() {
  const [day, setDay] = useState(0);

  return (
    <section className="py-24 px-6 bg-secondary border-y border-border relative overflow-hidden">
      <div className="absolute -top-20 -right-20 size-[300px] bg-lime/15 blur-[100px] rounded-full pointer-events-none" />
      <div className="max-w-7xl mx-auto">

        {/* Header row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6, ease: [0.2, 0.7, 0, 1] }}
          >
            <p className="text-xs font-bold uppercase tracking-widest text-orange mb-2">Instant booking</p>
            <h2 className="font-display font-extrabold text-4xl md:text-5xl uppercase">
              Pick a slot.<br />Start playing.
            </h2>
          </motion.div>

          {/* Day switcher */}
          <motion.div
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.1 }}
            className="flex bg-card p-1 rounded-xl border border-border self-start md:self-auto"
          >
            {days.map((d, i) => (
              <button
                key={d}
                onClick={() => setDay(i)}
                className={`px-5 py-2 rounded-lg text-sm font-semibold transition-all ${
                  day === i ? "bg-ink text-cream shadow-sm" : "text-muted-foreground hover:text-ink"
                }`}
              >
                {d}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {turfs.map((t, i) => {
            const c = tierClasses[t.tier];
            return (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: i * 0.1, ease: [0.2, 0.7, 0, 1] }}
                whileHover={{ y: -5 }}
                className={`group card-soft rounded-[28px] overflow-hidden transition-all duration-300 ${c.shadow}`}
              >
                {/* Image */}
                <div className="relative overflow-hidden">
                  <motion.img
                    src={t.img} alt={t.name} loading="lazy"
                    width={896} height={500}
                    className="w-full h-44 object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
                  {/* Badge */}
                  <span className={`absolute top-3 left-3 text-[10px] font-extrabold px-3 py-1.5 rounded-full ${c.badge} bg-white/90 backdrop-blur-sm`}>
                    {t.badge}
                  </span>
                </div>

                {/* Content */}
                <div className="p-6">
                  <div className="flex justify-between items-start mb-5">
                    <div>
                      <h3 className="text-lg font-bold">{t.name}</h3>
                      <p className="text-sm text-muted-foreground">{t.area}</p>
                    </div>
                  </div>

                  {/* Slots */}
                  <div className="space-y-1 mb-6">
                    {t.slots.map((s) => (
                      <div
                        key={s.time}
                        className={`flex justify-between text-sm py-2.5 border-b border-border last:border-0 ${s.status === "booked" ? "opacity-40" : ""}`}
                      >
                        <span className="text-muted-foreground">{s.time}</span>
                        {s.status === "open" ? (
                          <span className={`font-mono font-bold ${c.price}`}>{s.price}</span>
                        ) : (
                          <span className="text-destructive font-mono text-xs font-bold">BOOKED</span>
                        )}
                      </div>
                    ))}
                  </div>

                  <Link
                    to="/book"
                    className={`block text-center w-full py-3.5 bg-secondary text-ink font-bold rounded-2xl transition-all duration-200 ${c.cta}`}
                  >
                    VIEW FULL SCHEDULE
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
