import { CalendarDays } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const bookings = [
  {
    project: "Warehouse footings",
    supplier: "Hill Country Batch",
    scheduled: "Jul 1, 6:45 AM",
    truck: "Truck 14",
    status: "Truck assigned",
  },
  {
    project: "Medical office slab",
    supplier: "Lone Star Ready Mix",
    scheduled: "Jul 2, 9:00 AM",
    truck: "Pending",
    status: "Pending dispatch",
  },
  {
    project: "Residential driveway",
    supplier: "Capitol Concrete Supply",
    scheduled: "Jul 3, 11:15 AM",
    truck: "Truck 8",
    status: "Confirmed",
  },
];

export default function BookingsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Confirmed work"
        title="Bookings"
        description="Track accepted quotes, supplier commitments, dispatch assignments, and delivery statuses."
        action={
          <Button variant="outline">
            <CalendarDays className="mr-2 h-4 w-4" />
            Calendar view
          </Button>
        }
      />

      <Card>
        <CardHeader>
          <CardTitle>Upcoming bookings</CardTitle>
        </CardHeader>
        <CardContent className="grid gap-4">
          {bookings.map((booking) => (
            <div key={booking.project} className="grid gap-4 rounded-2xl border p-4 md:grid-cols-[1.2fr_1fr_1fr_auto] md:items-center">
              <div>
                <p className="font-bold text-concrete-black">{booking.project}</p>
                <p className="text-sm text-slate-500">{booking.supplier}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Scheduled</p>
                <p className="text-sm text-slate-700">{booking.scheduled}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Truck</p>
                <p className="text-sm text-slate-700">{booking.truck}</p>
              </div>
              <Badge variant={booking.status === "Pending dispatch" ? "warning" : "success"}>{booking.status}</Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </>
  );
}
