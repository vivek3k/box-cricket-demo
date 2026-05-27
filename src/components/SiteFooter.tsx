import { Link } from "@tanstack/react-router";
import { motion } from "framer-motion";

export function SiteFooter() {
  return (
    <footer className="relative py-24 text-center overflow-hidden border-t border-border bg-secondary">
      <div className="absolute inset-0 ambient-grid opacity-60" />
      <div className="absolute -top-20 left-1/2 -translate-x-1/2 size-[500px] bg-lime/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="relative max-w-3xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.2, 0.7, 0, 1] }}
        >
          <h3 className="font-display text-4xl md:text-6xl uppercase font-extrabold mb-3 leading-none">
            Grab the bat.<br />
            <span className="text-gradient-brand">Book your turf.</span>
          </h3>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Open 7 days a week. Pay only for what you play.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link to="/book"
                className="px-8 py-4 bg-lime text-ink font-bold rounded-2xl hover:shadow-lime transition-shadow shadow-lime inline-block">
                BOOK A SLOT
              </Link>
            </motion.div>
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link to="/turfs"
                className="px-8 py-4 bg-card text-ink font-bold rounded-2xl border border-border hover:bg-secondary transition-colors inline-block">
                EXPLORE TURFS
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Links */}
        <div className="mt-12 flex flex-wrap justify-center gap-6 text-sm text-muted-foreground font-semibold">
          {[
            { to: "/turfs",   label: "Turfs" },
            { to: "/book",    label: "Book" },
            { to: "/about",   label: "About" },
            { to: "/contact", label: "Contact" },
            { to: "/login",   label: "Login" },
          ].map((l) => (
            <Link key={l.to} to={l.to} className="hover:text-ink transition-colors">{l.label}</Link>
          ))}
        </div>

        <div className="mt-10 pt-8 border-t border-border text-muted-foreground text-xs tracking-[0.2em] uppercase">
          © 2026 BoxPlay Sports · All rights reserved
        </div>
      </div>
    </footer>
  );
}
