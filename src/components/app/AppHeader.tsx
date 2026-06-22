import Link from "next/link";

export function AppHeader() {
  return (
    <header className="border-b border-zinc-100 bg-white">
      <div className="max-w-5xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-600 to-fuchsia-500" />
          <span className="font-semibold tracking-tight text-zinc-900">Report Generator</span>
        </Link>
        <nav className="flex items-center gap-6 text-sm text-zinc-600">
          <Link href="/reports" className="hover:text-zinc-900">
            Fill a report
          </Link>
          <Link href="/admin/templates" className="hover:text-zinc-900">
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
