import { Header } from "@/components/Header";
import { DashboardClient } from "./DashboardClient";

export default function DashboardPage() {
  return (
    <div className="bg-hero min-h-dvh">
      <div className="pointer-events-none absolute inset-0 grid-overlay" />
      <Header className="max-w-7xl" />
      <DashboardClient />
    </div>
  );
}

