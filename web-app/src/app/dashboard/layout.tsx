import type { Metadata } from "next";
import LeftPanel from "@/components/LeftPanel";

export const metadata: Metadata = { title: "Dashboard" };

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      <div className="w-64 shrink-0">
        <LeftPanel />
      </div>
      <main className="flex-1 min-w-0 overflow-y-auto">{children}</main>
    </div>
  );
}