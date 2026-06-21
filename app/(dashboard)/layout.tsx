import { redirect } from "next/navigation";
import { DashboardHeader } from "@/components/layout/dashboard-header";
import { DashboardSidebar } from "@/components/layout/dashboard-sidebar";
import { MobileDashboardNav } from "@/components/layout/mobile-dashboard-nav";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const role = typeof user.user_metadata?.role === "string" ? user.user_metadata.role : "operator";

  return (
    <div className="min-h-screen bg-slate-50">
      <div className="flex">
        <DashboardSidebar />
        <div className="min-w-0 flex-1">
          <DashboardHeader email={user.email} role={role} />
          <main className="px-4 py-6 pb-24 sm:px-6 lg:px-8 lg:pb-8">{children}</main>
        </div>
      </div>
      <MobileDashboardNav />
    </div>
  );
}
