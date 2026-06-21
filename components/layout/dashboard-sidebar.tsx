"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Bell,
  ClipboardList,
  FileText,
  Home,
  MessageSquareQuote,
  Settings,
} from "lucide-react";
import { Logo } from "@/components/layout/logo";
import { cn } from "@/lib/utils";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: Home },
  { href: "/pour-requests", label: "Pour Requests", icon: ClipboardList },
  { href: "/quotes", label: "Quotes", icon: MessageSquareQuote },
  { href: "/bookings", label: "Bookings", icon: FileText },
  { href: "/notifications", label: "Notifications", icon: Bell },
  { href: "/settings", label: "Settings", icon: Settings },
];

export function DashboardSidebar() {
  const pathname = usePathname();

  return (
    <aside className="hidden min-h-screen w-72 border-r bg-concrete-black text-white lg:flex lg:flex-col">
      <div className="border-b border-white/10 p-6">
        <Logo className="text-xl text-white" markClassName="bg-primary" />
      </div>
      <nav className="flex-1 space-y-2 p-4">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold text-white/70 transition hover:bg-white/10 hover:text-white",
                isActive && "bg-primary text-white shadow-lg shadow-orange-950/20",
              )}
            >
              <Icon className="h-5 w-5" />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <div className="border-t border-white/10 p-4 text-xs text-white/50">
        Built for concrete operations teams.
      </div>
    </aside>
  );
}
