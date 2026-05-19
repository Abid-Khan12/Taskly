"use client";

import { useState } from "react";
import {
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
  closestCenter,
} from "@dnd-kit/core";
import { CalendarIcon } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useTaskStore } from "@/store/task-store";
import KanbanColumn from "./kenban-column";
import TaskCard, { type Task } from "./task-card";

const COLUMNS = [
  { id: "new", title: "New", accentClass: "bg-blue-500" },
  { id: "inProgress", title: "In Progress", accentClass: "bg-amber-500" },
  { id: "completed", title: "Completed", accentClass: "bg-emerald-500" },
];

function KanbanBoard() {
  const { tasks, updateTask, deleteTask } = useTaskStore();
  const [activeTask, setActiveTask] = useState<Task | null>(null);
  const [viewTask, setViewTask] = useState<Task | null>(null);

  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  const getColumnTasks = (status: string) =>
    tasks.filter((t) => t.status === status) as Task[];

  const handleDragStart = ({ active }: DragStartEvent) => {
    const task = tasks.find((t) => t.id === active.id) as Task;
    setActiveTask(task ?? null);
  };

  // Only update status on drop — not during drag
  const handleDragEnd = ({ active, over }: DragEndEvent) => {
    setActiveTask(null);
    if (!over) return;

    const activeId = String(active.id);
    const overId = String(over.id);

    const draggedTask = tasks.find((t) => t.id === activeId);
    if (!draggedTask) return;

    // Dropped on a column directly
    const isColumn = COLUMNS.some((c) => c.id === overId);
    if (isColumn) {
      if (draggedTask.status !== overId) {
        updateTask(activeId, { status: overId as Task["status"] });
      }
      return;
    }

    // Dropped on another card — use that card's column
    const overTask = tasks.find((t) => t.id === overId);
    if (overTask && draggedTask.status !== overTask.status) {
      updateTask(activeId, { status: overTask.status as Task["status"] });
    }
  };

  return (
    <>
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
      >
        <div className="grid grid-cols-1 md:grid-cols-3 lg:gap-5 gap-3 items-start">
          {COLUMNS.map((col) => (
            <KanbanColumn
              key={col.id}
              id={col.id}
              title={col.title}
              accentClass={col.accentClass}
              tasks={getColumnTasks(col.id)}
              onDelete={deleteTask}
              onView={setViewTask}
            />
          ))}
        </div>

        <DragOverlay>
          {activeTask && (
            <div className="rotate-1 scale-105 opacity-95 pointer-events-none">
              <TaskCard
                task={activeTask}
                onDelete={() => {}}
                onView={() => {}}
              />
            </div>
          )}
        </DragOverlay>
      </DndContext>

      {viewTask && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
          onClick={() => setViewTask(null)}
        >
          <Card
            className="w-full max-w-md mx-4"
            onClick={(e) => e.stopPropagation()}
          >
            <CardHeader>
              <div className="flex items-start justify-between gap-3">
                <CardTitle className="text-base">{viewTask.title}</CardTitle>
                <Badge variant="outline" className="shrink-0 capitalize">
                  {viewTask.status}
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="flex flex-col gap-3">
              {viewTask.description && (
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {viewTask.description}
                </p>
              )}
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Priority
                  </span>
                  <span className="font-medium capitalize">
                    {viewTask.priority}
                  </span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-muted-foreground">
                    Category
                  </span>
                  <span className="font-medium capitalize">
                    {viewTask.category}
                  </span>
                </div>
                {viewTask.dueDate && (
                  <div className="flex flex-col gap-0.5">
                    <span className="text-xs text-muted-foreground">
                      Due Date
                    </span>
                    <span className="font-medium flex items-center gap-1">
                      <CalendarIcon className="size-3.5" />
                      {viewTask.dueDate}
                    </span>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </>
  );
}

export default KanbanBoard;
