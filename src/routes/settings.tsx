import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";

export const Route = createFileRoute("/settings")({
  component: SettingsPage,
});

function SettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader title="Settings" description="Manage hospital and account preferences." />

      <div className="grid gap-4 lg:grid-cols-2">
        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Hospital Profile</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="hname">Hospital name</Label>
              <Input id="hname" defaultValue="Medicare General Hospital" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="haddr">Address</Label>
              <Input id="haddr" defaultValue="221B Wellness Ave, Boston, MA" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="hphone">Contact</Label>
              <Input id="hphone" defaultValue="+1 555 100 9000" />
            </div>
            <Button>Save changes</Button>
          </CardContent>
        </Card>

        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Preferences</CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            {[
              { label: "Email notifications", desc: "Daily admissions summary" },
              { label: "SMS alerts", desc: "Critical patient updates" },
              { label: "Auto-billing reminders", desc: "Send overdue alerts" },
            ].map((p) => (
              <div key={p.label} className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">{p.label}</p>
                  <p className="text-xs text-muted-foreground">{p.desc}</p>
                </div>
                <Switch defaultChecked />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
