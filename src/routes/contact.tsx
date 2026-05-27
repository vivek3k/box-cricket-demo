import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
});

const faqs = [
  { q: "How do I cancel a booking?", a: "You can cancel up to 6 hours before your slot from the dashboard. Full refund is credited instantly." },
  { q: "Can I book multiple hours?", a: "Yes! Select multiple consecutive time slots during checkout for extended play sessions." },
  { q: "What payment methods are accepted?", a: "We accept UPI, credit/debit cards, net banking and all major wallets like PhonePe, GPay, Paytm." },
  { q: "Is there a minimum team size?", a: "No minimum! You can book even for solo batting practice. Most turfs accommodate 6–12 players comfortably." },
  { q: "Can I bring my own equipment?", a: "Absolutely. All turfs also provide basic equipment (bats, ball, gloves) free of charge if needed." },
];

function ContactPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [sent, setSent] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />

      {/* Header */}
      <section className="pt-36 pb-10 px-6 relative overflow-hidden">
        <div className="absolute -top-20 -left-20 size-[400px] bg-orange/25 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-20 -right-20 size-[300px] bg-pink/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute inset-0 ambient-grid opacity-50 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto text-center">
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-orange mb-2"
          >Get in touch</motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.2, 0.7, 0, 1] }}
            className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-7xl mb-4 leading-none"
          >
            We'd love to <span className="text-gradient-brand">hear you</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
            className="text-muted-foreground max-w-lg mx-auto"
          >Have a question, feedback or partnership request? Drop us a message below.</motion.p>
        </div>
      </section>

      <section className="px-6 pb-16">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10">

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.2, 0.7, 0, 1] }}
            className="card-soft rounded-3xl p-8"
          >
            <h2 className="font-display font-extrabold uppercase text-2xl mb-6">Send a message</h2>
            <div className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {["Name", "Phone"].map((lbl) => (
                  <div key={lbl}>
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">{lbl}</label>
                    <input type="text" placeholder={lbl}
                      className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all placeholder:text-muted-foreground" />
                  </div>
                ))}
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Email</label>
                <input type="email" placeholder="you@example.com"
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all placeholder:text-muted-foreground" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Message</label>
                <textarea rows={5} placeholder="Tell us how we can help…"
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all resize-none placeholder:text-muted-foreground" />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {sent ? (
                <motion.div key="sent"
                  initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
                  className="mt-6 py-4 text-center bg-lime/10 border border-lime/30 rounded-2xl text-lime font-bold">
                  ✓ Message sent! We'll reply within 24 hours.
                </motion.div>
              ) : (
                <motion.button key="btn"
                  whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                  onClick={() => setSent(true)}
                  className="w-full mt-6 py-4 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all">
                  SEND MESSAGE →
                </motion.button>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Info + Map placeholder */}
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease: [0.2, 0.7, 0, 1] }}
              className="card-soft rounded-3xl p-8"
            >
              <h2 className="font-display font-extrabold uppercase text-xl mb-5">Contact info</h2>
              <div className="space-y-4 text-sm">
                {[
                  { icon: "📍", label: "Address", val: "Mumbai · Bangalore · Hyderabad" },
                  { icon: "📞", label: "Phone",   val: "+91 99999 99999" },
                  { icon: "✉️", label: "Email",   val: "hello@boxplay.in" },
                  { icon: "🕐", label: "Hours",   val: "Mon–Sun · 5 AM – 11 PM" },
                ].map((item) => (
                  <div key={item.label} className="flex gap-3">
                    <span className="text-lg">{item.icon}</span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-0.5">{item.label}</p>
                      <p className="font-semibold">{item.val}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social icons */}
              <div className="mt-6 flex gap-3">
                {["Instagram", "Twitter", "LinkedIn", "YouTube"].map((s) => (
                  <motion.button key={s}
                    whileHover={{ y: -3, scale: 1.08 }}
                    className="size-10 rounded-xl bg-secondary border border-border flex items-center justify-center text-xs font-bold hover:bg-lime hover:text-ink hover:border-lime transition-all">
                    {s[0]}
                  </motion.button>
                ))}
              </div>
            </motion.div>

            {/* Map placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="card-soft rounded-3xl overflow-hidden h-52 flex items-center justify-center bg-secondary"
            >
              <div className="text-center">
                <div className="text-4xl mb-2">🗺️</div>
                <p className="text-sm text-muted-foreground font-semibold">Google Maps placeholder</p>
                <p className="text-xs text-muted-foreground">Mumbai · Bandra West</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 pb-24">
        <div className="max-w-3xl mx-auto">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-display font-extrabold uppercase text-3xl md:text-4xl text-center mb-10"
          >
            Frequently asked <span className="text-gradient-brand">questions</span>
          </motion.h2>

          <div className="space-y-3">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                className="card-soft rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left font-semibold hover:bg-secondary/50 transition-colors"
                >
                  <span>{faq.q}</span>
                  <motion.span
                    animate={{ rotate: openFaq === i ? 45 : 0 }}
                    transition={{ duration: 0.22 }}
                    className="text-lime text-xl font-bold ml-4 flex-shrink-0"
                  >+</motion.span>
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: [0.2, 0.7, 0, 1] }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 pb-4 text-sm text-muted-foreground leading-relaxed">{faq.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <SiteFooter />
    </main>
  );
}
