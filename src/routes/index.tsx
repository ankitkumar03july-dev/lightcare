import { createFileRoute } from "@tanstack/react-router";
import {
  Users,
  CalendarCheck,
  BedDouble,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { PageHeader } from "@/components/page-header";
import {
  appointments,
  departments,
  weeklyAdmissions,
} from "@/lib/hospital-data";

export const Route = createFileRoute("/")({
  component: Dashboard,
});

const stats = [
  { label: "Total Patients", value: "1,284", delta: "+4.2%", up: true, icon: Users },
  { label: "Appointments Today", value: "86", delta: "+12", up: true, icon: CalendarCheck },
  { label: "Bed Occupancy", value: "72%", delta: "-3%", up: false, icon: BedDouble },
  { label: "Revenue (MTD)", value: "$184,920", delta: "+8.1%", up: true, icon: DollarSign },
];

const statusTone: Record<string, string> = {
  Scheduled: "bg-info/15 text-info-foreground border-info/30",
  "Checked In": "bg-primary-soft text-primary border-primary/30",
  Completed: "bg-success/15 text-success-foreground border-success/30",
  Cancelled: "bg-destructive/10 text-destructive border-destructive/30",
};

function Dashboard() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Good morning, Dr. Reyes"
        description="Here's what's happening across the hospital today."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <Card key={s.label} className="border-border/70 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">
                    {s.label}
                  </p>
                  <p className="mt-2 text-2xl font-semibold text-foreground">
                    {s.value}
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary-soft text-primary">
                  <s.icon className="h-5 w-5" />
                </div>
              </div>
              <div className="mt-3 flex items-center gap-1 text-xs">
                {s.up ? (
                  <ArrowUpRight className="h-3.5 w-3.5 text-success" />
                ) : (
                  <ArrowDownRight className="h-3.5 w-3.5 text-destructive" />
                )}
                <span className={s.up ? "text-success" : "text-destructive"}>
                  {s.delta}
                </span>
                <span className="text-muted-foreground">vs last week</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2 border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Admissions & Discharges</CardTitle>
          </CardHeader>
          <CardContent className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={weeklyAdmissions}>
                <defs>
                  <linearGradient id="adm" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-primary)" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="var(--color-primary)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="dis" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--color-info)" stopOpacity={0.3} />
                    <stop offset="100%" stopColor="var(--color-info)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: 8,
                    fontSize: 12,
                  }}
                />
                <Area type="monotone" dataKey="admissions" stroke="var(--color-primary)" fill="url(#adm)" strokeWidth={2} />
                <Area type="monotone" dataKey="discharges" stroke="var(--color-info)" fill="url(#dis)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="border-border/70 shadow-sm">
          <CardHeader>
            <CardTitle className="text-base">Department Occupancy</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {departments.slice(0, 5).map((d) => (
              <div key={d.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-sm">
                  <span className="font-medium text-foreground">{d.name}</span>
                  <span className="text-muted-foreground">{d.occupancy}%</span>
                </div>
                <Progress value={d.occupancy} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      <Card className="border-border/70 shadow-sm">
        <CardHeader>
          <CardTitle className="text-base">Today's Appointments</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  <th className="px-3 py-2">Time</th>
                  <th className="px-3 py-2">Patient</th>
                  <th className="px-3 py-2">Doctor</th>
                  <th className="px-3 py-2">Department</th>
                  <th className="px-3 py-2">Status</th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((a) => (
                  <tr key={a.id} className="border-b border-border/60 last:border-0">
                    <td className="px-3 py-3 font-medium">{a.time}</td>
                    <td className="px-3 py-3">{a.patient}</td>
                    <td className="px-3 py-3 text-muted-foreground">{a.doctor}</td>
                    <td className="px-3 py-3 text-muted-foreground">{a.department}</td>
                    <td className="px-3 py-3">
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
    </div>
  );
}
