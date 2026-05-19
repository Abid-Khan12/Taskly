import { cn } from "@/lib/utils";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

type StatCardType = {
  title: string;
  status?: "completed" | "InProgress";
  percentage?: number;
  count?: number;
};

function StatCard({ percentage, status, title, count }: StatCardType) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-sm font-medium text-muted-foreground">
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {percentage != undefined ? (
          <>
            <div className="flex items-center justify-between text-sm font-medium">
              <span>{title}</span>
              <span>{percentage}%</span>
            </div>

            <Progress
              value={percentage}
              className={cn(
                "[&>div]:h-2.5",
                status === "completed" && "[&>div>div]:bg-emerald-500",
                status === "InProgress" && "[&>div>div]:bg-amber-500",
              )}
            />
          </>
        ) : (
          <h3 className="text-4xl font-bold font-heading">{count ?? 0}</h3>
        )}
      </CardContent>
    </Card>
  );
}

export default StatCard;
