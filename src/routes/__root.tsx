import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { Suspense, lazy } from "react";
import { QueryClient } from "@tanstack/react-query";

import { ClientOnly } from "@/components/ui/ClientOnly";
import { ThemeProvider } from "@/contexts/ThemeContext";

const WhatsAppButton = lazy(() =>
  import("@/components/ui/WhatsAppButton").then((m) => ({ default: m.WhatsAppButton }))
);
const ChatBot = lazy(() =>
  import("@/components/ui/ChatBot").then((m) => ({ default: m.ChatBot }))
);

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <div className="text-8xl font-display font-extrabold text-gradient-brand mb-4 opacity-30 select-none">
          404
        </div>
        <h1 className="text-4xl font-display font-extrabold uppercase mb-3">Page not found</h1>
        <p className="text-sm text-muted-foreground mb-6">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-lime text-ink font-bold shadow-lime hover:scale-[1.02] transition-transform"
        >
          ← Go home
        </Link>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => { router.invalidate(); reset(); }}
            className="inline-flex items-center justify-center rounded-xl bg-lime px-5 py-2.5 text-sm font-bold text-ink shadow-lime hover:scale-[1.02] transition-transform"
          >
            Try again
          </button>
          <a href="/"
            className="inline-flex items-center justify-center rounded-xl border border-border bg-card px-5 py-2.5 text-sm font-bold text-foreground hover:bg-secondary transition-colors"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  return (
    <ThemeProvider>
      <Outlet />
      <ClientOnly>
        <Suspense fallback={null}>
          <WhatsAppButton />
          <ChatBot />
        </Suspense>
      </ClientOnly>
    </ThemeProvider>
  );
}
