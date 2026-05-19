import { useTaskStore } from "@/store/task-store";
import { RadialBar, RadialBarChart, PolarAngleAxis } from "recharts";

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
  score: {
    label: "Productivity",
  },
} satisfies ChartConfig;

function getScoreColor(score: number): string {
  if (score >= 80) return "hsl(152, 76%, 45%)"; // green
  if (score >= 50) return "hsl(43, 96%, 50%)"; // amber
  return "hsl(0, 84%, 60%)"; // red
}

function getScoreLabel(score: number): string {
  if (score >= 80) return "Excellent";
  if (score >= 60) return "Good";
  if (score >= 40) return "Fair";
  return "Need Work";
}

function ProductivityScoreChart() {
  const tasks = useTaskStore((s) => s.tasks);

  const completedCount = tasks.filter((t) => t.status === "completed").length;
  const totalCount = tasks.length;

  const productivityScore =
    totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  const scoreColor = getScoreColor(productivityScore);
  const scoreLabel = getScoreLabel(productivityScore);

  const chartData = [{ score: productivityScore }];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Productivity Score</CardTitle>
        <CardDescription>Based on your task activity weekly</CardDescription>
      </CardHeader>
      <CardContent className="flex flex-col items-center gap-2">
        <div className="relative">
          <ChartContainer config={chartConfig} className="size-50 ">
            <RadialBarChart
              data={chartData}
              startAngle={90}
              endAngle={-270}
              innerRadius={72}
              outerRadius={100}
            >
              {/* Track (background ring) */}
              <PolarAngleAxis
                type="number"
                domain={[0, 100]}
                tick={false}
                axisLine={false}
              />

              {/* Background ring */}
              <RadialBar
                dataKey="score"
                background={{ fill: "hsl(258, 30%, 90%)" }}
                cornerRadius={8}
                fill={scoreColor}
              />

              <ChartTooltip
                content={<ChartTooltipContent hideLabel nameKey="score" />}
                cursor={false}
              />
            </RadialBarChart>
          </ChartContainer>

          {/* Center text overlay */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1">
            <span className="text-4xl font-bold">{productivityScore}</span>
            <span className="text-xs text-muted-foreground">out of 100</span>
          </div>
        </div>

        {/* Score badge */}
        <div
          className="flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium"
          style={{
            backgroundColor: `${scoreColor}20`,
            color: scoreColor,
          }}
        >
          <span
            className="size-2 rounded-full"
            style={{ backgroundColor: scoreColor }}
          />
          {scoreLabel}
        </div>

        {/* Breakdown */}
        <div className="grid w-full grid-cols-3 divide-x text-center">
          <div className="flex flex-col gap-0.5 px-2">
            <span className="text-lg font-semibold">{completedCount}</span>
            <span className="text-xs text-muted-foreground">Done</span>
          </div>
          <div className="flex flex-col gap-0.5 px-2">
            <span className="text-lg font-semibold">
              {tasks.filter((t) => t.status === "inProgress").length}
            </span>
            <span className="text-xs text-muted-foreground">Pending</span>
          </div>
          <div className="flex flex-col gap-0.5 px-2">
            <span className="text-lg font-semibold">{totalCount}</span>
            <span className="text-xs text-muted-foreground">Total</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export default ProductivityScoreChart;
