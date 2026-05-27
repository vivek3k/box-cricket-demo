import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { motion, AnimatePresence } from "framer-motion";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { saveBooking, isLoggedIn } from "@/lib/bookings";

export const Route = createFileRoute("/book")({
  component: BookPage,
});

/* ─── Schedule data ──────────────────────────────────────────────────
   times[i] = start of slot i
   times[i+1] = end of slot i
   bookedHours[i] = true means the 1-hr block from times[i] to times[i+1] is taken
──────────────────────────────────────────────────────────────────── */
const times = [
  "05:00 PM", "06:00 PM", "07:00 PM", "08:00 PM",
  "09:00 PM", "10:00 PM", "11:00 PM", "12:00 AM",
];
const bookedHours = [false, false, true, false, false, true, false];
// 7 PM – 8 PM booked (index 2)  |  10 PM – 11 PM booked (index 5)

const HOUR_FEE    = 399;
const PLATFORM_FEE = 19;

/** Returns all valid end options from a given start index */
function getEndOptions(startIdx: number) {
  const opts: { endIdx: number; hours: number }[] = [];
  for (let i = startIdx; i < bookedHours.length; i++) {
    if (bookedHours[i]) break; // can't cross a booked block
    opts.push({ endIdx: i + 1, hours: i - startIdx + 1 });
  }
  return opts;
}

type Step    = "select" | "payment" | "confirmed";
type PayTab  = "upi"    | "bank";

/* ── QR placeholder ─────────────────────────────────────────────── */
function QRCode() {
  return (
    <div className="size-44 mx-auto rounded-2xl border-2 border-border bg-white p-2 flex items-center justify-center select-none">
      <svg viewBox="0 0 100 100" className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <rect x="2"  y="2"  width="26" height="26" rx="3" fill="none" stroke="#111" strokeWidth="3"/>
        <rect x="8"  y="8"  width="14" height="14" rx="1" fill="#111"/>
        <rect x="72" y="2"  width="26" height="26" rx="3" fill="none" stroke="#111" strokeWidth="3"/>
        <rect x="78" y="8"  width="14" height="14" rx="1" fill="#111"/>
        <rect x="2"  y="72" width="26" height="26" rx="3" fill="none" stroke="#111" strokeWidth="3"/>
        <rect x="8"  y="78" width="14" height="14" rx="1" fill="#111"/>
        {[
          [38,4],[44,4],[50,4],[56,4],[38,10],[50,10],[62,10],[38,16],[44,16],[56,16],[62,16],[38,22],[44,22],[50,22],[62,22],
          [4,38],[10,38],[22,38],[32,38],[38,38],[44,38],[50,38],[56,38],[62,38],[68,38],[74,38],[80,38],[86,38],[92,38],
          [4,44],[16,44],[28,44],[44,44],[56,44],[68,44],[80,44],[92,44],
          [4,50],[10,50],[22,50],[34,50],[46,50],[58,50],[70,50],[82,50],[94,50],
          [4,56],[16,56],[32,56],[44,56],[50,56],[62,56],[74,56],[86,56],
          [4,62],[10,62],[22,62],[38,62],[50,62],[62,62],[80,62],[92,62],
          [38,68],[50,68],[62,68],[74,68],[86,68],
          [38,74],[44,74],[56,74],[68,74],[80,74],[92,74],
          [38,80],[50,80],[62,80],[74,80],[86,80],[92,80],
          [38,86],[44,86],[56,86],[68,86],[80,86],[92,86],
          [38,92],[50,92],[68,92],[80,92],
        ].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="4" height="4" rx="0.5" fill="#111"/>
        ))}
      </svg>
    </div>
  );
}

function BookPage() {
  const [day,       setDay]       = useState(0);
  const [startIdx,  setStartIdx]  = useState<number | null>(null);
  const [endIdx,    setEndIdx]    = useState<number | null>(null);
  const [step,      setStep]      = useState<Step>("select");
  const [payTab,    setPayTab]    = useState<PayTab>("upi");
  const [copied,    setCopied]    = useState(false);
  const [coupon,    setCoupon]    = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError,   setCouponError]   = useState("");
  const [showAuthPrompt, setShowAuthPrompt] = useState(false);

  const days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(); d.setDate(d.getDate() + i); return d;
  });

  /* derived */
  const endOptions  = useMemo(() => startIdx !== null ? getEndOptions(startIdx) : [], [startIdx]);
  const duration    = startIdx !== null && endIdx !== null ? endIdx - startIdx : 0;
  const slotFee     = HOUR_FEE * Math.max(duration, 1);
  const discount    = couponApplied ? 50 : 0;
  const finalTotal  = slotFee + PLATFORM_FEE - discount;
  const hasSelection = startIdx !== null && endIdx !== null;

  const selectedTime = hasSelection
    ? `${times[startIdx!]} → ${times[endIdx!]}`
    : null;

  const bookingRef = useMemo(() => `BP-${Math.floor(Math.random() * 9000) + 1000}`, []);

  /* handlers */
  const handleStartSelect = (i: number) => {
    setStartIdx(i);
    setEndIdx(null); // reset end when start changes
  };

  const applyCoupon = () => {
    if (coupon.trim().toUpperCase() === "PLAY50") {
      setCouponApplied(true); setCouponError("");
    } else {
      setCouponError("Invalid coupon code"); setCouponApplied(false);
    }
  };

  const copyUPI = () => {
    navigator.clipboard.writeText("boxplay@ybl").catch(() => {});
    setCopied(true); setTimeout(() => setCopied(false), 2000);
  };

  const handleProceedToPayment = () => {
    if (!isLoggedIn()) { setShowAuthPrompt(true); return; }
    setStep("payment");
  };

  const handleConfirmBooking = () => {
    if (hasSelection) {
      saveBooking({
        turf: "The Green Box",
        area: "Andheri West",
        date: days[day].toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
        time: selectedTime!,
        duration,
        amount: finalTotal,
        code: bookingRef,
      });
    }
    setStep("confirmed");
  };

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SiteNav />

      <section className="pt-36 pb-28 lg:pb-24 px-4 sm:px-6 relative overflow-hidden">
        <div className="absolute -top-20 -left-20 size-[400px] bg-lime/30 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute bottom-20 right-0  size-[300px] bg-sky/20  blur-[100px] rounded-full pointer-events-none" />

        <div className="relative max-w-6xl mx-auto">

          {/* Step breadcrumb */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-8">
            {(["select", "payment", "confirmed"] as Step[]).map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div className={`size-7 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
                  step === s ? "bg-lime text-ink shadow-lime" :
                  (step === "payment" && i === 0) || step === "confirmed" ? "bg-lime/30 text-lime" :
                  "bg-secondary text-muted-foreground"
                }`}>{i + 1}</div>
                <span className={`text-xs font-semibold capitalize hidden sm:block ${step === s ? "text-ink" : "text-muted-foreground"}`}>
                  {s === "select" ? "Select Slot" : s === "payment" ? "Payment" : "Confirmed"}
                </span>
                {i < 2 && <div className="w-8 h-px bg-border mx-1" />}
              </div>
            ))}
          </motion.div>

          <motion.p initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
            className="text-xs font-bold uppercase tracking-widest text-orange mb-2">Reserve</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.06, ease: [0.2, 0.7, 0, 1] as any }}
            className="font-display font-extrabold uppercase text-4xl sm:text-5xl md:text-6xl mb-2 leading-none">
            <span className="text-gradient-brand">The Green Box</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
            className="text-muted-foreground mb-10">
            Andheri West · ₹{HOUR_FEE}/hr · Artificial Turf
          </motion.p>

          <AnimatePresence mode="wait">

            {/* ══ STEP 1: SELECT ══════════════════════════════════════ */}
            {step === "select" && (
              <motion.div key="select"
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
                className="grid lg:grid-cols-3 gap-6"
              >
                <div className="lg:col-span-2 space-y-6">

                  {/* Date picker */}
                  <div className="card-soft rounded-3xl p-6">
                    <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-4 font-bold">1. Select Date</h3>
                    <div className="grid grid-cols-7 gap-1 sm:gap-2">
                      {days.map((d, i) => (
                        <motion.button key={i} onClick={() => { setDay(i); setStartIdx(null); setEndIdx(null); }}
                          whileHover={{ scale: 1.06 }} whileTap={{ scale: 0.95 }}
                          className={`p-1.5 sm:p-3 rounded-xl text-center transition-all ${
                            day === i ? "bg-lime text-ink shadow-lime" : "bg-secondary hover:bg-yellow/50"
                          }`}>
                          <div className="text-[8px] sm:text-[10px] uppercase tracking-widest opacity-70 font-bold">
                            {d.toLocaleDateString("en-US", { weekday: "short" })}
                          </div>
                          <div className="text-base sm:text-2xl font-display font-extrabold mt-0.5 sm:mt-1">{d.getDate()}</div>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* ── Start time ────────────────────────────── */}
                  <div className="card-soft rounded-3xl p-6">
                    <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-1 font-bold">2. Pick a Start Time</h3>
                    <p className="text-xs text-muted-foreground mb-5">Tap any available slot to begin</p>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {bookedHours.map((booked, i) => (
                        <motion.button
                          key={i}
                          disabled={booked}
                          onClick={() => handleStartSelect(i)}
                          whileHover={!booked ? { scale: 1.04, y: -2 } : {}}
                          whileTap={!booked ? { scale: 0.97 } : {}}
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.2 + i * 0.04 }}
                          className={`relative py-4 px-3 rounded-2xl border text-center transition-all font-bold text-sm ${
                            booked
                              ? "border-border bg-secondary/50 opacity-40 cursor-not-allowed"
                              : startIdx === i
                              ? "border-lime bg-lime text-ink shadow-lime"
                              : "border-border bg-secondary hover:border-lime hover:bg-lime/10"
                          }`}
                        >
                          {/* Time label */}
                          <span className="font-mono text-base">{times[i]}</span>
                          {booked && (
                            <span className="block text-[10px] font-bold text-destructive mt-1 uppercase tracking-widest">Booked</span>
                          )}
                          {!booked && startIdx === i && (
                            <motion.span
                              initial={{ scale: 0 }} animate={{ scale: 1 }}
                              className="absolute -top-2 -right-2 size-5 bg-ink rounded-full flex items-center justify-center text-lime text-xs"
                            >✓</motion.span>
                          )}
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* ── End time (appears after start is chosen) ─ */}
                  <AnimatePresence>
                    {startIdx !== null && (
                      <motion.div
                        key="end-picker"
                        initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35 }}
                        className="card-soft rounded-3xl p-6 border-2 border-lime/30"
                      >
                        <h3 className="text-xs uppercase tracking-widest text-muted-foreground mb-1 font-bold">
                          3. How long do you want to play?
                        </h3>
                        <p className="text-xs text-muted-foreground mb-5">
                          Playing from <span className="font-bold text-ink font-mono">{times[startIdx]}</span> — pick your end time
                        </p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                          {endOptions.map(({ endIdx: eIdx, hours }) => (
                            <motion.button
                              key={eIdx}
                              onClick={() => setEndIdx(eIdx)}
                              whileHover={{ scale: 1.03, y: -2 }}
                              whileTap={{ scale: 0.97 }}
                              initial={{ opacity: 0, scale: 0.9 }}
                              animate={{ opacity: 1, scale: 1 }}
                              transition={{ delay: (eIdx - startIdx - 1) * 0.07 }}
                              className={`py-4 px-4 rounded-2xl border text-left transition-all ${
                                endIdx === eIdx
                                  ? "border-sky bg-sky/10 shadow-sky"
                                  : "border-border bg-secondary hover:border-sky hover:bg-sky/5"
                              }`}
                            >
                              <div className="flex items-center justify-between mb-2">
                                <span className={`font-mono font-bold text-sm ${endIdx === eIdx ? "text-sky" : ""}`}>
                                  Until {times[eIdx]}
                                </span>
                                {endIdx === eIdx && (
                                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}
                                    className="size-5 bg-sky rounded-full flex items-center justify-center text-white text-xs">✓</motion.span>
                                )}
                              </div>
                              <div className="flex items-baseline gap-2">
                                <span className={`font-display font-extrabold text-xl ${endIdx === eIdx ? "text-sky" : ""}`}>
                                  ₹{HOUR_FEE * hours}
                                </span>
                                <span className="text-xs text-muted-foreground font-medium">
                                  {hours} hr{hours > 1 ? "s" : ""}
                                </span>
                              </div>
                            </motion.button>
                          ))}
                        </div>

                        {/* Inline time visualiser */}
                        {endIdx !== null && (
                          <motion.div
                            initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                            className="mt-5 bg-lime/10 border border-lime/25 rounded-2xl px-4 sm:px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3"
                          >
                            <span className="text-2xl hidden sm:block">🏏</span>
                            <div className="flex-1">
                              <p className="text-xs text-muted-foreground font-semibold mb-1">Your session</p>
                              <p className="font-mono font-bold text-sm sm:text-base flex flex-wrap items-center gap-x-2 gap-y-1">
                                <span className="text-lime">{times[startIdx]}</span>
                                <span className="text-muted-foreground">→</span>
                                <span className="text-sky">{times[endIdx]}</span>
                                <span className="text-muted-foreground text-xs">({endIdx - startIdx} hr{endIdx - startIdx > 1 ? "s" : ""})</span>
                              </p>
                            </div>
                            <span className="font-display font-extrabold text-2xl text-orange">
                              ₹{HOUR_FEE * (endIdx - startIdx)}
                            </span>
                          </motion.div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* ── Summary sidebar ───────────────────────── */}
                <motion.aside initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.35, duration: 0.5 }}
                  className="card-soft rounded-3xl p-7 h-fit lg:sticky lg:top-28">
                  <h3 className="font-display font-extrabold uppercase text-xl mb-6">Booking Summary</h3>

                  <div className="space-y-3 text-sm">
                    <Row k="Turf"     v="The Green Box" />
                    <Row k="Location" v="Andheri West" />
                    <Row k="Date"     v={days[day].toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })} />
                    {hasSelection ? (
                      <>
                        <div className="flex justify-between">
                          <span className="text-muted-foreground">Time</span>
                          <span className="font-bold font-mono text-sky text-xs">{selectedTime}</span>
                        </div>
                        <Row k="Duration" v={`${duration} hr${duration > 1 ? "s" : ""}`} />
                      </>
                    ) : (
                      <Row k="Time" v={startIdx !== null ? `${times[startIdx]} → ?` : "— pick a slot"} />
                    )}
                  </div>

                  <div className="h-px bg-border my-5" />

                  {/* Coupon */}
                  <div className="mb-5">
                    <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Coupon Code</label>
                    <div className="flex gap-2">
                      <input
                        value={coupon} onChange={(e) => { setCoupon(e.target.value); setCouponError(""); }}
                        placeholder="e.g. PLAY50"
                        className="flex-1 rounded-xl bg-secondary border border-border px-3 py-2 text-sm outline-none focus:border-lime transition-colors font-mono placeholder:text-muted-foreground placeholder:font-sans"
                      />
                      <motion.button whileTap={{ scale: 0.97 }} onClick={applyCoupon}
                        className="px-4 py-2 rounded-xl bg-ink text-cream text-xs font-bold hover:bg-lime hover:text-ink transition-colors">
                        APPLY
                      </motion.button>
                    </div>
                    {couponApplied && <p className="text-xs text-lime font-bold mt-1.5">✓ ₹50 discount applied!</p>}
                    {couponError  && <p className="text-xs text-destructive font-bold mt-1.5">✗ {couponError}</p>}
                  </div>

                  <div className="space-y-2 text-sm">
                    <Row k={`Slot fee (${duration || "—"} hr${duration !== 1 ? "s" : ""})`} v={`₹${slotFee}`} />
                    <Row k="Platform fee" v={`₹${PLATFORM_FEE}`} />
                    {couponApplied && <Row k="Discount (PLAY50)" v={`-₹${discount}`} highlight />}
                  </div>
                  <div className="h-px bg-border my-4" />
                  <div className="flex justify-between items-baseline">
                    <span className="text-muted-foreground text-sm">Total</span>
                    <span className="font-display font-extrabold text-3xl text-ink">₹{finalTotal}</span>
                  </div>

                  <motion.button
                    disabled={!hasSelection}
                    onClick={handleProceedToPayment}
                    whileHover={hasSelection ? { scale: 1.02 } : {}}
                    whileTap={hasSelection ? { scale: 0.98 } : {}}
                    className="w-full mt-6 py-4 bg-lime text-ink font-bold rounded-2xl disabled:opacity-40 disabled:cursor-not-allowed enabled:shadow-lime transition-all">
                    PROCEED TO PAYMENT →
                  </motion.button>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest text-center mt-4 font-bold">Free cancel up to 6h before</p>
                </motion.aside>
              </motion.div>
            )}

            {/* ══ STEP 2: PAYMENT ══════════════════════════════════════ */}
            {step === "payment" && (
              <motion.div key="payment"
                initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
                className="grid lg:grid-cols-3 gap-6"
              >
                <div className="lg:col-span-2 space-y-5">
                  <div className="card-soft rounded-3xl p-7">
                    <h3 className="font-display font-extrabold uppercase text-xl mb-6">Complete Payment</h3>
                    <div className="flex bg-secondary rounded-xl p-1 mb-7 gap-1">
                      {([["upi", "📱 UPI / QR Code"], ["bank", "🏦 Bank Transfer"]] as [PayTab, string][]).map(([tab, label]) => (
                        <button key={tab} onClick={() => setPayTab(tab)}
                          className={`flex-1 py-2.5 rounded-lg text-sm font-bold transition-all ${payTab === tab ? "bg-card shadow-sm text-ink" : "text-muted-foreground hover:text-ink"}`}>
                          {label}
                        </button>
                      ))}
                    </div>

                    <AnimatePresence mode="wait">
                      {payTab === "upi" && (
                        <motion.div key="upi"
                          initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: 12 }} transition={{ duration: 0.25 }}
                          className="space-y-6"
                        >
                          <div className="text-center">
                            <p className="text-sm text-muted-foreground mb-4">Scan with any UPI app (GPay · PhonePe · Paytm · BHIM)</p>
                            <QRCode />
                            <div className="mt-4 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-lime/10 border border-lime/30">
                              <span className="text-sm animate-pulse">●</span>
                              <span className="text-xs font-bold text-lime">LIVE · Expires in 10 min</span>
                            </div>
                          </div>
                          <div className="h-px bg-border" />
                          <div>
                            <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2">Or pay using UPI ID</p>
                            <div className="flex items-center gap-3 bg-secondary rounded-2xl p-4 border border-border">
                              <span className="font-mono font-bold text-sm flex-1">boxplay@ybl</span>
                              <motion.button whileTap={{ scale: 0.95 }} onClick={copyUPI}
                                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${copied ? "bg-lime text-ink" : "bg-ink text-cream hover:bg-lime hover:text-ink"}`}>
                                {copied ? "✓ COPIED" : "COPY"}
                              </motion.button>
                            </div>
                          </div>
                          <div className="bg-yellow/20 border border-yellow/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="text-xs text-muted-foreground font-semibold">Amount to pay</p>
                              <p className="font-display font-extrabold text-3xl">₹{finalTotal}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground">Booking ref</p>
                              <p className="font-mono font-bold text-orange">{bookingRef}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}

                      {payTab === "bank" && (
                        <motion.div key="bank"
                          initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -12 }} transition={{ duration: 0.25 }}
                          className="space-y-4"
                        >
                          <div className="bg-sky/10 border border-sky/20 rounded-2xl p-5 space-y-4">
                            {[
                              { label: "Account Name",   val: "BoxPlay Sports Pvt Ltd" },
                              { label: "Account Number", val: "1234 5678 9012 3456" },
                              { label: "IFSC Code",      val: "HDFC0001234" },
                              { label: "Bank",           val: "HDFC Bank, Andheri Branch" },
                            ].map((row) => (
                              <div key={row.label} className="flex flex-wrap justify-between items-center gap-x-4 gap-y-0.5">
                                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">{row.label}</span>
                                <span className="font-mono font-bold text-sm text-ink">{row.val}</span>
                              </div>
                            ))}
                          </div>
                          <div className="bg-yellow/20 border border-yellow/40 rounded-2xl p-4 flex flex-wrap items-center justify-between gap-3">
                            <div>
                              <p className="text-xs text-muted-foreground font-semibold">Amount to transfer</p>
                              <p className="font-display font-extrabold text-3xl">₹{finalTotal}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-muted-foreground mb-1">Add in remarks</p>
                              <p className="font-mono font-bold text-orange text-sm">{bookingRef}</p>
                            </div>
                          </div>
                          <p className="text-xs text-muted-foreground text-center leading-relaxed">
                            After payment, your booking is confirmed within 15 minutes.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile confirm button */}
                  <div className="lg:hidden space-y-3">
                    <motion.button
                      onClick={handleConfirmBooking}
                      whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                      className="w-full py-4 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all">
                      ✓ I'VE PAID — CONFIRM BOOKING
                    </motion.button>
                    <p className="text-[10px] text-muted-foreground uppercase tracking-widest text-center font-bold">
                      Payment verified within 5 minutes
                    </p>
                  </div>

                  <button onClick={() => setStep("select")}
                    className="text-xs text-muted-foreground hover:text-ink font-semibold transition-colors flex items-center gap-1">
                    ← Go back and change slot
                  </button>
                </div>

                <motion.aside initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2, duration: 0.5 }}
                  className="card-soft rounded-3xl p-7 h-fit lg:sticky lg:top-28">
                  <h3 className="font-display font-extrabold uppercase text-xl mb-6">Order Summary</h3>
                  <div className="bg-lime/10 border border-lime/25 rounded-2xl p-5 mb-5 space-y-3 text-sm">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">🏏</span>
                      <div>
                        <p className="font-bold">The Green Box</p>
                        <p className="text-xs text-muted-foreground">Andheri West</p>
                      </div>
                    </div>
                    <div className="h-px bg-border" />
                    <div className="flex items-center justify-between font-mono font-bold">
                      <span className="text-muted-foreground text-xs">Time</span>
                      <span className="text-sky text-sm">{selectedTime}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Date</span>
                      <span className="font-bold">{days[day].toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">Duration</span>
                      <span className="font-bold">{duration} hr{duration > 1 ? "s" : ""}</span>
                    </div>
                  </div>
                  <div className="space-y-2 text-sm">
                    <Row k={`₹${HOUR_FEE} × ${duration} hr`} v={`₹${slotFee}`} />
                    <Row k="Platform fee" v={`₹${PLATFORM_FEE}`} />
                    {couponApplied && <Row k="Discount" v={`-₹${discount}`} highlight />}
                  </div>
                  <div className="h-px bg-border my-4" />
                  <div className="flex justify-between items-baseline mb-6">
                    <span className="text-muted-foreground text-sm">Total</span>
                    <span className="font-display font-extrabold text-3xl">₹{finalTotal}</span>
                  </div>
                  <motion.button
                    onClick={handleConfirmBooking}
                    whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all">
                    ✓ I'VE PAID — CONFIRM BOOKING
                  </motion.button>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest text-center mt-4 font-bold">
                    Payment verified within 5 minutes
                  </p>
                </motion.aside>
              </motion.div>
            )}

            {/* ══ STEP 3: CONFIRMED ════════════════════════════════════ */}
            {step === "confirmed" && (
              <motion.div key="confirmed"
                initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: [0.2, 0.7, 0, 1] as any }}
                className="max-w-lg mx-auto text-center py-10"
              >
                <motion.div
                  initial={{ scale: 0 }} animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
                  className="size-24 bg-lime rounded-full flex items-center justify-center mx-auto mb-6 shadow-lime">
                  <span className="text-4xl">✓</span>
                </motion.div>
                <h2 className="font-display font-extrabold uppercase text-4xl mb-3">Booking Confirmed!</h2>
                <p className="text-muted-foreground mb-8">You're all set. See you on the turf!</p>

                <div className="card-soft rounded-3xl p-7 text-left space-y-3 text-sm mb-8">
                  <Row k="Turf"     v="The Green Box" />
                  <Row k="Date"     v={days[day].toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" })} />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Time</span>
                    <span className="font-mono font-bold text-sky">{selectedTime}</span>
                  </div>
                  <Row k="Duration" v={`${duration} hr${duration > 1 ? "s" : ""}`} />
                  <div className="h-px bg-border my-2" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount paid</span>
                    <span className="font-display font-extrabold text-xl">₹{finalTotal}</span>
                  </div>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-muted-foreground">Booking code</span>
                    <span className="font-mono font-bold text-orange bg-orange/10 px-3 py-1 rounded-full text-sm">
                      {bookingRef}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3 justify-center">
                  <motion.button whileHover={{ scale: 1.02 }}
                    onClick={() => { setStep("select"); setStartIdx(null); setEndIdx(null); }}
                    className="px-7 py-3 bg-lime text-ink font-bold rounded-2xl shadow-lime">
                    Book Another Slot
                  </motion.button>
                  <Link to="/dashboard">
                    <motion.div whileHover={{ scale: 1.02 }}
                      className="px-7 py-3 bg-card border border-border font-bold rounded-2xl hover:bg-secondary transition-colors inline-block">
                      View My Bookings →
                    </motion.div>
                  </Link>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </section>
      <SiteFooter />

      {/* Mobile sticky bottom CTA — select step only */}
      {step === "select" && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 z-30 bg-card/95 border-t border-border p-4 backdrop-blur-md">
          <div className="flex items-center justify-between gap-4 max-w-lg mx-auto">
            <div>
              <p className="text-xs text-muted-foreground font-semibold">
                {hasSelection ? `${duration} hr${duration > 1 ? "s" : ""} · The Green Box` : "Select a slot to continue"}
              </p>
              <p className="font-display font-extrabold text-2xl">
                {hasSelection ? `₹${finalTotal}` : "—"}
              </p>
            </div>
            <motion.button
              disabled={!hasSelection}
              onClick={handleProceedToPayment}
              whileHover={hasSelection ? { scale: 1.02 } : {}}
              whileTap={hasSelection ? { scale: 0.98 } : {}}
              className="px-5 py-3.5 bg-lime text-ink font-bold rounded-2xl disabled:opacity-40 enabled:shadow-lime transition-all whitespace-nowrap text-sm">
              PROCEED →
            </motion.button>
          </div>
        </div>
      )}

      {/* Auth prompt modal */}
      <AnimatePresence>
        {showAuthPrompt && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ background: "rgba(0,0,0,0.45)", backdropFilter: "blur(6px)" }}
            onClick={() => setShowAuthPrompt(false)}
          >
            <motion.div
              initial={{ scale: 0.88, opacity: 0, y: 24 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.2, 0.7, 0, 1] as any }}
              className="bg-card card-soft rounded-3xl w-full max-w-sm p-8 text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="size-16 bg-lime/20 rounded-full flex items-center justify-center mx-auto mb-5">
                <span className="text-3xl">🔒</span>
              </div>
              <h3 className="font-display font-extrabold uppercase text-2xl mb-2">Login to Book</h3>
              <p className="text-sm text-muted-foreground mb-7">
                You need to be signed in to confirm a booking and track your sessions.
              </p>
              <div className="flex flex-col gap-3">
                <Link to="/login" onClick={() => setShowAuthPrompt(false)}>
                  <motion.div
                    whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                    className="w-full py-3.5 bg-lime text-ink font-bold rounded-2xl shadow-lime hover:shadow-none transition-all"
                  >
                    SIGN IN →
                  </motion.div>
                </Link>
                <Link to="/signup" onClick={() => setShowAuthPrompt(false)}>
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    className="w-full py-3 bg-secondary text-ink font-bold rounded-2xl hover:bg-secondary/80 transition-colors"
                  >
                    Create Account
                  </motion.div>
                </Link>
                <button onClick={() => setShowAuthPrompt(false)}
                  className="text-xs text-muted-foreground hover:text-ink transition-colors font-semibold mt-1">
                  Maybe later
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

function Row({ k, v, highlight }: { k: string; v: string; highlight?: boolean }) {
  return (
    <div className="flex justify-between">
      <span className="text-muted-foreground">{k}</span>
      <span className={`font-bold ${highlight ? "text-lime" : ""}`}>{v}</span>
    </div>
  );
}
