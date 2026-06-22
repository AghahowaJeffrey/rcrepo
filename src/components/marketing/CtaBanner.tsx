import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  return (
    <section className="max-w-6xl mx-auto px-6 py-20">
      <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-8 py-16 text-center">
        <div
          aria-hidden
          className="absolute -top-20 right-0 h-64 w-64 rounded-full bg-gradient-to-br from-violet-500 to-fuchsia-500 opacity-30 blur-3xl"
        />
        <h2 className="relative text-3xl sm:text-4xl font-semibold tracking-tight text-white">
          Your next report is a form away.
        </h2>
        <p className="relative mt-3 text-zinc-300 max-w-md mx-auto">
          No setup, no install — just open the link and fill it in.
        </p>
        <Link
          href="/reports"
          className="relative mt-8 inline-flex items-center gap-2 rounded-full bg-white text-zinc-900 text-sm font-medium px-5 py-3 hover:bg-zinc-100 transition-colors"
        >
          Fill a report
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
