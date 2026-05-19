import { useDroppable } from "@dnd-kit/core";
import {
  SortableContext,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import TaskCard, { type Task } from "./task-card";

type KanbanColumnProps = {
  id: string;
  title: string;
  tasks: Task[];
  accentClass: string;
  onDelete: (id: string) => void;
  onView: (task: Task) => void;
};

function KanbanColumn({
  id,
  title,
  tasks,
  accentClass,
  onDelete,
  onView,
}: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div className="flex flex-col gap-3 min-w-0">
      {/* Column header */}
      <div className="flex items-center gap-2 px-1">
        <span className={cn("size-2.5 rounded-full shrink-0", accentClass)} />
        <h2 className="text-sm font-semibold">{title}</h2>
        <Badge variant="secondary" className="ml-auto text-xs">
          {tasks.length}
        </Badge>
      </div>

      {/* Drop zone */}
      <div
        ref={setNodeRef}
        className={cn(
          "flex flex-col gap-3 rounded-xl p-2 min-h-48 transition-colors",
          "bg-muted/40 border border-dashed border-transparent",
          isOver && "border-primary bg-primary/5",
        )}
      >
        <SortableContext
          items={tasks.map((t) => t.id) || []}
          strategy={verticalListSortingStrategy}
          disabled={tasks.length === 0}
        >
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              onDelete={onDelete}
              onView={onView}
            />
          ))}
        </SortableContext>

        {tasks.length === 0 && (
          <div className="flex flex-1 items-center justify-center">
            <p className="text-xs text-muted-foreground">Drop tasks here</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default KanbanColumn;
