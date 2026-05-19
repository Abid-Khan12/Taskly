import { Link } from "react-router";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

import { cn } from "@/lib/utils";

import { CalendarIcon, EyeIcon, PencilIcon, Trash2Icon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Task } from "@/store/task-store";

type TaskCardProps = {
  task: Task;
  onDelete: (id: string) => void;
  onView: (task: Task) => void;
};

const priorityConfig = {
  low: {
    label: "Low",
    class: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20",
  },
  medium: {
    label: "Medium",
    class: "bg-amber-500/10 text-amber-600 border-amber-500/20",
  },
  high: {
    label: "High",
    class: "bg-orange-500/10 text-orange-600 border-orange-500/20",
  },
  urgent: {
    label: "Urgent",
    class: "bg-red-500/10 text-red-600 border-red-500/20",
  },
};

function TaskCard({ task, onDelete, onView }: TaskCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: task.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  const priority = priorityConfig[task.priority];

  return (
    <div ref={setNodeRef} style={style} {...attributes}>
      <Card
        className={cn(
          "cursor-grab active:cursor-grabbing select-none transition-shadow",
          isDragging && "opacity-50 shadow-2xl ring-2 ring-primary",
        )}
        {...listeners}
      >
        <CardHeader className="pb-2 px-2">
          <div className="flex items-start justify-between gap-2 ">
            <CardTitle className="text-sm font-medium leading-snug line-clamp-1">
              {task.title}
            </CardTitle>
            <Badge className={cn("shrink-0 text-xs border", priority.class)}>
              {priority.label}
            </Badge>
          </div>
        </CardHeader>

        <CardContent className="flex flex-col gap-3 px-2">
          {task.description && (
            <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
              {task.description}
            </p>
          )}

          {task.dueDate && (
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <CalendarIcon className="size-3" />
              <span>{task.dueDate}</span>
            </div>
          )}

          {/* Actions — stop propagation so clicks don't trigger drag */}
          <div
            className="flex items-center gap-1 pt-1 border-t"
            onPointerDown={(e) => e.stopPropagation()}
          >
            <Button
              variant="ghost"
              size="sm"
              className="size-8 p-0 text-muted-foreground hover:text-foreground"
              onClick={() => onView(task)}
            >
              <EyeIcon className="size-3.5" />
            </Button>
            <Button
              nativeButton={false}
              variant="ghost"
              size="sm"
              className="size-8 p-0 text-muted-foreground hover:text-blue-500"
              render={<Link to={`/task/${task.id}`} />}
            >
              <PencilIcon className="size-3.5" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="size-8 p-0 text-muted-foreground hover:text-destructive"
              onClick={() => onDelete(task.id)}
            >
              <Trash2Icon className="size-3.5" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default TaskCard;
export type { Task };
