import type { AddTaskTypes } from "@/schemas/add-task";
import { create } from "zustand";
import { persist } from "zustand/middleware";

export type Task = {
  id: string;
  createdAt: string;
  title: string;
  description?: string;
  priority: "low" | "medium" | "high" | "urgent";
  dueDate?: string;
  status?: "completed" | "new" | "inProgress";
  category: "work" | "personal" | "health" | "finance" | "other";
};

type TaskStore = {
  tasks: Task[];
  addTask: (task: AddTaskTypes) => void;
  deleteTask: (id: string) => void;
  updateTask: (id: string, updates: Partial<Task>) => void;
};

export const useTaskStore = create<TaskStore>()(
  persist(
    (set) => ({
      tasks: [],

      addTask: (task) =>
        set((state) => ({
          tasks: [
            ...state.tasks,
            {
              ...task,
              id: crypto.randomUUID(),
              createdAt: new Date().toISOString(),
            },
          ],
        })),

      deleteTask: (id) =>
        set((state) => ({
          tasks: state.tasks.filter((task) => task.id !== id),
        })),

      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((task) =>
            task.id === id ? { ...task, ...updates } : task,
          ),
        })),
    }),
    {
      name: "task-store",
    },
  ),
);
