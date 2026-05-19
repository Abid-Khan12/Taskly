import { ClockIcon } from "lucide-react";

import getRandomQuote from "@/utils/get-random-qoute";
import useGreeting from "@/hooks/use-greeting";

import AddTaskButton from "@/components/add-task-button";
import WeeklyProgressChart from "@/components/dashboard/charts/weekly-chart";
import ProductivityScoreChart from "@/components/dashboard/charts/productivity-score-char";
import StatCard from "@/components/dashboard/stats-card";
import { useTaskStore } from "@/store/task-store";

const quote = getRandomQuote();

function DashboardPage() {
  const tasks = useTaskStore((val) => val.tasks);

  const totalTasks = tasks.length;
  const completedCount = tasks.filter(
    (task) => task.status === "completed",
  ).length;
  const inProgressCount = tasks.filter(
    (task) => task.status === "inProgress",
  ).length;

  const completedPercentage = totalTasks
    ? Math.round((completedCount / totalTasks) * 100)
    : 0;
  const inProgressPercentage = totalTasks
    ? Math.round((inProgressCount / totalTasks) * 100)
    : 0;

  const dueTodayCount = tasks.filter((task) => {
    if (!task.dueDate) return false;
    const [day, month, year] = task.dueDate.split("-");
    const taskDate = new Date(+`20${year}`, +month - 1, +day); // local timezone
    return taskDate.toDateString() === new Date().toDateString();
  }).length;

  return (
    <section className="flex flex-col gap-7 w-full h-full">
      <div className="flex max-md:flex-col justify-between gap-3">
        <div className="flex flex-col gap-y-2">
          <h1 className="text-3xl font-semibold">{useGreeting()}</h1>
          <p className="text-sm font-medium md:max-w-125  leading-5.5 text-muted-foreground">
            {quote}
          </p>
        </div>
        <div className="flex md:flex-col md:items-end max-md:justify-between md:gap-y-3">
          <div className="text-sm font-medium flex items-center gap-2">
            <ClockIcon className="size-5 max-md:hidden" />
            {new Date().toLocaleTimeString("en-US", {
              hour: "2-digit",
              minute: "2-digit",
              hour12: true,
            })}
          </div>
          <AddTaskButton />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 gap-y-5">
        <StatCard
          title={"Completed"}
          percentage={completedPercentage}
          status={"completed"}
        />
        <StatCard
          title={"In Progress"}
          percentage={inProgressPercentage}
          status={"InProgress"}
        />
        <StatCard title={"Due Today"} count={dueTodayCount} />
        <StatCard title={"Total Tasks"} count={totalTasks} />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <WeeklyProgressChart />
        <ProductivityScoreChart />
      </div>
    </section>
  );
}

export default DashboardPage;
