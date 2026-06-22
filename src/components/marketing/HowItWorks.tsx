import { FileText, ListChecks, Copy } from "lucide-react";

const steps = [
  {
    icon: FileText,
    title: "Paste the report once",
    body: "An admin pastes the raw report text and the app detects the variable parts automatically — names, dates, counts, repeating groups.",
  },
  {
    icon: ListChecks,
    title: "Anyone fills the form",
    body: "No login needed. Pick the report type, fill in this week's numbers and names, done in under a minute.",
  },
  {
    icon: Copy,
    title: "Copy and send",
    body: "The exact formatted text comes out the other side — bold headers, asterisks, and all — ready to paste straight into WhatsApp.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="max-w-6xl mx-auto px-6 py-24">
      <div className="max-w-xl">
        <h2 className="text-sm font-medium text-violet-700 uppercase tracking-wide">How it works</h2>
        <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">From blank form to sent report in three steps</p>
      </div>

      <div className="mt-12 grid sm:grid-cols-3 gap-8">
        {steps.map((step, i) => {
          const Icon = step.icon;
          return (
            <div key={step.title} className="relative">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-900 text-white text-sm font-semibold">
                  {i + 1}
                </div>
                <Icon className="h-5 w-5 text-violet-600" />
              </div>
              <h3 className="mt-4 font-semibold text-zinc-900">{step.title}</h3>
              <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{step.body}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
