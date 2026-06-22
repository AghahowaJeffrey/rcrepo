import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden
        className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-gradient-to-br from-violet-400 via-fuchsia-300 to-transparent opacity-40 blur-3xl"
      />
      <div
        aria-hidden
        className="absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-gradient-to-tr from-indigo-300 to-transparent opacity-30 blur-3xl"
      />

      <div className="relative max-w-6xl mx-auto px-6 pt-20 pb-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block text-xs font-medium tracking-wide uppercase text-violet-700 bg-violet-50 border border-violet-100 rounded-full px-3 py-1">
            Built for the Tens
          </span>
          <h1 className="mt-5 text-4xl sm:text-5xl font-semibold tracking-tight text-zinc-900 leading-[1.1]">
            Stop retyping reports in Notepad.
          </h1>
          <p className="mt-5 text-lg text-zinc-600 max-w-md">
            Fill in a simple form for whatever report is due — outreach, counts, attendance — and get back the
            exact formatted text, ready to copy and send.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <Link
              href="/reports"
              className="inline-flex items-center gap-2 rounded-full bg-zinc-900 text-white text-sm font-medium px-5 py-3 hover:bg-zinc-700 transition-colors"
            >
              Fill a report
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/admin/templates"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 text-zinc-700 text-sm font-medium px-5 py-3 hover:bg-zinc-50 transition-colors"
            >
              Manage templates
            </Link>
          </div>
        </div>

        <div className="relative">
          <div className="rounded-2xl border border-zinc-200 bg-white shadow-xl shadow-zinc-200/50 overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-zinc-100 bg-zinc-50">
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <span className="h-2.5 w-2.5 rounded-full bg-zinc-300" />
              <span className="ml-3 text-xs text-zinc-400">Outreach Report</span>
            </div>
            <div className="p-5 font-mono text-[13px] leading-relaxed text-zinc-700 whitespace-pre-wrap">
              {"*B. JEFFREY AGHAHOWA'S TEN*\n\n*MEETING TYPE:* *OUTREACH*\n\n *VENUE*: *FACULTY OF AGRIC'S GARDEN*\n\n *GROUP 1*\n √ (8:58am - 10:45am).\n"}
            </div>
            <div className="px-5 pb-5">
              <div className="inline-flex items-center gap-1.5 rounded-md bg-emerald-50 text-emerald-700 text-xs font-medium px-2.5 py-1.5">
                <Check className="h-3.5 w-3.5" />
                Copied to clipboard
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
