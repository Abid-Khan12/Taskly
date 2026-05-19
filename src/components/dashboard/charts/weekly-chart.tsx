import { Bar, BarChart, CartesianGrid, Cell, XAxis, YAxis } from "recharts";
import { useTaskStore } from "@/store/task-store";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";

const chartConfig = {
  tasks: {
    label: "Tasks Completed",
  },
} satisfies ChartConfig;

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const currentDay = DAYS[new Date().getDay()];

// Violet palette — muted for regular days, vivid for today
const COLOR_DEFAULT = "hsl(258, 60%, 72%)";
const COLOR_TODAY = "hsl(258, 90%, 55%)";

function WeeklyProgressChart() {
  const tasks = useTaskStore((s) => s.tasks);

  const weeklyData = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map(
    (day, index) => {
      const dayIndex = index === 6 ? 0 : index + 1; // Sun=0 in JS, so Mon=1...Sun=0

      const count = tasks.filter((task) => {
        if (!task.dueDate || task.status !== "completed") return false;
        const [d, m, y] = task.dueDate.split("-");
        const taskDate = new Date(+`20${y}`, +m - 1, +d);
        return taskDate.getDay() === dayIndex;
      }).length;

      return { day, tasks: count };
    },
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Weekly Progress</CardTitle>
        <CardDescription>Tasks completed each day this week</CardDescription>
      </CardHeader>
      <CardContent className="h-full flex flex-col justify-between">
        <ChartContainer config={chartConfig} className="h-66 w-full">
          <BarChart data={weeklyData} barSize={36}>
            <CartesianGrid
              vertical={false}
              strokeDasharray="3 3"
              className="stroke-border"
            />
            <XAxis
              dataKey="day"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              className="text-xs text-muted-foreground"
            />
            <YAxis
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              width={24}
              className="text-xs text-muted-foreground"
            />
            <ChartTooltip
              cursor={{ fill: "hsl(258, 60%, 72%, 0.1)" }}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="tasks" radius={[6, 6, 0, 0]}>
              {weeklyData.map((entry) => (
                <Cell
                  key={entry.day}
                  fill={entry.day === currentDay ? COLOR_TODAY : COLOR_DEFAULT}
                />
              ))}
            </Bar>
          </BarChart>
        </ChartContainer>

        {/* Legend */}
        <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-sm"
              style={{ backgroundColor: COLOR_TODAY }}
            />
            Today
          </span>
          <span className="flex items-center gap-1.5">
            <span
              className="size-2.5 rounded-sm"
              style={{ backgroundColor: COLOR_DEFAULT }}
            />
            Other days
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

export default WeeklyProgressChart;
