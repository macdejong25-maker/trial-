import Link from "next/link";
import { resetPassword } from "@/lib/auth/actions";
import { AuthMessage } from "@/components/auth/auth-message";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

type ResetPasswordPageProps = {
  searchParams?: Promise<{
    error?: string;
    success?: string;
  }>;
};

export default async function ResetPasswordPage({ searchParams }: ResetPasswordPageProps) {
  const params = await searchParams;

  return (
    <Card className="shadow-premium">
      <CardHeader>
        <CardTitle className="text-2xl">Reset your password</CardTitle>
        <p className="text-sm text-slate-500">Enter your account email and we&apos;ll send reset instructions.</p>
      </CardHeader>
      <CardContent>
        <form action={resetPassword} className="space-y-5">
          <AuthMessage error={params?.error} success={params?.success} />
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input id="email" name="email" type="email" autoComplete="email" required placeholder="you@company.com" />
          </div>
          <Button className="w-full" size="lg">Send reset link</Button>
        </form>
        <p className="mt-6 text-center text-sm text-slate-500">
          Remembered your password?{" "}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            Back to login
          </Link>
        </p>
      </CardContent>
    </Card>
  );
}
