import { useState } from "react";
import { format } from "date-fns";
import {
  Controller,
  type Control,
  type FieldValues,
  type Path,
} from "react-hook-form";

import { CalendarIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Field,
  FieldContent,
  FieldError,
  FieldLabel,
} from "@/components/ui/field";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { cn } from "@/lib/utils";

interface PrimaryInputProps<T extends FieldValues> {
  name: Path<T>;
  control: Control<T>;
  label?: string;
  placeholder?: string;
  maxLength?: number;
}

const DatePickerField = <T extends FieldValues>({
  control,
  name,
  label,
}: PrimaryInputProps<T>) => {
  const [open, setOpen] = useState(false);

  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <Field data-invalid={!!fieldState.error} className="relative">
          <FieldLabel htmlFor={name}>{label}</FieldLabel>
          <FieldContent>
            <Popover open={open} onOpenChange={setOpen}>
              <PopoverTrigger
                render={
                  <Button
                    id={name}
                    variant="outline"
                    aria-invalid={!!fieldState.error}
                    className={cn(
                      "w-full justify-start text-left font-normal",
                      !field.value && "text-muted-foreground",
                    )}
                  />
                }
              >
                <CalendarIcon data-icon="inline-start" />
                {field.value ? field.value : "Pick a due date"}
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="start">
                <Calendar
                  mode="single"
                  selected={field.value}
                  onSelect={(date) => {
                    field.onChange(date ? format(date, "dd-MM-yy") : undefined);
                    setOpen(false);
                  }}
                  disabled={{ before: new Date() }}
                />
              </PopoverContent>
            </Popover>
          </FieldContent>
          {fieldState.error && (
            <FieldError className="absolute -bottom-6 left-1">
              {fieldState.error.message}
            </FieldError>
          )}
        </Field>
      )}
    />
  );
};

export default DatePickerField;
