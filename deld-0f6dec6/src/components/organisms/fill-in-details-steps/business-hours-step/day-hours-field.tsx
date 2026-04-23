"use client";

import { X } from "lucide-react";
import type { Control, FieldErrors } from "react-hook-form";
import { Controller, useFieldArray, useWatch } from "react-hook-form";
import { TimeSelect } from "./time-select";
import type { BusinessHoursStepFormData } from "./use-business-hours-step-form";

const TIME_OPTIONS = Array.from({ length: 96 }, (_, i) => {
  const hours = Math.floor(i / 4);
  const minutes = (i % 4) * 15;
  const period = hours < 12 ? "AM" : "PM";
  const displayHours =
    hours === 0 ? 12
    : hours > 12 ? hours - 12
    : hours;
  const timeString = `${displayHours}:${minutes.toString().padStart(2, "0")} ${period}`;
  return { value: `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}`, label: timeString };
});

type DayHoursFieldProps = {
  day: keyof BusinessHoursStepFormData;
  control: Control<BusinessHoursStepFormData>;
  onToggleOpen: () => void;
  onToggle24Hours: () => void;
  errors?: FieldErrors<BusinessHoursStepFormData>;
};

function DayHoursField(props: DayHoursFieldProps) {
  const { day, control, onToggleOpen, onToggle24Hours, errors } = props;

  const { fields, append, remove } = useFieldArray({
    control,
    name: `${day}.timeRanges`,
    keyName: "fieldId"
  });

  const dayData = useWatch({
    control,
    name: day
  });

  return (
    <div className="border-b border-gray-200 py-4 last:border-b-0">
      <div className="flex items-start gap-4">
        <div className="w-28 pt-2 font-medium">{day}</div>

        <div className="flex flex-1 flex-col gap-2">
          {!dayData?.isOpen ?
            <div className="py-2 text-gray-500">Closed</div>
          : dayData?.is24Hours ?
            <div className="py-2 text-gray-500">Open 24 hours</div>
          : <>
              {fields.map((field, index) => {
                const dayErrors = errors?.[day];
                const timeRangeErrors = dayErrors?.timeRanges?.[index];

                return (
                  <div key={field.fieldId} className="flex flex-col gap-1">
                    <div className="flex items-center gap-2">
                      <div className="flex flex-1 flex-col gap-1">
                        <Controller
                          control={control}
                          name={`${day}.timeRanges.${index}.openTime`}
                          render={({ field: fieldProps }) => (
                            <TimeSelect
                              value={fieldProps.value}
                              onChange={fieldProps.onChange}
                              placeholder="Opens at"
                              options={TIME_OPTIONS}
                              disabled={!dayData?.isOpen || dayData?.is24Hours}
                              dataTestId={`${day.toLowerCase()}-open-time-${index}-select`}
                            />
                          )}
                        />
                        {timeRangeErrors?.openTime?.message && (
                          <span
                            className="text-sm text-red-600"
                            data-testid={`${day.toLowerCase()}-open-time-${index}-error`}
                          >
                            {timeRangeErrors.openTime.message}
                          </span>
                        )}
                      </div>
                      <span>-</span>
                      <div className="flex flex-1 flex-col gap-1">
                        <Controller
                          control={control}
                          name={`${day}.timeRanges.${index}.closeTime`}
                          render={({ field: fieldProps }) => (
                            <TimeSelect
                              value={fieldProps.value}
                              onChange={fieldProps.onChange}
                              placeholder="Closes at"
                              options={TIME_OPTIONS}
                              disabled={!dayData?.isOpen || dayData?.is24Hours}
                              dataTestId={`${day.toLowerCase()}-close-time-${index}-select`}
                            />
                          )}
                        />
                        {timeRangeErrors?.closeTime?.message && (
                          <span
                            className="text-sm text-red-600"
                            data-testid={`${day.toLowerCase()}-close-time-${index}-error`}
                          >
                            {timeRangeErrors.closeTime.message}
                          </span>
                        )}
                      </div>
                      {index > 0 && (
                        <button
                          type="button"
                          onClick={() => remove(index)}
                          className="focus-visible:border-ring focus-visible:ring-ring/50 rounded text-gray-400 transition-all outline-none hover:text-gray-600 focus-visible:ring-[3px]"
                          data-testid={`${day.toLowerCase()}-remove-time-range-${index}-button`}
                        >
                          <X className="h-5 w-5" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
              {fields.length < 5 && (
                <button
                  type="button"
                  onClick={() => append({ openTime: "", closeTime: "" })}
                  className="focus-visible:border-ring focus-visible:ring-ring/50 rounded text-left text-sm text-blue-600 transition-all outline-none hover:underline focus-visible:ring-[3px]"
                  data-testid={`${day.toLowerCase()}-add-more-hours-button`}
                >
                  Add more hours
                </button>
              )}
            </>
          }
        </div>

        <div className="flex items-center gap-4">
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={dayData?.is24Hours}
              onChange={onToggle24Hours}
              className="border-border focus-visible:border-ring focus-visible:ring-ring/50 h-4 w-4 rounded border transition-all outline-none focus-visible:ring-[3px]"
              data-testid={`${day.toLowerCase()}-24-hours-checkbox`}
            />
            <span className="text-sm">Open 24 hours</span>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={!dayData?.isOpen}
              onChange={onToggleOpen}
              className="border-border focus-visible:border-ring focus-visible:ring-ring/50 h-4 w-4 rounded border transition-all outline-none focus-visible:ring-[3px]"
              data-testid={`${day.toLowerCase()}-closed-checkbox`}
            />
            <span className="text-sm">Closed</span>
          </label>
        </div>
      </div>
    </div>
  );
}

export { DayHoursField };
