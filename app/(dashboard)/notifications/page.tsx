import { BellRing } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const notifications = [
  {
    title: "New quote received",
    message: "Lone Star Ready Mix quoted Downtown slab pour for $5,820.",
    type: "Quote",
    time: "2 minutes ago",
  },
  {
    title: "Truck assigned",
    message: "Truck 14 was assigned to Warehouse footings.",
    type: "Dispatch",
    time: "18 minutes ago",
  },
  {
    title: "Booking confirmed",
    message: "Residential driveway has been confirmed for Jul 3 at 11:15 AM.",
    type: "Booking",
    time: "1 hour ago",
  },
];

export default function NotificationsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Alerts"
        title="Notifications"
        description="Stay current on matches, quotes, bookings, delivery updates, billing events, and system messages."
        action={
          <Button variant="outline">
            <BellRing className="mr-2 h-4 w-4" />
            Mark all read
          </Button>
        }
      />

      <div className="grid gap-4">
        {notifications.map((notification) => (
          <Card key={`${notification.title}-${notification.time}`}>
            <CardContent className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-start">
              <div>
                <div className="mb-2 flex items-center gap-2">
                  <Badge variant="warning">{notification.type}</Badge>
                  <span className="text-xs text-slate-400">{notification.time}</span>
                </div>
                <p className="font-bold text-concrete-black">{notification.title}</p>
                <p className="mt-1 text-sm text-slate-600">{notification.message}</p>
              </div>
              <Button variant="ghost" size="sm">View</Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
