"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { FileText, BookOpen, LayoutGrid } from "lucide-react";

interface TopNavProps {
  subtitle?: string;
  rightSlot?: React.ReactNode;
}

export default function TopNav({ subtitle, rightSlot }: TopNavProps) {
  const pathname = usePathname();

  const navItems = [
    { href: "/", label: "Studio", icon: LayoutGrid },
    { href: "/practice-sheet", label: "Practice Sheet", icon: FileText },
    { href: "/class-notes", label: "Class Notes", icon: BookOpen },
  ];

  return (
    <header className="no-print bg-slate-900 text-white border-b-2 border-orange-500 px-3 sm:px-5 py-2.5 flex items-center justify-between gap-2 shrink-0 z-20">
      <div className="flex items-center gap-3 min-w-0">
        <Link href="/" className="flex items-center gap-2.5 min-w-0">
          <div className="w-8 h-8 rounded bg-black border border-orange-500/50 p-0.5 flex items-center justify-center shrink-0 overflow-hidden">
            <img
              src="/images/uep-logo-header.png"
              alt="UEP Logo"
              className="w-full h-full object-contain"
            />
          </div>
          <div className="min-w-0">
            <div className="text-sm sm:text-base font-bold tracking-tight truncate">
              <span className="text-orange-400">UnifiedExamPrep</span>{" "}
              <span className="hidden md:inline text-slate-300 font-medium">• PDF Studio</span>
            </div>
            {subtitle && (
              <p className="text-[11px] text-slate-400 leading-tight truncate">{subtitle}</p>
            )}
          </div>
        </Link>

        <nav className="hidden sm:flex items-center gap-1 ml-2 bg-slate-800/80 p-1 rounded-lg border border-slate-700/70">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold transition ${
                  active
                    ? "bg-orange-500 text-white shadow-sm"
                    : "text-slate-300 hover:text-white hover:bg-slate-700/70"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="flex items-center gap-2 shrink-0">{rightSlot}</div>
    </header>
  );
}
