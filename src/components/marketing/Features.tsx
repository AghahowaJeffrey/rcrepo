import { LayoutGrid, Users, MessageSquareText, Smartphone, ShieldCheck, RefreshCw } from "lucide-react";

const features = [
  {
    icon: LayoutGrid,
    color: "bg-violet-100 text-violet-700",
    title: "Visual template builder",
    body: "Add, reorder, and configure fields by clicking — no JSON editing. Paste a new report format and the fields are detected for you.",
  },
  {
    icon: Users,
    color: "bg-fuchsia-100 text-fuchsia-700",
    title: "Built for groups and lists",
    body: "Repeatable groups (Group 1, Group 2...), attendance fields with present/absent logic, and open-ended name lists — all first-class field types.",
  },
  {
    icon: MessageSquareText,
    color: "bg-indigo-100 text-indigo-700",
    title: "Exact plain-text output",
    body: "Output preserves the *bold* asterisk formatting your group already uses on WhatsApp — copy and paste with nothing to clean up.",
  },
  {
    icon: Smartphone,
    color: "bg-emerald-100 text-emerald-700",
    title: "Works from any phone",
    body: "Filling out a report is a public link with no login — whoever's on duty can open it on their phone and send the report themselves.",
  },
  {
    icon: ShieldCheck,
    color: "bg-amber-100 text-amber-700",
    title: "Admin-gated templates",
    body: "Only logged-in admins can create or edit report templates, so the formats your group relies on can't be changed by accident.",
  },
  {
    icon: RefreshCw,
    color: "bg-sky-100 text-sky-700",
    title: "Synced across devices",
    body: "Templates live in a shared database, not a phone's local storage — everyone sees the same report types, wherever they're filling them out from.",
  },
];

export function Features() {
  return (
    <section id="features" className="bg-zinc-50 border-y border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 py-24">
        <div className="max-w-xl">
          <h2 className="text-sm font-medium text-violet-700 uppercase tracking-wide">Features</h2>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-zinc-900">Everything the reports actually need</p>
        </div>

        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-2xl border border-zinc-200 bg-white p-6">
                <div className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${feature.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-semibold text-zinc-900">{feature.title}</h3>
                <p className="mt-2 text-sm text-zinc-600 leading-relaxed">{feature.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
