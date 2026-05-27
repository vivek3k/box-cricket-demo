import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Message = { from: "bot" | "user"; text: string };

const quickReplies = ["Available slots?", "Pricing info", "How to book?", "Nearby turfs"];

const botReplies: Record<string, string> = {
  "available slots": "🟢 Today's open slots: 5 PM–6 PM, 6 PM–7 PM, 8 PM–9 PM, 10 PM–11 PM. Book now before they fill up!",
  "pricing info":    "💰 Slots start at ₹399/hr + ₹19 platform fee. Premium turfs from ₹599/hr. No hidden charges!",
  "how to book":     "📱 Easy! Click 'Book Now' → pick turf → select date & time → confirm. Done in 30 seconds!",
  "nearby turfs":    "📍 We have 6 turfs near you: The Green Box (Andheri), SixHitter Arena (Bandra), Rooftop Cage (Juhu) & more!",
};

function getReply(msg: string): string {
  const key = msg.toLowerCase().replace("?", "");
  for (const [k, v] of Object.entries(botReplies)) {
    if (key.includes(k)) return v;
  }
  return "🤖 I can help you book a slot, check pricing, or find turfs! Try one of the quick options below.";
}

export function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "👋 Hey! I'm BoxBot. How can I help you book a turf today?" },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const sendMsg = (text: string) => {
    if (!text.trim()) return;
    setMessages((m) => [...m, { from: "user", text }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [...m, { from: "bot", text: getReply(text) }]);
    }, 800 + Math.random() * 400);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className="fixed bottom-24 right-6 z-50 size-14 rounded-full flex items-center justify-center bg-sky shadow-sky"
        aria-label="Open chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }} className="text-white text-2xl font-bold leading-none">×</motion.span>
          ) : (
            <motion.span key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}
              transition={{ duration: 0.2 }}>
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-6">
                <path d="M4.913 2.658c2.075-.27 4.19-.408 6.337-.408 2.147 0 4.262.139 6.337.408 1.922.25 3.291 1.861 3.405 3.727a4.403 4.403 0 0 0-1.032-.211 50.89 50.89 0 0 0-8.42 0c-2.358.196-4.04 2.19-4.04 4.434v4.286a4.47 4.47 0 0 0 2.433 3.984L7.28 21.53A.75.75 0 0 1 6 21v-4.03a48.527 48.527 0 0 1-1.087-.128C2.905 16.58 1.5 14.833 1.5 12.862V6.638c0-1.97 1.405-3.718 3.413-3.979Z" />
                <path d="M15.75 7.5c-1.376 0-2.739.057-4.086.169C10.124 7.797 9 9.103 9 10.609v4.285c0 1.507 1.128 2.814 2.67 2.94 1.243.102 2.5.157 3.768.165l2.782 2.781a.75.75 0 0 0 1.28-.53v-2.39l.33-.026c1.542-.125 2.67-1.433 2.67-2.94v-4.286c0-1.505-1.125-2.811-2.664-2.94A49.392 49.392 0 0 0 15.75 7.5Z" />
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.25, ease: [0.2, 0.7, 0, 1] }}
            className="fixed bottom-44 right-6 z-50 w-80 sm:w-96 rounded-2xl overflow-hidden flex flex-col card-soft"
            style={{ maxHeight: "460px" }}
          >
            {/* Header */}
            <div className="px-4 py-3 bg-sky flex items-center gap-3">
              <div className="size-9 rounded-full bg-white/20 flex items-center justify-center text-base flex-shrink-0">🤖</div>
              <div>
                <p className="text-sm font-bold text-white">BoxBot</p>
                <p className="text-[10px] text-white/70 font-semibold tracking-wider">AI ASSISTANT · ONLINE</p>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-0 bg-secondary/40">
              {messages.map((m, i) => (
                <motion.div key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.from === "user"
                      ? "bg-sky text-white font-medium"
                      : "bg-card text-ink border border-border"
                  }`}>
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-card rounded-2xl px-4 py-3 flex gap-1 items-center border border-border">
                    {[0, 150, 300].map((d) => (
                      <span key={d} className="size-1.5 bg-sky rounded-full animate-bounce"
                        style={{ animationDelay: `${d}ms` }} />
                    ))}
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <div className="px-3 py-2 flex flex-wrap gap-1.5 border-t border-border bg-card">
              {quickReplies.map((q) => (
                <button key={q} onClick={() => sendMsg(q)}
                  className="text-xs px-3 py-1.5 rounded-full bg-secondary border border-border hover:bg-sky hover:text-white hover:border-sky transition-all font-semibold">
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="p-3 flex gap-2 border-t border-border bg-card">
              <input
                type="text" value={input} onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMsg(input)}
                placeholder="Type a message…"
                className="flex-1 rounded-xl px-3 py-2 text-sm bg-secondary border border-border outline-none focus:border-sky transition-colors placeholder:text-muted-foreground"
              />
              <motion.button whileTap={{ scale: 0.9 }} onClick={() => sendMsg(input)}
                className="size-9 rounded-xl bg-sky flex items-center justify-center flex-shrink-0 hover:bg-sky/80 transition-colors">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="white" className="size-4">
                  <path d="M3.478 2.405a.75.75 0 0 0-.926.94l2.432 7.905H13.5a.75.75 0 0 1 0 1.5H4.984l-2.432 7.905a.75.75 0 0 0 .926.94 60.519 60.519 0 0 0 18.445-8.986.75.75 0 0 0 0-1.218A60.517 60.517 0 0 0 3.478 2.405Z" />
                </svg>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
