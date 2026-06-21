import Link from "next/link";
import { Building2, HardHat, RadioTower } from "lucide-react";
import { signUp } from "@/lib/auth/actions";
import { AuthMessage } from "@/components/auth/auth-message";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type SignupPageProps = {
  searchParams?: Promise<{
    error?: string;
    success?: string;
  }>;
};

const roles = [
  {
    value: "contractor",
    title: "Contractor",
    description: "Create pour requests and compare supplier offers.",
    icon: HardHat,
  },
  {
    value: "supplier",
    title: "Supplier",
    description: "Publish availability and quote matched jobs.",
    icon: Building2,
  },
  {
    value: "dispatcher",
    title: "Dispatcher",
    description: "Assign trucks and update delivery status.",
    icon: RadioTower,
  },
];

export default async function SignupPage({ searchParams }: SignupPageProps) {
  const params = await searchParams;

  return (
    <Card className="shadow-premium">
      <CardHeader>
        <CardTitle className="text-2xl">Create your BatchBoss account</CardTitle>
        <p className="text-sm text-slate-500">Choose your role and start coordinating concrete deliveries.</p>
      </CardHeader>
      <CardContent>
        <form action={signUp} className="space-y-5">
          <AuthMessage error={params?.error} success={params?.success} />
          <div className="space-y-2">
            <Label htmlFor="fullName">Full name</Label>
            <Input id="fullName" name="fullName" autoComplete="name" required placeholder="Alex Morgan" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="email">Work email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input id="password" name="password" type="password" autoComplete="new-password" required minLength={8} />
          </div>
          <fieldset className="space-y-3">
            <legend className="text-sm font-medium">Select your role</legend>
            <div className="grid gap-3">
              {roles.map((role, index) => {
                const Icon = role.icon;
                return (
                  <label key={role.value} className="flex cursor-pointer items-start gap-3 rounded-2xl border bg-white p-4 transition hover:border-primary">
                    <input
                      type="radio"
                      name="role"
                      value={role.value}
                      defaultChecked={index === 0}
                      className="mt-1 accent-orange-500"
                    />
                    <Icon className="mt-0.5 h-5 w-5 text-primary" />
                    <span>
                      <span className="block font-bold text-concrete-black">{role.title}</span>
                      <span className="block text-sm text-slate-500">{role.description}</span>
                    </span>
                  </label>
                );
              })}
            </div>
          </fieldset>
          <Button className="w-full" size="lg">Create account</Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Already have an account?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Log in
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
