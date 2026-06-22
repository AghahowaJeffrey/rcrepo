import Link from "next/link";

export function NavBar() {
  return (
    <header className="sticky top-0 z-50 border-b border-black/5 bg-white/80 backdrop-blur-md">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-6 w-6 rounded-md bg-gradient-to-br from-violet-600 to-fuchsia-500" />
          <span className="font-semibold tracking-tight">Report Generator</span>
        </Link>
        <nav className="hidden sm:flex items-center gap-8 text-sm text-zinc-600">
          <a href="#how-it-works" className="hover:text-zinc-900">
            How it works
          </a>
          <a href="#features" className="hover:text-zinc-900">
            Features
          </a>
          <Link href="/admin/templates" className="hover:text-zinc-900">
            Admin
          </Link>
        </nav>
        <Link
          href="/reports"
          className="rounded-full bg-zinc-900 text-white text-sm font-medium px-4 py-2 hover:bg-zinc-700 transition-colors"
        >
          Fill a report
        </Link>
      </div>
    </header>
  );
}
