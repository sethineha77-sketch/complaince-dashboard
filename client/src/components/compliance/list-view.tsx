import { Edit2, MoreHorizontal } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ComplianceObligationWithOwner } from "@shared/schema";

interface ListViewProps {
  obligations: ComplianceObligationWithOwner[];
}

export function ListView({ obligations }: ListViewProps) {
  const getStatusBadgeVariant = (status: string) => {
    switch (status) {
      case "pending":
        return "default";
      case "submitted":
        return "secondary";
      case "overdue":
        return "destructive";
      case "approved":
        return "outline";
      default:
        return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-100 text-amber-800";
      case "submitted":
        return "bg-blue-100 text-blue-800";
      case "overdue":
        return "bg-red-100 text-red-800";
      case "approved":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getActColor = (act: string) => {
    switch (act) {
      case "EPF Act":
        return "bg-blue-100 text-blue-800";
      case "ESIC Act":
        return "bg-green-100 text-green-800";
      case "Factories Act":
        return "bg-orange-100 text-orange-800";
      case "ESI Act":
        return "bg-green-100 text-green-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      "bg-gradient-to-br from-blue-400 to-blue-600",
      "bg-gradient-to-br from-pink-400 to-pink-600",
      "bg-gradient-to-br from-green-400 to-green-600",
      "bg-gradient-to-br from-purple-400 to-purple-600",
    ];
    const index = name.length % colors.length;
    return colors[index];
  };

  return (
    <Card className="overflow-hidden" data-testid="list-view">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-muted/50">
            <tr>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Task</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Act</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Entity</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Owner</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Due Date</th>
              <th className="text-left p-4 text-sm font-medium text-muted-foreground">Status</th>
              <th className="text-right p-4 text-sm font-medium text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {obligations.map((obligation) => (
              <tr key={obligation.id} className="hover:bg-muted/30 transition-colors" data-testid={`row-obligation-${obligation.id}`}>
                <td className="p-4">
                  <div className="font-medium text-foreground" data-testid={`text-task-${obligation.id}`}>
                    {obligation.task}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getActColor(obligation.act)}`}>
                    {obligation.act}
                  </span>
                </td>
                <td className="p-4">
                  <div className="text-sm text-foreground">{obligation.entity}</div>
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-2">
                    <div className={`w-8 h-8 ${getAvatarColor(obligation.owner.name)} rounded-full flex items-center justify-center text-white text-xs font-medium`}>
                      {getInitials(obligation.owner.name)}
                    </div>
                    <span className="text-sm text-foreground">{obligation.owner.name}</span>
                  </div>
                </td>
                <td className="p-4">
                  <div className="text-sm text-foreground">
                    {new Date(obligation.dueDate).toLocaleDateString('en-US', { 
                      month: 'short', 
                      day: 'numeric', 
                      year: 'numeric' 
                    })}
                  </div>
                </td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(obligation.status)}`}>
                    {obligation.status.charAt(0).toUpperCase() + obligation.status.slice(1)}
                  </span>
                </td>
                <td className="p-4">
                  <div className="flex justify-end space-x-2">
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-muted-foreground hover:text-foreground"
                      data-testid={`button-edit-${obligation.id}`}
                    >
                      <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="text-muted-foreground hover:text-foreground"
                      data-testid={`button-more-${obligation.id}`}
                    >
                      <MoreHorizontal className="h-4 w-4" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
}
