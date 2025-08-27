import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ProgressCircle } from "./progress-circle";
import { ComplianceObligationWithOwner } from "@shared/schema";

interface CardViewProps {
  obligations: ComplianceObligationWithOwner[];
}

export function CardView({ obligations }: CardViewProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-50 border-amber-200";
      case "submitted":
        return "bg-blue-50 border-blue-200";
      case "overdue":
        return "bg-red-50 border-red-200";
      case "approved":
        return "bg-green-50 border-green-200";
      default:
        return "bg-gray-50 border-gray-200";
    }
  };

  const getStatusBadgeColor = (status: string) => {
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

  const getButtonColor = (status: string) => {
    switch (status) {
      case "pending":
        return "bg-amber-500 hover:bg-amber-600";
      case "submitted":
        return "bg-blue-500 hover:bg-blue-600";
      case "overdue":
        return "bg-red-500 hover:bg-red-600";
      case "approved":
        return "bg-green-500 hover:bg-green-600";
      default:
        return "bg-gray-500 hover:bg-gray-600";
    }
  };

  const getButtonText = (status: string) => {
    switch (status) {
      case "pending":
        return "Upload";
      case "submitted":
        return "View Evidence";
      case "overdue":
        return "Edit";
      case "approved":
        return "Edit";
      default:
        return "Action";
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
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6" data-testid="card-view">
      {obligations.map((obligation) => (
        <Card 
          key={obligation.id} 
          className={`p-6 card-hover transition-all ${getStatusColor(obligation.status)}`}
          data-testid={`card-obligation-${obligation.id}`}
        >
          <div className="flex justify-between items-start mb-4">
            <span className={`px-3 py-1 text-xs font-medium rounded-full ${getStatusBadgeColor(obligation.status)}`}>
              {obligation.status.charAt(0).toUpperCase() + obligation.status.slice(1)}
            </span>
            <ProgressCircle progress={obligation.progress} />
          </div>
          
          <h3 className="font-semibold text-lg text-gray-900 mb-2" data-testid={`text-task-${obligation.id}`}>
            {obligation.task}
          </h3>
          <p className="text-sm text-gray-600 mb-4">{obligation.entity}</p>
          
          <div className="flex items-center gap-2 mb-4">
            <div className={`w-8 h-8 ${getAvatarColor(obligation.owner.name)} rounded-full flex items-center justify-center text-white text-xs font-medium`}>
              {getInitials(obligation.owner.name)}
            </div>
            <span className="text-sm text-gray-700">{obligation.owner.name}</span>
          </div>
          
          <Button 
            className={`w-full text-white py-2 px-4 rounded-lg transition-colors text-sm font-medium ${getButtonColor(obligation.status)}`}
            data-testid={`button-action-${obligation.id}`}
          >
            {getButtonText(obligation.status)}
          </Button>
        </Card>
      ))}
    </div>
  );
}
