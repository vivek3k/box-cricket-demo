import { motion } from "framer-motion";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

const faqs = [
  { q: "How early can I book a slot?", a: "Slots open 14 days in advance. Captains get 21-day priority booking and waitlist auto-promote." },
  { q: "What's included with each turf?", a: "Artificial grass turf, wickets, safety nets, lighting after dark, drinking water, and changing space." },
  { q: "Can I cancel or reschedule?", a: "Free cancellation up to 6 hours before your slot. Reschedule once for free from your dashboard." },
  { q: "Do you have tournaments?", a: "Yes — weekly leagues and weekend knockouts with prize pools. Form a team and join from the dashboard." },
  { q: "Is there a mobile app?", a: "Web app works great on mobile (installable as a PWA). Native apps coming soon — request early access from your dashboard." },
];

export function FAQ() {
  return (
    <section className="py-24 px-6 bg-secondary border-y border-border">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: [0.2, 0.7, 0, 1] }}
          className="text-center mb-12"
        >
          <p className="text-xs font-bold uppercase tracking-widest text-sky mb-2">FAQ</p>
          <h2 className="font-display font-extrabold text-4xl md:text-5xl uppercase">Common questions</h2>
        </motion.div>

        <Accordion type="single" collapsible className="space-y-3">
          {faqs.map((f, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.45 }}
            >
              <AccordionItem
                value={`item-${i}`}
                className="card-soft rounded-2xl px-6 border-0 hover:shadow-sm transition-shadow"
              >
                <AccordionTrigger className="text-left font-bold text-base hover:no-underline py-5 text-ink">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground pb-5 leading-relaxed">{f.a}</AccordionContent>
              </AccordionItem>
            </motion.div>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
