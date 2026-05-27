import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { motion } from "framer-motion";
import { registerUser } from "@/lib/users";

export const Route = createFileRoute("/signup")({
  component: SignupPage,
});

function SignupPage() {
  const navigate = useNavigate();
  const [showPw, setShowPw]       = useState(false);
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName]   = useState("");
  const [email, setEmail]         = useState("");
  const [phone, setPhone]         = useState("");
  const [password, setPassword]   = useState("");
  const [agreed, setAgreed]       = useState(false);
  const [error, setError]         = useState("");
  const [loading, setLoading]     = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!agreed) { setError("Please accept the Terms of Service to continue."); return; }
    if (password.length < 8) { setError("Password must be at least 8 characters."); return; }
    setLoading(true);
    setTimeout(() => {
      const result = registerUser({ firstName, lastName, email, phone, password });
      if ("error" in result) {
        setError(result.error);
        setLoading(false);
        return;
      }
      try {
        localStorage.setItem("user_session", "1");
        localStorage.setItem("user_name", result.firstName);
        window.dispatchEvent(new Event("storage"));
      } catch {}
      navigate({ to: "/dashboard" });
    }, 500);
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center px-4 py-12 relative overflow-hidden">
      <div className="absolute -top-40 -right-40 size-[500px] bg-pink/20 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 size-[500px] bg-lime/20 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute inset-0 ambient-grid opacity-50 pointer-events-none" />

      <div className="relative w-full max-w-md">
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
          <p className="text-muted-foreground text-sm mt-2">Create your free account</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.08, ease: [0.2, 0.7, 0, 1] as any }}
          className="card-soft rounded-3xl p-8"
        >
          {/* Social */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[{ label: "Google", icon: "🔵" }, { label: "Apple", icon: "🍎" }].map((s) => (
              <motion.button key={s.label}
                whileHover={{ scale: 1.02, y: -1 }} whileTap={{ scale: 0.98 }}
                className="flex items-center justify-center gap-2 py-3 rounded-xl bg-secondary border border-border text-sm font-semibold hover:border-lime transition-all">
                <span>{s.icon}</span> {s.label}
              </motion.button>
            ))}
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px bg-border" />
            <span className="text-xs text-muted-foreground font-semibold">OR</span>
            <div className="flex-1 h-px bg-border" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">First name</label>
                <input type="text" value={firstName} onChange={e => setFirstName(e.target.value)}
                  placeholder="First name" required
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all placeholder:text-muted-foreground" />
              </div>
              <div>
                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Last name</label>
                <input type="text" value={lastName} onChange={e => setLastName(e.target.value)}
                  placeholder="Last name" required
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all placeholder:text-muted-foreground" />
              </div>
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Email</label>
              <input type="email" value={email} onChange={e => setEmail(e.target.value)}
                placeholder="you@example.com" required
                className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all placeholder:text-muted-foreground" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Phone</label>
              <input type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                placeholder="+91 98765 43210" required
                className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all placeholder:text-muted-foreground" />
            </div>
            <div>
              <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1.5 block">Password</label>
              <div className="relative">
                <input type={showPw ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)}
                  placeholder="Min. 8 characters" required
                  className="w-full rounded-xl bg-secondary border border-border px-4 py-3 text-sm outline-none focus:border-lime focus:ring-2 focus:ring-lime/20 transition-all pr-11 placeholder:text-muted-foreground" />
                <button type="button" onClick={() => setShowPw((p) => !p)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-ink text-xs font-bold transition-colors">
                  {showPw ? "HIDE" : "SHOW"}
                </button>
              </div>
            </div>
            <label className="flex items-start gap-2 cursor-pointer select-none text-xs text-muted-foreground">
              <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)}
                className="accent-lime mt-0.5 flex-shrink-0" />
              I agree to the <span className="text-sky font-semibold hover:underline cursor-pointer">Terms of Service</span> and <span className="text-sky font-semibold hover:underline cursor-pointer">Privacy Policy</span>
            </label>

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
              className="w-full mt-2 py-4 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all disabled:opacity-60 flex items-center justify-center gap-2">
              {loading && <svg className="animate-spin" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>}
              {loading ? "Creating account…" : "CREATE ACCOUNT"}
            </motion.button>
          </form>

          <p className="text-center text-sm text-muted-foreground mt-5">
            Already have an account?{" "}
            <Link to="/login" className="font-bold text-ink hover:text-lime transition-colors">Sign in →</Link>
          </p>
        </motion.div>
      </div>
    </main>
  );
}
