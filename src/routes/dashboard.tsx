import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { getBookings, type Booking } from "@/lib/bookings";

export const Route = createFileRoute("/dashboard")({
  component: DashboardPage,
});

function DashboardPage() {
  const [bookings] = useState<Booking[]>(() => getBookings());

  const userName = (() => {
    try { return localStorage.getItem("user_name") || "Player"; } catch { return "Player"; }
  })();

  const stats = [
    { v: String(bookings.length),  k: "Total Bookings",  color: "bg-lime" },
    { v: String(bookings.length),  k: "Upcoming",        color: "bg-sky" },
    {
      v: bookings.length
        ? `₹${bookings.reduce((s, b) => s + b.amount, 0).toLocaleString("en-IN")}`
        : "₹0",
      k: "Total Spent",
      color: "bg-yellow",
    },
    { v: "4.9★", k: "Avg Rating", color: "bg-pink" },
  ];

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* Header */}
      <section className="pt-36 pb-10 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute -top-20 -right-20 size-[400px] bg-sky/25 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 size-[300px] bg-lime/15 blur-[100px] rounded-full pointer-events-none" />
        <div className="relative max-w-7xl mx-auto">
          <motion.p
            initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-orange mb-2"
          >
            Welcome back, <span className="capitalize">{userName}</span>
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.2, 0.7, 0, 1] as any }}
            className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl leading-none"
          >
            Your <span className="text-gradient-brand">bookings</span>
          </motion.h1>
        </div>
      </section>

      {/* Quick stats */}
      <section className="px-4 sm:px-6 pb-8">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.k}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.07, duration: 0.5 }}
              whileHover={{ y: -4 }}
              className={`${s.color} text-ink rounded-2xl p-6 text-center`}
            >
              <div className="font-display font-extrabold text-3xl md:text-4xl mb-1">{s.v}</div>
              <div className="text-ink/70 text-[10px] uppercase tracking-widest font-bold">{s.k}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Bookings table */}
      <section className="px-4 sm:px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.5 }}
            className="font-display font-extrabold uppercase text-2xl mb-5"
          >
            My Bookings
          </motion.h2>

          <AnimatePresence mode="wait">
            {bookings.length === 0 ? (
              /* Empty state */
              <motion.div
                key="empty"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="card-soft rounded-3xl p-16 text-center"
              >
                <div className="text-6xl mb-5">🏏</div>
                <h3 className="font-display font-extrabold uppercase text-2xl mb-3">No bookings yet</h3>
                <p className="text-muted-foreground mb-8 max-w-sm mx-auto">
                  Book your first slot and it'll show up here — along with your booking code and all details.
                </p>
                <Link to="/book">
                  <motion.div
                    whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                    className="inline-block px-8 py-4 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all"
                  >
                    BOOK YOUR FIRST SLOT →
                  </motion.div>
                </Link>
              </motion.div>
            ) : (
              /* Bookings table */
              <motion.div
                key="table"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="card-soft rounded-3xl overflow-hidden"
              >
                {/* Mobile cards */}
                <div className="md:hidden divide-y divide-border">
                  {bookings.map((b, i) => (
                    <motion.div
                      key={b.id}
                      initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.06 }}
                      className="p-5 space-y-2"
                    >
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="font-bold">{b.turf}</p>
                          <p className="text-xs text-muted-foreground">{b.area}</p>
                        </div>
                        <span className="text-[10px] font-extrabold px-3 py-1 rounded-full bg-lime/20 text-ink">
                          {b.status.toUpperCase()}
                        </span>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted-foreground">
                        <span>📅 {b.date}</span>
                        <span>🕐 {b.time}</span>
                        <span>⏱ {b.duration}hr</span>
                      </div>
                      <div className="flex justify-between items-center pt-1">
                        <span className="font-mono font-bold text-orange text-sm">{b.code}</span>
                        <span className="font-display font-extrabold text-lg">₹{b.amount}</span>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Desktop table */}
                <table className="w-full text-sm hidden md:table">
                  <thead className="text-left text-muted-foreground text-[10px] uppercase tracking-widest bg-secondary">
                    <tr>
                      <th className="px-6 py-4 font-bold">Date</th>
                      <th className="px-6 py-4 font-bold">Turf</th>
                      <th className="px-6 py-4 font-bold">Time</th>
                      <th className="px-6 py-4 font-bold">Duration</th>
                      <th className="px-6 py-4 font-bold">Code</th>
                      <th className="px-6 py-4 font-bold">Amount</th>
                      <th className="px-6 py-4 font-bold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bookings.map((b, i) => (
                      <motion.tr
                        key={b.id}
                        initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.06, duration: 0.4 }}
                        className="border-t border-border hover:bg-secondary/60 transition-colors"
                      >
                        <td className="px-6 py-5 font-bold">{b.date}</td>
                        <td className="px-6 py-5">
                          <p className="font-bold">{b.turf}</p>
                          <p className="text-xs text-muted-foreground">{b.area}</p>
                        </td>
                        <td className="px-6 py-5 font-mono text-sky text-xs font-bold">{b.time}</td>
                        <td className="px-6 py-5 text-muted-foreground">{b.duration} hr{b.duration > 1 ? "s" : ""}</td>
                        <td className="px-6 py-5 font-mono font-bold text-orange">{b.code}</td>
                        <td className="px-6 py-5 font-display font-extrabold">₹{b.amount}</td>
                        <td className="px-6 py-5">
                          <span className="text-[10px] font-extrabold px-3 py-1 rounded-full bg-lime/20 text-ink">
                            {b.status.toUpperCase()}
                          </span>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </motion.div>
            )}
          </AnimatePresence>

          {bookings.length > 0 && (
            <motion.div
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
              className="mt-6 text-center"
            >
              <Link to="/book">
                <motion.div
                  whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}
                  className="inline-block px-8 py-4 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all"
                >
                  + BOOK ANOTHER SLOT
                </motion.div>
              </Link>
            </motion.div>
          )}
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
