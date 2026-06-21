import { PageHeader } from "@/components/dashboard/page-header";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { createClient } from "@/lib/supabase/server";

export default async function SettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  const role = typeof user?.user_metadata?.role === "string" ? user.user_metadata.role : "contractor";
  const fullName = typeof user?.user_metadata?.full_name === "string" ? user.user_metadata.full_name : "";

  return (
    <>
      <PageHeader
        eyebrow="Account"
        title="Settings"
        description="Manage your BatchBoss profile, company information, role, notifications, and future subscription settings."
      />

      <div className="grid gap-6 xl:grid-cols-[1fr_0.8fr]">
        <Card>
          <CardHeader>
            <CardTitle>Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full name</Label>
                <Input id="fullName" defaultValue={fullName} placeholder="Your name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" defaultValue={user?.email ?? ""} disabled />
              </div>
            </div>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="role">Role</Label>
                <Input id="role" value={role} readOnly className="capitalize" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="phone">Phone</Label>
                <Input id="phone" placeholder="(555) 123-4567" />
              </div>
            </div>
            <Button>Save profile</Button>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Organization setup</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="company">Company name</Label>
              <Input id="company" placeholder="Acme Concrete Co." />
            </div>
            <div className="space-y-2">
              <Label htmlFor="serviceArea">Primary service area</Label>
              <Input id="serviceArea" placeholder="Austin, TX" />
            </div>
            <div className="rounded-2xl border bg-orange-50 p-4 text-sm text-orange-800">
              Phase 1 stores auth metadata. The Supabase organization/profile tables are ready for the next onboarding workflow.
            </div>
            <Button variant="outline">Complete onboarding</Button>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
