import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  CalendarClock,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const features = [
  {
    icon: MapPin,
    title: "Smart supplier matching",
    description: "Rank nearby suppliers by service area, availability, capacity, and requested pour window.",
  },
  {
    icon: CalendarClock,
    title: "Live capacity planning",
    description: "Suppliers publish open truck slots and dispatch teams keep schedules aligned.",
  },
  {
    icon: Truck,
    title: "Truck-first dispatch",
    description: "Assign concrete trucks, update delivery statuses, and keep contractors informed.",
  },
  {
    icon: BarChart3,
    title: "Operational dashboards",
    description: "Track active pours, quotes, bookings, utilization, notifications, and revenue-ready metrics.",
  },
];

const pricing = [
  {
    name: "Contractor Starter",
    price: "$49",
    description: "For contractors booking upcoming pours.",
    features: ["Pour requests", "Supplier matches", "Quote review", "Booking history"],
  },
  {
    name: "Supplier Growth",
    price: "$149",
    description: "For suppliers filling open delivery capacity.",
    features: ["Availability calendar", "Truck listings", "Quote submissions", "Active job dashboard"],
    highlighted: true,
  },
  {
    name: "Dispatch Pro",
    price: "$299",
    description: "For teams managing trucks and delivery schedules.",
    features: ["Dispatch board", "Delivery statuses", "Team workflows", "Priority analytics"],
  },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-white">
      <SiteHeader />

      <section className="relative overflow-hidden bg-concrete-black text-white">
        <div className="absolute inset-0 construction-grid opacity-50" />
        <div className="container relative grid gap-12 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:py-28">
          <div className="flex flex-col justify-center">
            <Badge variant="dark" className="mb-6 w-fit border-white/10 bg-white/10 text-orange-100">
              Concrete marketplace software
            </Badge>
            <h1 className="max-w-3xl text-5xl font-black leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Book concrete trucks faster.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
              BatchBoss connects contractors with available suppliers and dispatch teams, helping fill open truck slots and keep pours moving.
            </p>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Button asChild size="lg">
                <Link href="/signup">
                  Start free trial <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 bg-white/5 text-white hover:bg-white/10">
                <Link href="/login">Log in</Link>
              </Button>
            </div>
            <div className="mt-10 grid gap-4 text-sm text-slate-300 sm:grid-cols-3">
              {["Contractors", "Suppliers", "Dispatchers"].map((label) => (
                <div key={label} className="flex items-center gap-2">
                  <CheckCircle2 className="h-5 w-5 text-primary" />
                  {label}
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-[2rem] border border-white/10 bg-white p-4 text-concrete-black shadow-premium">
            <div className="rounded-[1.5rem] bg-slate-50 p-5">
              <div className="mb-5 flex items-center justify-between">
                <div>
                  <p className="text-sm font-semibold text-slate-500">Today&apos;s dispatch</p>
                  <h2 className="text-2xl font-black">8 open matches</h2>
                </div>
                <Badge variant="warning">Live</Badge>
              </div>
              <div className="space-y-3">
                {[
                  ["Downtown slab pour", "42 yd - 4000 PSI", "3 supplier offers"],
                  ["Warehouse footings", "76 yd - fiber mix", "Truck assigned"],
                  ["Residential driveway", "12 yd - 3000 PSI", "Awaiting quotes"],
                ].map(([title, detail, status]) => (
                  <div key={title} className="rounded-2xl border bg-white p-4 shadow-sm">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-bold">{title}</p>
                        <p className="text-sm text-slate-500">{detail}</p>
                      </div>
                      <Badge variant="secondary">{status}</Badge>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="features" className="container py-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="warning" className="mb-4">Platform features</Badge>
          <h2 className="text-4xl font-black tracking-tight text-concrete-black">A real operating system for concrete delivery coordination.</h2>
          <p className="mt-4 text-lg text-slate-600">
            BatchBoss gives each role the workflow they need while keeping the marketplace organized around bookings and delivery execution.
          </p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card key={feature.title} className="border-slate-200">
                <CardHeader>
                  <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-primary">
                    <Icon className="h-6 w-6" />
                  </div>
                  <CardTitle>{feature.title}</CardTitle>
                </CardHeader>
                <CardContent className="text-sm leading-6 text-slate-600">{feature.description}</CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="workflow" className="bg-slate-50 py-20">
        <div className="container grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <Badge variant="warning" className="mb-4">How it works</Badge>
            <h2 className="text-4xl font-black tracking-tight text-concrete-black">From pour request to booked delivery in one workflow.</h2>
            <p className="mt-4 text-lg text-slate-600">
              Contractors submit the job, suppliers quote available capacity, and dispatchers assign trucks after booking confirmation.
            </p>
          </div>
          <div className="grid gap-4">
            {["Create a pour request", "Match with qualified suppliers", "Compare and accept quotes", "Assign trucks and track delivery"].map((step, index) => (
              <div key={step} className="flex items-center gap-4 rounded-2xl border bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-black text-white">{index + 1}</span>
                <p className="font-bold text-concrete-black">{step}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="container py-20">
        <div className="mx-auto max-w-2xl text-center">
          <Badge variant="warning" className="mb-4">Pricing</Badge>
          <h2 className="text-4xl font-black tracking-tight text-concrete-black">Plans for every side of the marketplace.</h2>
          <p className="mt-4 text-slate-600">Start with the role you need today and expand as your team grows.</p>
        </div>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {pricing.map((plan) => (
            <Card key={plan.name} className={plan.highlighted ? "border-primary shadow-premium" : ""}>
              <CardHeader>
                <CardTitle>{plan.name}</CardTitle>
                <p className="text-sm text-slate-500">{plan.description}</p>
                <div className="pt-4">
                  <span className="text-4xl font-black">{plan.price}</span>
                  <span className="text-slate-500">/mo</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm text-slate-600">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex gap-2">
                      <ShieldCheck className="h-5 w-5 text-primary" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <Button asChild className="mt-6 w-full" variant={plan.highlighted ? "default" : "outline"}>
                  <Link href="/signup">Start trial</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section className="bg-concrete-black py-20 text-white">
        <div className="container text-center">
          <h2 className="text-4xl font-black tracking-tight">Ready to turn open capacity into booked pours?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-slate-300">
            Launch BatchBoss with your contractor, supplier, or dispatch team and start building a more reliable concrete delivery network.
          </p>
          <Button asChild size="lg" className="mt-8">
            <Link href="/signup">Create your account</Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
