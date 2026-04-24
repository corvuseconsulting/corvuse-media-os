import { Sidebar } from "@/components/layout/Sidebar";

export default function DashboardLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen lg:grid lg:grid-cols-[320px_minmax(0,1fr)]">
      <Sidebar />
      <main className="app-scrollbar min-h-screen overflow-x-hidden p-4 md:p-8">{children}</main>
    </div>
  );
}
