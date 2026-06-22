import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-zinc-100">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-zinc-500">
        <div className="flex items-center gap-2">
          <span className="h-5 w-5 rounded-md bg-gradient-to-br from-violet-600 to-fuchsia-500" />
          <span className="font-medium text-zinc-700">Report Generator</span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/reports" className="hover:text-zinc-900">
            Fill a report
          </Link>
          <Link href="/admin/templates" className="hover:text-zinc-900">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}
