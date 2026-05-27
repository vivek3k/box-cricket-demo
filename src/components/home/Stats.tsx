import { motion } from "framer-motion";

const stats = [
  { v: "1.2M+", k: "Balls Bowled",   bg: "bg-lime",   delay: 0 },
  { v: "48",    k: "Turfs Live",      bg: "bg-sky",    delay: 0.1 },
  { v: "4.9",   k: "Avg Rating",      bg: "bg-yellow", delay: 0.2 },
  { v: "24/7",  k: "Online Booking",  bg: "bg-pink",   delay: 0.3 },
];

export function Stats() {
  return (
    <section className="py-20 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-5">
        {stats.map((s) => (
          <motion.div
            key={s.k}
            initial={{ opacity: 0, y: 32, scale: 0.93 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6, delay: s.delay, ease: [0.2, 0.7, 0, 1] }}
            whileHover={{ y: -6, scale: 1.03 }}
            className={`${s.bg} text-ink rounded-3xl p-8 text-center cursor-default transition-shadow hover:shadow-lg`}
          >
            <div className="font-display font-extrabold text-5xl md:text-6xl mb-2">{s.v}</div>
            <div className="text-ink/70 text-xs uppercase tracking-[0.2em] font-bold">{s.k}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
