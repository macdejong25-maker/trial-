import { PageHeader } from "@/components/dashboard/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const quotes = [
  {
    supplier: "Lone Star Ready Mix",
    project: "Downtown slab pour",
    price: "$5,820",
    delivery: "Jun 28, 8:15 AM",
    status: "Submitted",
  },
  {
    supplier: "Capitol Concrete Supply",
    project: "Retail pad prep",
    price: "$3,640",
    delivery: "Jun 29, 1:30 PM",
    status: "Submitted",
  },
  {
    supplier: "Hill Country Batch",
    project: "Warehouse footings",
    price: "$10,950",
    delivery: "Jul 1, 6:45 AM",
    status: "Accepted",
  },
];

export default function QuotesPage() {
  return (
    <>
      <PageHeader
        eyebrow="Marketplace offers"
        title="Quotes"
        description="Review supplier offers, pricing, delivery windows, and quote validity before accepting a booking."
      />

      <div className="grid gap-5 lg:grid-cols-3">
        {quotes.map((quote) => (
          <Card key={`${quote.supplier}-${quote.project}`}>
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>{quote.supplier}</CardTitle>
                  <p className="mt-1 text-sm text-slate-500">{quote.project}</p>
                </div>
                <Badge variant={quote.status === "Accepted" ? "success" : "warning"}>{quote.status}</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="rounded-2xl bg-slate-50 p-4">
                <p className="text-sm text-slate-500">Total quote</p>
                <p className="text-3xl font-black text-concrete-black">{quote.price}</p>
                <p className="mt-2 text-sm text-slate-600">Estimated delivery: {quote.delivery}</p>
              </div>
              <div className="mt-5 flex gap-3">
                <Button className="flex-1">Accept</Button>
                <Button className="flex-1" variant="outline">Reject</Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}
