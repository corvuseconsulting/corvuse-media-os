"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BarChart3, BrainCircuit, BriefcaseBusiness, CandlestickChart, Gauge, Layers3, Settings, Sparkles } from "lucide-react";
import clsx from "clsx";

const navItems = [
  { href: "/", label: "Command Center", icon: Gauge },
  { href: "/market-intelligence", label: "Market Intelligence", icon: CandlestickChart },
  { href: "/asset-lab", label: "Asset Lab", icon: Sparkles },
  { href: "/production-waterfall", label: "Production Waterfall", icon: Layers3 },
  { href: "/proof-engine", label: "Proof Engine", icon: BrainCircuit },
  { href: "/revenue-engine", label: "Revenue Engine", icon: BarChart3 },
  { href: "/founder-os", label: "Founder OS", icon: BriefcaseBusiness },
  { href: "/settings", label: "Settings", icon: Settings }
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="panel mesh sticky top-0 flex h-screen w-full max-w-80 flex-col border-r bg-[var(--sidebar-bg)] p-5">
      <div className="mb-8 space-y-3 border-b border-[var(--border-light)] pb-6">
        <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">
          Corvuse Media OS
        </p>
        <div>
          <h1 className="font-display text-3xl leading-none text-white">
            Founder-led media, run like an operating system.
          </h1>
          <p className="mt-3 max-w-xs text-sm leading-6 text-[var(--text-secondary)]">
            The cockpit exists to answer one question: what is the highest-leverage asset to create next?
          </p>
        </div>
      </div>

      <nav className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={"/" as any}
              className={clsx(
                "group flex items-center gap-3 rounded-2xl border px-4 py-3 transition",
                active
                  ? "border-[var(--accent)] bg-[var(--accent-glow)] text-white"
                  : "border-transparent bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-light)] hover:bg-white/3 hover:text-white"
              )}
            >
              <Icon className="h-4 w-4" />
              <span className="text-sm">{item.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto rounded-2xl border border-[var(--border-light)] bg-[var(--surface)] p-4">
        <p className="text-xs uppercase tracking-[0.25em] text-[var(--text-muted)]">Operating loop</p>
        <p className="mt-3 text-sm leading-6 text-[var(--text-secondary)]">
          Signal → Asset → Distribution → Revenue → Proof → Better Recommendation
        </p>
      </div>
    </aside>
  );
}
