import { createFileRoute } from "@tanstack/react-router";
import { Plus, Search } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { patients } from "@/lib/hospital-data";

export const Route = createFileRoute("/patients")({
  component: PatientsPage,
});

const statusTone: Record<string, string> = {
  Admitted: "bg-primary-soft text-primary border-primary/30",
  Outpatient: "bg-info/15 text-info-foreground border-info/30",
  Discharged: "bg-muted text-muted-foreground border-border",
};

function initials(name: string) {
  return name.split(" ").map((p) => p[0]).slice(0, 2).join("");
}

function PatientsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Patients"
        description="Search and manage patient records."
        actions={
          <Button>
            <Plus className="h-4 w-4" /> New Patient
          </Button>
        }
      />

      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-4">
          <div className="relative max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input placeholder="Search by name or ID…" className="pl-9" />
          </div>
        </CardContent>
      </Card>

      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3">Patient</th>
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Age</th>
                  <th className="px-4 py-3">Gender</th>
                  <th className="px-4 py-3">Blood</th>
                  <th className="px-4 py-3">Doctor</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3">Last Visit</th>
                </tr>
              </thead>
              <tbody>
                {patients.map((p) => (
                  <tr key={p.id} className="border-b border-border/60 last:border-0 hover:bg-muted/40">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                          <AvatarFallback className="bg-primary-soft text-primary text-xs font-medium">
                            {initials(p.name)}
                          </AvatarFallback>
                        </Avatar>
                        <span className="font-medium text-foreground">{p.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.id}</td>
                    <td className="px-4 py-3">{p.age}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.gender}</td>
                    <td className="px-4 py-3">{p.bloodType}</td>
                    <td className="px-4 py-3 text-muted-foreground">{p.doctor}</td>
                    <td className="px-4 py-3">
                      <Badge variant="outline" className={statusTone[p.status]}>
                        {p.status}
                      </Badge>
                    </td>
                    <td className="px-4 py-3 text-muted-foreground">{p.lastVisit}</td>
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
