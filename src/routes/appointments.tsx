import { createFileRoute } from "@tanstack/react-router";
import { Plus, Calendar } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { appointments } from "@/lib/hospital-data";

export const Route = createFileRoute("/appointments")({
  component: AppointmentsPage,
});

const statusTone: Record<string, string> = {
  Scheduled: "bg-info/15 text-info-foreground border-info/30",
  "Checked In": "bg-primary-soft text-primary border-primary/30",
  Completed: "bg-success/15 text-success-foreground border-success/30",
  Cancelled: "bg-destructive/10 text-destructive border-destructive/30",
};

const slots = ["08:00", "09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00"];

function AppointmentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Appointments"
        description="Today's schedule across all departments."
        actions={
          <Button>
            <Plus className="h-4 w-4" /> Book Appointment
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Schedule</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    <th className="px-4 py-3">ID</th>
                    <th className="px-4 py-3">Time</th>
                    <th className="px-4 py-3">Patient</th>
                    <th className="px-4 py-3">Doctor</th>
                    <th className="px-4 py-3">Department</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((a) => (
                    <tr key={a.id} className="border-b border-border/60 last:border-0 hover:bg-muted/40">
                      <td className="px-4 py-3 text-muted-foreground">{a.id}</td>
                      <td className="px-4 py-3 font-medium">{a.time}</td>
                      <td className="px-4 py-3">{a.patient}</td>
                      <td className="px-4 py-3 text-muted-foreground">{a.doctor}</td>
                      <td className="px-4 py-3 text-muted-foreground">{a.department}</td>
                      <td className="px-4 py-3">
                        <Badge variant="outline" className={statusTone[a.status]}>
                          {a.status}
                        </Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Calendar className="h-4 w-4 text-primary" /> Time Slots
            </CardTitle>
          </CardHeader>
          <CardContent className="grid grid-cols-3 gap-2">
            {slots.map((s, i) => {
              const taken = i % 3 === 0;
              return (
                <button
                  key={s}
                  disabled={taken}
                  className="rounded-md border border-border bg-card px-2 py-2 text-sm font-medium transition-colors hover:bg-primary-soft hover:text-primary disabled:cursor-not-allowed disabled:bg-muted disabled:text-muted-foreground"
                >
                  {s}
                </button>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
