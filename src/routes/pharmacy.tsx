import { createFileRoute } from "@tanstack/react-router";
import { Plus, AlertTriangle } from "lucide-react";
import { PageHeader } from "@/components/page-header";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { medicines } from "@/lib/hospital-data";

export const Route = createFileRoute("/pharmacy")({
  component: PharmacyPage,
});

function PharmacyPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Pharmacy"
        description="Inventory and stock levels."
        actions={
          <Button>
            <Plus className="h-4 w-4" /> Add Item
          </Button>
        }
      />

      <Card className="border-border/70 shadow-sm">
        <CardContent className="p-0">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border text-left text-xs font-medium uppercase tracking-wide text-muted-foreground">
                  <th className="px-4 py-3">ID</th>
                  <th className="px-4 py-3">Medicine</th>
                  <th className="px-4 py-3">Category</th>
                  <th className="px-4 py-3">Stock</th>
                  <th className="px-4 py-3">Unit Price</th>
                  <th className="px-4 py-3">Status</th>
                </tr>
              </thead>
              <tbody>
                {medicines.map((m) => {
                  const low = m.stock < 50;
                  return (
                    <tr key={m.id} className="border-b border-border/60 last:border-0 hover:bg-muted/40">
                      <td className="px-4 py-3 text-muted-foreground">{m.id}</td>
                      <td className="px-4 py-3 font-medium">{m.name}</td>
                      <td className="px-4 py-3 text-muted-foreground">{m.category}</td>
                      <td className="px-4 py-3">{m.stock}</td>
                      <td className="px-4 py-3">${m.price.toFixed(2)}</td>
                      <td className="px-4 py-3">
                        {low ? (
                          <Badge variant="outline" className="bg-warning/15 text-warning-foreground border-warning/40">
                            <AlertTriangle className="h-3 w-3" /> Low stock
                          </Badge>
                        ) : (
                          <Badge variant="outline" className="bg-success/15 text-success-foreground border-success/30">
                            In stock
                          </Badge>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
