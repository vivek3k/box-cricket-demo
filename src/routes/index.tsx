import { createFileRoute } from "@tanstack/react-router";
import { SiteNav } from "@/components/SiteNav";
import { SiteFooter } from "@/components/SiteFooter";
import { Hero } from "@/components/home/Hero";
import { LiveTicker } from "@/components/home/LiveTicker";
import { InstantBooking } from "@/components/home/InstantBooking";
import { Stats } from "@/components/home/Stats";
import { DashboardPreview } from "@/components/home/DashboardPreview";
import { FAQ } from "@/components/home/FAQ";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground overflow-x-hidden">
      <SiteNav />
      <Hero />
      <LiveTicker />
      <InstantBooking />
      <DashboardPreview />
      <Stats />
      <FAQ />
      <SiteFooter />
    </main>
  );
}
