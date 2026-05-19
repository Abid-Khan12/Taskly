import z from "zod";

export const addTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(100),

  description: z.string().max(500).optional(),

  priority: z.enum(["low", "medium", "high", "urgent"], {
    error: "Priority is required",
  }),

  dueDate: z.string().optional(),

  category: z.enum(["work", "personal", "health", "finance", "other"], {
    error: "Category is required",
  }),
});

export type AddTaskTypes = z.infer<typeof addTaskSchema>;
