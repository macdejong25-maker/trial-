import { CalendarDays, ClipboardList, MessageSquareQuote, Truck } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { StatCard } from "@/components/dashboard/stat-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const stats = [
  { label: "Active pours", value: "12", detail: "4 need supplier offers", icon: ClipboardList },
  { label: "Open quotes", value: "18", detail: "6 expiring today", icon: MessageSquareQuote },
  { label: "Booked jobs", value: "9", detail: "This week", icon: CalendarDays },
  { label: "Truck assignments", value: "7", detail: "2 pending dispatch", icon: Truck },
];

const activity = [
  ["Downtown slab pour", "Supplier quote received", "2 min ago"],
  ["Warehouse footings", "Truck 14 assigned", "18 min ago"],
  ["Retail pad prep", "Booking confirmed", "1 hr ago"],
];

export default function DashboardHomePage() {
  return (
    <>
      <PageHeader
        eyebrow="Operations command center"
        title="Dashboard Home"
        description="A role-aware overview of concrete pour requests, supplier quote activity, bookings, and dispatch status."
        action={<Button>New pour request</Button>}
      />

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.4fr_0.6fr]">
        <Card>
          <CardHeader>
            <CardTitle>Today&apos;s schedule</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {[
              ["8:00 AM", "Downtown slab pour", "42 yd - 4000 PSI", "Offers received"],
              ["11:30 AM", "Warehouse footings", "76 yd - fiber mix", "Truck assigned"],
              ["2:00 PM", "Residential driveway", "12 yd - 3000 PSI", "Matching"],
            ].map(([time, title, detail, status]) => (
              <div key={title} className="flex flex-col justify-between gap-3 rounded-2xl border p-4 sm:flex-row sm:items-center">
                <div>
                  <p className="text-sm font-bold text-primary">{time}</p>
                  <p className="font-bold text-concrete-black">{title}</p>
                  <p className="text-sm text-slate-500">{detail}</p>
                </div>
                <Badge variant={status === "Matching" ? "warning" : "secondary"}>{status}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {activity.map(([title, event, time]) => (
              <div key={`${title}-${event}`} className="border-b pb-4 last:border-0 last:pb-0">
                <p className="font-semibold text-concrete-black">{event}</p>
                <p className="text-sm text-slate-500">{title}</p>
                <p className="mt-1 text-xs text-slate-400">{time}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </>
  );
}
