import { z } from "zod";

export const timeRangeSchema = z.object({
  openTime: z.string(),
  closeTime: z.string()
});

export const dayHoursSchema = z
  .object({
    isOpen: z.boolean(),
    is24Hours: z.boolean(),
    timeRanges: z.array(timeRangeSchema).max(5, { message: "Maximum 5 time ranges per day" })
  })
  .superRefine((data, ctx) => {
    if (data.isOpen && !data.is24Hours) {
      data.timeRanges.forEach((range, index) => {
        if (!range.openTime) {
          ctx.addIssue({
            code: "custom",
            message: "Open time is required",
            path: ["timeRanges", index, "openTime"]
          });
        }
        if (!range.closeTime) {
          ctx.addIssue({
            code: "custom",
            message: "Close time is required",
            path: ["timeRanges", index, "closeTime"]
          });
        }

        // Validate that closeTime is after openTime
        if (range.openTime && range.closeTime && range.closeTime <= range.openTime) {
          ctx.addIssue({
            code: "custom",
            message: "Close time must be after open time",
            path: ["timeRanges", index, "closeTime"]
          });
        }
      });

      // Check for overlapping time ranges
      for (let i = 0; i < data.timeRanges.length; i++) {
        const range1 = data.timeRanges[i];
        if (!range1 || !range1.openTime || !range1.closeTime) continue;

        for (let j = i + 1; j < data.timeRanges.length; j++) {
          const range2 = data.timeRanges[j];
          if (!range2 || !range2.openTime || !range2.closeTime) continue;

          // Check if ranges overlap
          const range1Start = range1.openTime;
          const range1End = range1.closeTime;
          const range2Start = range2.openTime;
          const range2End = range2.closeTime;

          if (
            (range2Start >= range1Start && range2Start < range1End) ||
            (range2End > range1Start && range2End <= range1End) ||
            (range2Start <= range1Start && range2End >= range1End)
          ) {
            ctx.addIssue({
              code: "custom",
              message: "Time ranges cannot overlap",
              path: ["timeRanges", j, "openTime"]
            });
          }
        }
      }
    }
  });

export const businessHoursDataSchema = z.object({
  Monday: dayHoursSchema,
  Tuesday: dayHoursSchema,
  Wednesday: dayHoursSchema,
  Thursday: dayHoursSchema,
  Friday: dayHoursSchema,
  Saturday: dayHoursSchema,
  Sunday: dayHoursSchema
});
