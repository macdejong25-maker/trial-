import Link from "next/link";
import { signIn } from "@/lib/auth/actions";
import { AuthMessage } from "@/components/auth/auth-message";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type LoginPageProps = {
  searchParams?: Promise<{
    error?: string;
    success?: string;
    redirectedFrom?: string;
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const params = await searchParams;

  return (
    <Card className="shadow-premium">
      <CardHeader>
        <CardTitle className="text-2xl">Log in to BatchBoss</CardTitle>
        <p className="text-sm text-slate-500">Manage pours, quotes, bookings, and dispatch operations.</p>
      </CardHeader>
      <CardContent>
        <form action={signIn} className="space-y-5">
          <input type="hidden" name="redirectedFrom" value={params?.redirectedFrom ?? "/dashboard"} />
          <AuthMessage error={params?.error} success={params?.success} />
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label htmlFor="password">Password</Label>
              <Link href="/reset-password" className="text-sm font-semibold text-primary hover:underline">
                Forgot password?
              </Link>
            </div>
            <Input id="password" name="password" type="password" autoComplete="current-password" required />
          </div>
          <Button className="w-full" size="lg">Log in</Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          New to BatchBoss?{" "}
          <Link href="/signup" className="font-semibold text-primary hover:underline">
            Create an account
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
