import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export function Filters() {
  return (
    <Card className="p-4 mb-6">
      <div className="flex flex-wrap gap-4">
        <div className="flex-1 min-w-32">
          <Select>
            <SelectTrigger data-testid="select-entity">
              <SelectValue placeholder="Entity" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="plant1">Plant 1 - Pune</SelectItem>
              <SelectItem value="plant2">Plant 2 - Bangalore</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex-1 min-w-32">
          <Select>
            <SelectTrigger data-testid="select-act">
              <SelectValue placeholder="Act" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="epf">EPF Act</SelectItem>
              <SelectItem value="esic">ESIC Act</SelectItem>
              <SelectItem value="factories">Factories Act</SelectItem>
              <SelectItem value="esi">ESI Act</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex-1 min-w-32">
          <Select>
            <SelectTrigger data-testid="select-frequency">
              <SelectValue placeholder="Frequency" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="monthly">Monthly</SelectItem>
              <SelectItem value="quarterly">Quarterly</SelectItem>
              <SelectItem value="annual">Annual</SelectItem>
            </SelectContent>
          </Select>
        </div>
        
        <div className="flex-1 min-w-32">
          <Select>
            <SelectTrigger data-testid="select-status">
              <SelectValue placeholder="Status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="pending">Pending</SelectItem>
              <SelectItem value="submitted">Submitted</SelectItem>
              <SelectItem value="overdue">Overdue</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </Card>
  );
}
