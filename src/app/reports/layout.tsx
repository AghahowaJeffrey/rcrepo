import { AppHeader } from "@/components/app/AppHeader";

export default function ReportsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50">
      <AppHeader />
      <main className="flex-1">{children}</main>
    </div>
  );
}
