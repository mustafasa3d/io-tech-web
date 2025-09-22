"use client";

import * as React from "react";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { useController } from "react-hook-form";

export function DatePicker({
  name,
  control,
  label,
  required,
  placeholder = `${t("ui_date_picker.text_ck09r")}`,
}: {
  name: string;
  control: any;
  label?: string;
  required?: boolean;
  placeholder?: string;
}) {
  const { field } = useController({
    name,
    control,
    rules: { required },
  });

  // This is our custom handler that works around the type issue
  const handleSelect = React.useCallback(
    (date?: Date) => {
      if (date) {
        // Fix timezone issue by using local date methods instead of toISOString
        const year = date.getFullYear();
        // Add leading zero to month and day if needed
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        const formattedDate = `${year}-${month}-${day}`;
        field.onChange(formattedDate);
      }
    },
    [field],
  );

  return (
    <div className="w-full">
      {label && (
        <label className="block mb-2 text-sm font-medium text-gray-900">
          {label} {required && <span className="text-red-500">*</span>}
        </label>
      )}
      <Popover>
        <PopoverTrigger asChild>
          <Button
            variant="outline"
            className={cn(
              "w-full border border-gray-200 rounded-[5px] outline-none h-[52px] pr-4 pl-10 text-right text-gray-500 justify-between",
              !field.value && "text-muted-foreground",
              "hover:bg-transparent hover:text-gray-500",
            )}
          >
            {field.value ? (
              field.value // Just show the formatted string directly
            ) : (
              <span>{placeholder}</span>
            )}
            <CalendarIcon className="h-4 w-4 opacity-50" />
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="end">
          <div className="p-3">
            <Calendar
              mode="single"
              selected={field.value ? new Date(field.value) : undefined}
              // Using our custom handler instead of directly passing to the Calendar
              onSelect={handleSelect}
              initialFocus
            />
          </div>
        </PopoverContent>
      </Popover>
    </div>
  );
}
