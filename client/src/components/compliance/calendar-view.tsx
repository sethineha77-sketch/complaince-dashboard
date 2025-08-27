import { ChevronLeft, ChevronRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ComplianceObligationWithOwner } from "@shared/schema";

interface CalendarViewProps {
  obligations: ComplianceObligationWithOwner[];
}

export function CalendarView({ obligations }: CalendarViewProps) {
  const currentMonth = 3; // April (0-indexed)
  const currentYear = 2024;
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentYear, currentMonth, 1).getDay();
  
  const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 
                     'July', 'August', 'September', 'October', 'November', 'December'];

  const getObligationsForDate = (date: number) => {
    return obligations.filter(obligation => {
      const obligationDate = new Date(obligation.dueDate);
      return obligationDate.getDate() === date && 
             obligationDate.getMonth() === currentMonth && 
             obligationDate.getFullYear() === currentYear;
    });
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

  const getTruncatedTitle = (title: string) => {
    return title.length > 12 ? title.substring(0, 12) + "..." : title;
  };

  const renderCalendarDays = () => {
    const days = [];
    
    // Previous month trailing days
    const prevMonth = currentMonth === 0 ? 11 : currentMonth - 1;
    const prevYear = currentMonth === 0 ? currentYear - 1 : currentYear;
    const daysInPrevMonth = new Date(prevYear, prevMonth + 1, 0).getDate();
    
    for (let i = firstDayOfMonth - 1; i >= 0; i--) {
      const date = daysInPrevMonth - i;
      days.push(
        <div key={`prev-${date}`} className="calendar-day bg-muted/30 p-2">
          <div className="text-sm text-muted-foreground mb-2">{date}</div>
        </div>
      );
    }

    // Current month days
    for (let date = 1; date <= daysInMonth; date++) {
      const dayObligations = getObligationsForDate(date);
      
      days.push(
        <div key={date} className="calendar-day bg-background p-2" data-testid={`calendar-day-${date}`}>
          <div className="text-sm font-medium text-foreground mb-2">{date}</div>
          <div className="space-y-1">
            {dayObligations.map((obligation, index) => (
              <div key={`${obligation.id}-${index}`} className="mb-1">
                <span className={`inline-block px-2 py-1 text-xs rounded ${getStatusColor(obligation.status)}`}>
                  {getTruncatedTitle(obligation.task)}
                </span>
              </div>
            ))}
          </div>
        </div>
      );
    }

    // Next month leading days to fill the grid
    const totalCells = Math.ceil((firstDayOfMonth + daysInMonth) / 7) * 7;
    const remainingCells = totalCells - (firstDayOfMonth + daysInMonth);
    
    for (let date = 1; date <= remainingCells; date++) {
      days.push(
        <div key={`next-${date}`} className="calendar-day bg-muted/30 p-2">
          <div className="text-sm text-muted-foreground mb-2">{date}</div>
        </div>
      );
    }

    return days;
  };

  return (
    <Card className="p-6" data-testid="calendar-view">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center gap-4">
          <h2 className="text-xl font-semibold text-foreground">
            {monthNames[currentMonth]} {currentYear}
          </h2>
          <div className="flex gap-2">
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-2"
              data-testid="button-prev-month"
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="sm" 
              className="p-2"
              data-testid="button-next-month"
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="default" size="sm" data-testid="button-month-view">
            Month
          </Button>
          <Button variant="ghost" size="sm" data-testid="button-week-view">
            Week
          </Button>
          <Button variant="ghost" size="sm" data-testid="button-day-view">
            Day
          </Button>
        </div>
      </div>
      
      <div className="calendar-grid">
        {/* Calendar Header */}
        {daysOfWeek.map(day => (
          <div key={day} className="p-3 bg-muted text-center text-sm font-medium text-muted-foreground">
            {day}
          </div>
        ))}
        
        {/* Calendar Days */}
        {renderCalendarDays()}
      </div>
    </Card>
  );
}
