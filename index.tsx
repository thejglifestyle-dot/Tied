import { createFileRoute, Link } from "@tanstack/react-router";

import { Logo } from "@/components/tied/primitives";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tied — calm gift planning for your household" },
      { name: "description", content: "Plan who you're buying for, track every gift from idea to wrapped, and share it all with your household." },
      { property: "og:title", content: "Tied — calm gift planning for your household" },
      { property: "og:description", content: "Plan who you're buying for, track every gift from idea to wrapped, and share it all with your household." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-10 px-6 py-20 text-center">
      <div className="rise-in flex items-center gap-3">
        <Logo className="h-8" />
        <span className="text-xl font-medium tracking-[0.3em]">TIED</span>
      </div>
      <div className="rise-in grid max-w-xl gap-5">
        <h1 className="text-4xl font-light leading-tight tracking-tight sm:text-6xl">
          Gift-giving, without the scramble.
        </h1>
        <p className="text-lg text-muted-foreground">
          One quiet place for your household to plan who to buy for, and follow every gift from
          idea to wrapped.
        </p>
      </div>
      <Link
        to="/events"
        className="rise-in inline-flex h-12 items-center rounded-full bg-primary px-8 text-primary-foreground shadow-soft transition-all duration-200 hover:bg-primary/90 active:scale-[0.97]"
      >
        Open Tied
      </Link>
      <div className="flex gap-3" aria-hidden="true">
        {["bg-sage", "bg-terracotta", "bg-slate", "bg-sand"].map((c) => (
          <span key={c} className={`size-3 rounded-full ${c}`} />
        ))}
      </div>
    </main>
  );
}
