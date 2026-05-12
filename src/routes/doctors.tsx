import { createFileRoute } from "@tanstack/react-router";
import { Plus, Star } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { doctors } from "@/lib/hospital-data";

export const Route = createFileRoute("/doctors")({
  component: DoctorsPage,
});

function initials(name: string) {
  return name.replace("Dr. ", "").split(" ").map((p) => p[0]).slice(0, 2).join("");
}

function DoctorsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Doctors"
        description="Medical staff directory and availability."
        actions={
          <Button>
            <Plus className="h-4 w-4" /> Add Doctor
          </Button>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {doctors.map((d) => (
          <Card key={d.id} className="border-border/70 shadow-sm">
            <CardContent className="p-5">
              <div className="flex items-start gap-4">
                <Avatar className="h-12 w-12">
                  <AvatarFallback className="bg-primary-soft text-primary font-semibold">
                    {initials(d.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="truncate font-semibold text-foreground">{d.name}</h3>
                    <Badge
                      variant="outline"
                      className={
                        d.available
                          ? "bg-success/15 text-success-foreground border-success/30"
                          : "bg-muted text-muted-foreground border-border"
                      }
                    >
                      {d.available ? "Available" : "Off-duty"}
                    </Badge>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">{d.specialty}</p>
                  <p className="text-xs text-muted-foreground">{d.department}</p>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3 border-t border-border/70 pt-4 text-sm">
                <div>
                  <p className="text-xs text-muted-foreground">Patients</p>
                  <p className="font-semibold">{d.patients}</p>
                </div>
                <div>
                  <p className="text-xs text-muted-foreground">Rating</p>
                  <p className="flex items-center gap-1 font-semibold">
                    <Star className="h-3.5 w-3.5 fill-warning text-warning" />
                    {d.rating}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
