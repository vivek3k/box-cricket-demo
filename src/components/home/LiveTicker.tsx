import { motion } from "framer-motion";

const items = [
  { t: "The Green Box · 09:00 PM · OPEN",          c: "text-lime" },
  { t: "SixHitter Arena · 08:00 PM · BOOKED",       c: "text-muted-foreground" },
  { t: "Rooftop Cage · 10:00 PM · OPEN",            c: "text-sky" },
  { t: "Yorker Yard · 11:00 PM · 2 LEFT",           c: "text-orange" },
  { t: "Boundary Box · 07:00 PM · SOLD OUT",        c: "text-pink" },
  { t: "Cover Drive Cage · 06:00 PM · OPEN",        c: "text-lime" },
  { t: "The Green Box · 06:00 PM · OPEN",           c: "text-lime" },
  { t: "Yorker Yard · 08:00 PM · 3 LEFT",           c: "text-orange" },
];

export function LiveTicker() {
  const row = [...items, ...items];
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5, delay: 0.3 }}
      className="relative overflow-hidden border-y border-border bg-yellow/20 py-3"
    >
      {/* Left fade */}
      <div className="absolute left-0 top-0 bottom-0 w-16 bg-gradient-to-r from-yellow/20 to-transparent z-10 pointer-events-none" />
      {/* Right fade */}
      <div className="absolute right-0 top-0 bottom-0 w-16 bg-gradient-to-l from-yellow/20 to-transparent z-10 pointer-events-none" />

      <div className="flex gap-10 animate-marquee whitespace-nowrap font-mono text-xs font-bold">
        {row.map((it, i) => (
          <span key={i} className={`flex items-center gap-2 ${it.c}`}>
            <span className="animate-pulse">●</span>
            {it.t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}
