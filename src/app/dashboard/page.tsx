import { Button } from "@/components/ui/button";
import ClientProgress from "@/components/dashboard/client-progress";
import { clients } from "@/lib/data";
import { PlusCircle } from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight font-headline">Client Progress</h1>
          <p className="text-muted-foreground">
            Monitor your clients' journey through the onboarding process.
          </p>
        </div>
        <Button>
            <PlusCircle className="mr-2 h-4 w-4" />
            Add New Client
        </Button>
      </div>
      
      <ClientProgress clients={clients} />
    </div>
  );
}
