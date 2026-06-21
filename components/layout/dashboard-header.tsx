import Link from "next/link";
import { Bell, Menu, Search } from "lucide-react";
import { signOut } from "@/lib/auth/actions";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/layout/logo";

type DashboardHeaderProps = {
  email?: string | null;
  role?: string | null;
};

export function DashboardHeader({ email, role }: DashboardHeaderProps) {
  return (
    <header className="sticky top-0 z-30 border-b bg-white/90 backdrop-blur">
      <div className="flex h-20 items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon" className="lg:hidden" aria-label="Open navigation">
            <Menu className="h-5 w-5" />
          </Button>
          <Logo className="text-lg lg:hidden" />
          <div className="hidden h-11 w-[360px] items-center gap-3 rounded-full border bg-slate-50 px-4 text-sm text-slate-500 md:flex">
            <Search className="h-4 w-4" />
            Search pours, bookings, suppliers
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Button asChild variant="ghost" size="icon" aria-label="Notifications">
            <Link href="/notifications">
              <Bell className="h-5 w-5" />
            </Link>
          </Button>
          <div className="hidden text-right sm:block">
            <p className="text-sm font-semibold text-concrete-black">{email ?? "BatchBoss user"}</p>
            <p className="text-xs capitalize text-slate-500">{role ?? "operator"}</p>
          </div>
          <form action={signOut}>
            <Button variant="outline" size="sm">Sign out</Button>
          </form>
        </div>
      </div>
    </header>
  );
}
