import AddTaskButton from "@/components/add-task-button";
import KanbanBoard from "@/components/dashboard/kenban/kenban-board";

function TasksPage() {
  return (
    <section className="flex flex-col gap-6 w-full h-full">
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-semibold">Tasks</h1>
          <p className="text-sm text-muted-foreground">
            Drag and drop tasks to update their status.
          </p>
        </div>
        <AddTaskButton />
      </div>

      <KanbanBoard />
    </section>
  );
}

export default TasksPage;
