import { useState, useEffect } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/contexts/ThemeContext";

const links = [
  { to: "/turfs",   label: "Turfs" },
  { to: "/book",    label: "Book" },
  { to: "/about",   label: "About" },
  { to: "/contact", label: "Contact" },
] as const;

export function SiteNav() {
  const [scrolled, setScrolled]     = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [userName, setUserName]     = useState<string | null>(null);
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();

  useEffect(() => {
    const sync = () => {
      try {
        const session = localStorage.getItem("user_session");
        const name    = localStorage.getItem("user_name");
        setUserName(session === "1" && name ? name : null);
      } catch { setUserName(null); }
    };
    sync();
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, []);

  const handleLogout = () => {
    try {
      localStorage.removeItem("user_session");
      localStorage.removeItem("user_name");
    } catch {}
    setUserName(null);
    setMobileOpen(false);
    navigate({ to: "/" });
  };

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", fn, { passive: true });
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <>
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.2, 0.7, 0, 1] }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-50 w-[94%] max-w-5xl"
      >
        <div
          className="card-soft rounded-2xl px-5 py-3 flex items-center justify-between transition-all duration-300"
          style={{
            background: theme === "dark"
              ? scrolled ? "rgba(24,26,42,0.97)" : "rgba(24,26,42,0.88)"
              : scrolled ? "rgba(255,255,255,0.97)" : "rgba(255,255,255,0.88)",
            backdropFilter: "blur(20px)",
            WebkitBackdropFilter: "blur(20px)",
          }}
        >
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <motion.div
              whileHover={{ rotate: 15, scale: 1.1 }}
              transition={{ type: "spring", stiffness: 400 }}
              className="size-9 bg-lime rounded-xl flex items-center justify-center shadow-lime"
            >
              <div className="size-3.5 bg-ink rounded-sm rotate-45" />
            </motion.div>
            <span className="font-display text-lg md:text-xl tracking-tight font-extrabold uppercase">
              Box<span className="text-lime">Play</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-semibold text-muted-foreground">
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 + i * 0.07, duration: 0.4 }}
              >
                <Link
                  to={l.to}
                  activeProps={{ className: "text-ink" }}
                  inactiveProps={{ className: "text-muted-foreground" }}
                  className="hover:text-ink transition-colors relative group"
                >
                  {l.label}
                  <span className="absolute -bottom-0.5 left-0 w-0 h-0.5 bg-lime group-hover:w-full transition-all duration-300 rounded-full" />
                </Link>
              </motion.div>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Dark mode toggle */}
            <motion.button
              onClick={toggleTheme}
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.93 }}
              className="size-9 rounded-xl flex items-center justify-center bg-secondary border border-border text-muted-foreground hover:text-ink hover:bg-lime/20 transition-all"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                </svg>
              ) : (
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                </svg>
              )}
            </motion.button>
            {userName ? (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/dashboard"
                  className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-secondary transition-colors group">
                  <div className="size-7 bg-lime rounded-full flex items-center justify-center text-xs font-bold text-ink uppercase">
                    {userName[0]}
                  </div>
                  <span className="text-xs font-bold capitalize text-ink">{userName}</span>
                </Link>
                <button onClick={handleLogout}
                  className="px-3 py-2 rounded-xl text-xs font-bold text-muted-foreground hover:text-ink hover:bg-secondary transition-colors">
                  Logout
                </button>
              </div>
            ) : (
              <Link to="/login"
                className="hidden md:flex px-4 py-2 rounded-xl text-xs font-bold text-muted-foreground hover:text-ink transition-colors">
                LOGIN
              </Link>
            )}
            <motion.div whileHover={{ scale: 1.04 }} whileTap={{ scale: 0.97 }}>
              <Link
                to="/book"
                className="bg-ink text-cream px-5 py-2.5 rounded-xl font-bold text-xs md:text-sm hover:bg-lime hover:text-ink transition-colors"
              >
                BOOK NOW
              </Link>
            </motion.div>

            {/* Hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden ml-1 p-1.5 rounded-lg hover:bg-secondary transition-colors"
              aria-label="Menu"
            >
              <div className="flex flex-col gap-1.5">
                {[0, 1, 2].map((i) => (
                  <motion.span
                    key={i}
                    animate={
                      mobileOpen
                        ? i === 0 ? { rotate: 45, y: 8 }
                        : i === 1 ? { opacity: 0, scaleX: 0 }
                        : { rotate: -45, y: -8 }
                        : { rotate: 0, y: 0, opacity: 1, scaleX: 1 }
                    }
                    transition={{ duration: 0.22 }}
                    className="block w-5 h-0.5 rounded-full bg-ink"
                  />
                ))}
              </div>
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0, 1] }}
            className="fixed top-[76px] left-4 right-4 z-40 bg-card card-soft rounded-2xl p-4 flex flex-col gap-1"
          >
            {links.map((l, i) => (
              <motion.div
                key={l.to}
                initial={{ opacity: 0, x: -12 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <Link
                  to={l.to}
                  onClick={() => setMobileOpen(false)}
                  className="block px-4 py-3 rounded-xl text-sm font-semibold hover:bg-secondary transition-colors"
                >
                  {l.label}
                </Link>
              </motion.div>
            ))}
            <div className="mt-2 pt-2 border-t border-border flex gap-2">
              {userName ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileOpen(false)}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold hover:bg-secondary transition-colors">
                    <div className="size-6 bg-lime rounded-full flex items-center justify-center text-xs font-bold text-ink uppercase">
                      {userName[0]}
                    </div>
                    <span className="capitalize">{userName}</span>
                  </Link>
                  <button onClick={handleLogout}
                    className="flex-1 py-2.5 rounded-xl text-sm font-bold text-destructive hover:bg-destructive/10 transition-colors">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center py-2.5 rounded-xl text-sm font-bold hover:bg-secondary transition-colors">
                    Login
                  </Link>
                  <Link to="/book" onClick={() => setMobileOpen(false)}
                    className="flex-1 text-center py-2.5 rounded-xl text-sm font-bold bg-lime text-ink hover:bg-lime/80 transition-colors">
                    Book Now
                  </Link>
                </>
              )}
            </div>
            <button
              onClick={toggleTheme}
              className="mt-1 w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold hover:bg-secondary transition-colors text-muted-foreground"
            >
              {theme === "dark" ? "☀️ Light Mode" : "🌙 Dark Mode"}
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
