import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Plus, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { StatusSummary } from "@/components/compliance/status-summary";
import { Filters } from "@/components/compliance/filters";
import { ListView } from "@/components/compliance/list-view";
import { CalendarView } from "@/components/compliance/calendar-view";
import { CardView } from "@/components/compliance/card-view";
import { ComplianceObligationWithOwner } from "@shared/schema";

type ViewType = "list" | "calendar" | "card";

export default function Dashboard() {
  const [activeView, setActiveView] = useState<ViewType>("list");
  
  const { data: obligations = [], isLoading } = useQuery<ComplianceObligationWithOwner[]>({
    queryKey: ["/api/compliance-obligations"],
  });

  const statusCounts = {
    pending: obligations.filter(o => o.status === "pending").length,
    overdue: obligations.filter(o => o.status === "overdue").length,
    completed: obligations.filter(o => o.status === "approved").length,
    upcoming: obligations.filter(o => {
      const dueDate = new Date(o.dueDate);
      const today = new Date();
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      return dueDate > today && dueDate <= nextWeek && o.status === "pending";
    }).length,
  };

  const renderView = () => {
    if (isLoading) {
      return <div className="flex justify-center p-8">Loading...</div>;
    }

    switch (activeView) {
      case "list":
        return <ListView obligations={obligations} />;
      case "calendar":
        return <CalendarView obligations={obligations} />;
      case "card":
        return <CardView obligations={obligations} />;
      default:
        return <ListView obligations={obligations} />;
    }
  };

  return (
    <div className="min-h-screen p-4 md:p-6 lg:p-8 bg-background">
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <h1 className="text-2xl md:text-3xl font-bold text-foreground">Compliance Master</h1>
        <div className="flex flex-col sm:flex-row gap-3">
          <Button className="inline-flex items-center" data-testid="button-add-obligation">
            <Plus className="mr-2 h-4 w-4" />
            Add Obligation
          </Button>
          <Button variant="secondary" className="inline-flex items-center" data-testid="button-export-report">
            <Download className="mr-2 h-4 w-4" />
            Export Report
          </Button>
        </div>
      </div>

      {/* Status Summary Cards */}
      <StatusSummary counts={statusCounts} />

      {/* Navigation Tabs */}
      <div className="mb-6">
        <div className="flex space-x-1 bg-muted rounded-lg p-1 w-fit">
          <Button
            variant={activeView === "list" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveView("list")}
            className="tab-transition"
            data-testid="tab-list-view"
          >
            List View
          </Button>
          <Button
            variant={activeView === "calendar" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveView("calendar")}
            className="tab-transition"
            data-testid="tab-calendar-view"
          >
            Calendar View
          </Button>
          <Button
            variant={activeView === "card" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveView("card")}
            className="tab-transition"
            data-testid="tab-card-view"
          >
            Card View
          </Button>
        </div>
      </div>

      {/* Filters Section */}
      <Filters />

      {/* Content Views */}
      {renderView()}
    </div>
  );
}
