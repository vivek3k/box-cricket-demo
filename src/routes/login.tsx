import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { validateLogin } from "@/lib/users";

export const Route = createFileRoute("/login")({
  component: LoginPage,
});

function LoginPage() {
  const navigate = useNavigate();
  const [showPw, setShowPw] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    setTimeout(() => {
      if (email === "admin@boxplay.com" && password === "Admin@123") {
        localStorage.setItem("admin_session", "1");
        navigate({ to: "/admin" });
      } else {
        const user = validateLogin(email, password);
        if (user) {
          localStorage.setItem("user_session", "1");
          localStorage.setItem("user_name", user.firstName);
          window.dispatchEvent(new Event("storage"));
          navigate({ to: "/dashboard" });
        } else {
          setError("Invalid email or password.");
        }
      }
      setLoading(false);
    }, 600);
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4 relative overflow-hidden">
      {/* Colour blobs */}
      <div className="absolute -top-40 -left-40 size-[500px] bg-lime/25 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 size-[500px] bg-sky/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 ambient-grid opacity-50 pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-8"
        >
          <Link to="/" className="inline-flex items-center gap-2.5 justify-center">
            <div className="size-10 bg-lime rounded-xl flex items-center justify-center shadow-lime">
              <div className="size-4 bg-ink rounded-sm rotate-45" />
            </div>
            <span className="font-display text-2xl font-extrabold uppercase">
              Box<span className="text-lime">Play</span>
            </span>
          </Link>
          <p className="text-muted-foreground text-sm mt-2">Sign in to your account</p>
        </motion.div>

        {/* Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.2, 0.7, 0, 1] }}
          className="card-soft rounded-3xl p-8"
        >
          {/* Social buttons */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { label: "Google", icon: "🔵" },
              { label: "Apple",  icon: "🍎" },
            ].map((s) => (
              <motion.button
                key={s.label}
                whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary border border-border text-sm font-semibold hover:border-lime transition-all"
              >
                <span>{s.icon}</span> {s.label}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground font-semibold">OR CONTINUE WITH EMAIL</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
                Email
              </label>
              <input
                type="email" value={email} onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com" required
                className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all placeholder:text-muted-foreground"
              />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  value={password} onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" required
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all pr-11 placeholder:text-muted-foreground"
                />
                <button
                  type="button" onClick={() => setShowPw((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-ink transition-colors text-xs font-bold"
                >
                  {showPw ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input type="checkbox" className="accent-lime" />
                <span className="text-muted-foreground">Remember me</span>
              </label>
              <Link to="/login" className="text-sky font-semibold hover:underline">Forgot password?</Link>
            </div>

            {error && (
              <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }}
                className="text-xs font-bold text-destructive bg-destructive/10 px-4 py-2.5 rounded-xl">
                {error}
              </motion.p>
            )}

            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
              disabled={loading}
              className="w-full mt-2 py-4 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading && <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>}
              {loading ? "Signing in…" : "SIGN IN"}
            </motion.button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-5">
            No account?{" "}
            <Link to="/signup" className="font-bold text-ink hover:text-lime transition-colors">
              Sign up free →
            </Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}
