import { Clock, AlertTriangle, CheckCircle, Calendar, ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";

interface StatusSummaryProps {
  counts: {
    pending: number;
    overdue: number;
    completed: number;
    upcoming: number;
  };
}

export function StatusSummary({ counts }: StatusSummaryProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {/* Pending Card */}
      <Card className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 group cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1 hover:border-amber-200 dark:hover:border-amber-800" data-testid="card-pending-summary">
        <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 px-4 py-2 rounded-t-lg">
          <p className="text-xs font-medium text-amber-700 dark:text-amber-300 text-center">⚡ Action Required - Stay on Track!</p>
        </div>
        <div className="p-6 group-hover:pt-10 transition-all duration-200">
          <div className="mb-6">
            <div className="w-12 h-12 bg-amber-50 dark:bg-amber-900/20 rounded-lg flex items-center justify-center mb-4">
              <Clock className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Pending</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Tasks requiring attention</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900 dark:text-white" data-testid="text-pending-count">{counts.pending}</div>
            <div className="flex items-center text-gray-400 dark:text-gray-500 group-hover:text-amber-600 dark:group-hover:text-amber-400 transition-colors duration-200">
              <span className="text-sm font-medium mr-1">View more</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Card>

      {/* Overdue Card */}
      <Card className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 group cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1 hover:border-red-200 dark:hover:border-red-800" data-testid="card-overdue-summary">
        <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/20 dark:to-rose-900/20 px-4 py-2 rounded-t-lg">
          <p className="text-xs font-medium text-red-700 dark:text-red-300 text-center">🚨 Urgent - Immediate Action Needed!</p>
        </div>
        <div className="p-6 group-hover:pt-10 transition-all duration-200">
          <div className="mb-6">
            <div className="w-12 h-12 bg-red-50 dark:bg-red-900/20 rounded-lg flex items-center justify-center mb-4">
              <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Overdue</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Past due date items</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900 dark:text-white" data-testid="text-overdue-count">{counts.overdue}</div>
            <div className="flex items-center text-gray-400 dark:text-gray-500 group-hover:text-red-600 dark:group-hover:text-red-400 transition-colors duration-200">
              <span className="text-sm font-medium mr-1">View more</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Card>

      {/* Completed Card */}
      <Card className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 group cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1 hover:border-green-200 dark:hover:border-green-800" data-testid="card-completed-summary">
        <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 px-4 py-2 rounded-t-lg">
          <p className="text-xs font-medium text-green-700 dark:text-green-300 text-center">🎉 Excellent Work - Keep It Up!</p>
        </div>
        <div className="p-6 group-hover:pt-10 transition-all duration-200">
          <div className="mb-6">
            <div className="w-12 h-12 bg-green-50 dark:bg-green-900/20 rounded-lg flex items-center justify-center mb-4">
              <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Completed</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Successfully finished tasks</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900 dark:text-white" data-testid="text-completed-count">{counts.completed}</div>
            <div className="flex items-center text-gray-400 dark:text-gray-500 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors duration-200">
              <span className="text-sm font-medium mr-1">View more</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Card>

      {/* Upcoming Card */}
      <Card className="relative bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 group cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-1 hover:border-blue-200 dark:hover:border-blue-800" data-testid="card-upcoming-summary">
        <div className="absolute top-0 left-0 right-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 px-4 py-2 rounded-t-lg">
          <p className="text-xs font-medium text-blue-700 dark:text-blue-300 text-center">📅 Plan Ahead - Stay Prepared!</p>
        </div>
        <div className="p-6 group-hover:pt-10 transition-all duration-200">
          <div className="mb-6">
            <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 rounded-lg flex items-center justify-center mb-4">
              <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">Upcoming</h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Due within next week</p>
          </div>
          <div className="flex items-center justify-between">
            <div className="text-2xl font-bold text-gray-900 dark:text-white" data-testid="text-upcoming-count">{counts.upcoming}</div>
            <div className="flex items-center text-gray-400 dark:text-gray-500 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors duration-200">
              <span className="text-sm font-medium mr-1">View more</span>
              <ArrowRight className="h-4 w-4" />
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
