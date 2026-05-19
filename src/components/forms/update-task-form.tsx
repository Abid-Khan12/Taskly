import { useNavigate } from "react-router";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useTaskStore } from "@/store/task-store";

import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DatePickerField from "@/components/date-picker";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

import { addTaskSchema, type AddTaskTypes } from "@/schemas/add-task";

function UpdateTaskForm({ id }: { id: string }) {
  const navigate = useNavigate();
  const tasks = useTaskStore((s) => s.tasks);
  const updateTask = useTaskStore((s) => s.updateTask);

  const selectedTask = tasks.find((v) => v.id === id);

  const {
    handleSubmit,
    control,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<AddTaskTypes>({
    resolver: zodResolver(addTaskSchema),
    defaultValues: {
      title: selectedTask?.title ?? "",
      description: selectedTask?.description ?? "",
      category: selectedTask?.category ?? undefined,
      priority: selectedTask?.priority ?? undefined,
      dueDate: selectedTask?.dueDate ?? undefined,
    },
  });

  if (!selectedTask) {
    return (
      <Card className="w-full flex items-center justify-center">
        <h1 className="text-4xl font-bold font-heading">Task Not Found</h1>
      </Card>
    );
  }

  const onSubmit = (values: AddTaskTypes) => {
    updateTask(id, { ...values });
    navigate(-1);
    reset();
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>
          <CardTitle>Add New Task</CardTitle>
        </CardTitle>
      </CardHeader>
      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent>
          <FieldGroup className="gap-y-7">
            {/* Title */}
            <Field data-invalid={!!errors.title} className="relative">
              <FieldLabel htmlFor="title">Title</FieldLabel>
              <Controller
                control={control}
                name="title"
                render={({ field, fieldState: { error } }) => (
                  <Input
                    id="title"
                    placeholder="What needs to be done?"
                    aria-invalid={!!error}
                    {...field}
                  />
                )}
              />
              <FieldError className="absolute -bottom-6 left-0">
                {errors.title?.message}
              </FieldError>
            </Field>

            {/* Description */}
            <Field data-invalid={!!errors.description}>
              <FieldLabel htmlFor="description">Description</FieldLabel>
              <Controller
                control={control}
                name="description"
                render={({ field, fieldState: { error } }) => (
                  <Textarea
                    id="description"
                    placeholder="Add some details..."
                    rows={3}
                    aria-invalid={!!error}
                    {...field}
                  />
                )}
              />
              <FieldError className="absolute -bottom-6 left-0">
                {errors.description?.message}
              </FieldError>
            </Field>

            {/* Priority + Category — side by side */}
            <div className="flex gap-4">
              <Field
                className="flex-1 relative"
                data-invalid={!!errors.priority}
              >
                <FieldLabel htmlFor="priority">Priority</FieldLabel>
                <Controller
                  name="priority"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="priority"
                      value={field.value || ""}
                      onValueChange={(value) => field.onChange(value)}
                    >
                      <SelectTrigger aria-invalid={!!errors.priority}>
                        <SelectValue placeholder="Select priority" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">🟢 Low</SelectItem>
                        <SelectItem value="medium">🟡 Medium</SelectItem>
                        <SelectItem value="high">🟠 High</SelectItem>
                        <SelectItem value="urgent">🔴 Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError className="absolute -bottom-6 left-0">
                  {errors.priority?.message}
                </FieldError>
              </Field>

              <Field
                className="flex-1 relative"
                data-invalid={!!errors.category}
              >
                <FieldLabel htmlFor="category">Category</FieldLabel>
                <Controller
                  name="category"
                  control={control}
                  render={({ field }) => (
                    <Select
                      id="category"
                      value={field.value || ""}
                      onValueChange={(value) => field.onChange(value)}
                    >
                      <SelectTrigger aria-invalid={!!errors.category}>
                        <SelectValue placeholder="Select category" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="work">💼 Work</SelectItem>
                        <SelectItem value="personal">👤 Personal</SelectItem>
                        <SelectItem value="health">❤️ Health</SelectItem>
                        <SelectItem value="finance">💰 Finance</SelectItem>
                        <SelectItem value="other">📦 Other</SelectItem>
                      </SelectContent>
                    </Select>
                  )}
                />
                <FieldError className="absolute -bottom-6 left-0">
                  {errors.priority?.message}
                </FieldError>
              </Field>
            </div>

            {/* Due Date */}
            <DatePickerField
              control={control}
              name="dueDate"
              label="Due Date"
            />
          </FieldGroup>
        </CardContent>
        <CardFooter className="flex gap-3 mt-5">
          <Button
            type="button"
            variant="outline"
            className="flex-1"
            onClick={() => reset()}
          >
            Reset
          </Button>
          <Button type="submit" className="flex-1" disabled={isSubmitting}>
            Update Task
          </Button>
        </CardFooter>
      </form>
    </Card>
  );
}

export default UpdateTaskForm;
