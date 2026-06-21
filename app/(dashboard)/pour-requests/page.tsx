import { Plus } from "lucide-react";
import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const requests = [
  {
    project: "Downtown slab pour",
    date: "Jun 28, 8:00 AM",
    location: "Austin, TX",
    volume: "42 yd",
    mix: "4000 PSI",
    status: "Offers received",
  },
  {
    project: "Retail pad prep",
    date: "Jun 29, 1:00 PM",
    location: "Round Rock, TX",
    volume: "28 yd",
    mix: "3500 PSI",
    status: "Matching",
  },
  {
    project: "Warehouse footings",
    date: "Jul 1, 6:30 AM",
    location: "Georgetown, TX",
    volume: "76 yd",
    mix: "Fiber mix",
    status: "Booked",
  },
];

export default function PourRequestsPage() {
  return (
    <>
      <PageHeader
        eyebrow="Contractor workflow"
        title="Pour Requests"
        description="Create, monitor, and manage concrete pour requests with date, time, site, volume, and mix requirements."
        action={
          <Button>
            <Plus className="mr-2 h-4 w-4" />
            New request
          </Button>
        }
      />

      <Card>
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] text-left text-sm">
              <thead className="border-b bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-4">Project</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Location</th>
                  <th className="px-5 py-4">Volume</th>
                  <th className="px-5 py-4">Mix</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>
              <tbody>
                {requests.map((request) => (
                  <tr key={request.project} className="border-b last:border-0">
                    <td className="px-5 py-4 font-bold text-concrete-black">{request.project}</td>
                    <td className="px-5 py-4 text-slate-600">{request.date}</td>
                    <td className="px-5 py-4 text-slate-600">{request.location}</td>
                    <td className="px-5 py-4 text-slate-600">{request.volume}</td>
                    <td className="px-5 py-4 text-slate-600">{request.mix}</td>
                    <td className="px-5 py-4">
                      <Badge variant={request.status === "Booked" ? "success" : "warning"}>{request.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </>
  );
}
