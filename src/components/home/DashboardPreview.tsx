import { motion } from "framer-motion";

export function DashboardPreview() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0, 1] }}
          className="card-soft rounded-[40px] overflow-hidden bg-card"
        >
          <div className="grid lg:grid-cols-12">
            {/* Sidebar */}
            <div className="lg:col-span-4 p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-border bg-secondary">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="flex items-center gap-4 mb-10"
              >
                <div className="size-16 rounded-full bg-gradient-to-br from-lime via-yellow to-orange p-[3px]">
                  <div className="size-full rounded-full bg-card grid place-items-center font-display font-extrabold text-xl text-ink">AM</div>
                </div>
                <div>
                  <h4 className="text-xl font-bold">Arjun Mehta</h4>
                  <p className="text-xs text-orange font-bold tracking-widest uppercase">Captain · 12 wins</p>
                </div>
              </motion.div>

              <nav className="space-y-4 text-sm">
                {[
                  { l: "Upcoming Bookings", active: true,  dot: "bg-lime" },
                  { l: "Match History",     active: false, dot: "bg-border" },
                  { l: "My Teams",          active: false, dot: "bg-border" },
                  { l: "Wallet · ₹240",     active: false, dot: "bg-border" },
                ].map((item, i) => (
                  <motion.div
                    key={item.l}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.25 + i * 0.07, duration: 0.4 }}
                    whileHover={{ x: 4 }}
                    className={`flex items-center gap-3 cursor-pointer transition-colors ${
                      item.active ? "text-ink font-bold" : "text-muted-foreground hover:text-ink"
                    }`}
                  >
                    <div className={`size-2 rounded-full ${item.dot}`} />
                    <span>{item.l}</span>
                  </motion.div>
                ))}
              </nav>
            </div>

            {/* Main panel */}
            <div className="lg:col-span-8 p-10 lg:p-12">
              <motion.h4
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.15, duration: 0.5 }}
                className="text-2xl font-display font-extrabold uppercase mb-8"
              >Your next match</motion.h4>

              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.25, duration: 0.5 }}
                className="bg-lime/15 border border-lime/30 rounded-3xl p-7"
              >
                <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-center md:text-left">
                  {[
                    { label: "Date & Time", val: "24 Oct · 08:30 PM" },
                    { label: "Turf",        val: "The Green Box" },
                    { label: "Code",        val: "BP-992", mono: true },
                  ].map((item, i) => (
                    <div key={item.label}>
                      <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1 font-bold">{item.label}</p>
                      <p className={`text-xl md:text-2xl font-bold ${item.mono ? "font-mono text-orange" : ""}`}>{item.val}</p>
                      {i < 2 && <div className="h-12 w-px bg-border hidden md:block absolute" />}
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.35, duration: 0.45 }}
                  whileHover={{ y: -3 }}
                  className="p-6 bg-yellow/20 rounded-2xl border border-yellow/40"
                >
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-3 font-bold">Reward Points</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-display font-extrabold">2,450</span>
                    <span className="text-orange text-sm font-bold">+120 today</span>
                  </div>
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.42, duration: 0.45 }}
                  whileHover={{ y: -3 }}
                  className="p-6 bg-sky/15 rounded-2xl border border-sky/30"
                >
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest mb-3 font-bold">Win Ratio</p>
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-display font-extrabold text-sky">74%</span>
                    <span className="text-muted-foreground text-xs tracking-tighter uppercase font-bold">last 30 matches</span>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
