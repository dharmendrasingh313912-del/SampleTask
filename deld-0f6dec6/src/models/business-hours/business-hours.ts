export type TimeRange = {
  openTime: string;
  closeTime: string;
};

export type DayHours = {
  isOpen: boolean;
  is24Hours: boolean;
  timeRanges: TimeRange[];
};

export type BusinessHoursData = {
  Monday: DayHours;
  Tuesday: DayHours;
  Wednesday: DayHours;
  Thursday: DayHours;
  Friday: DayHours;
  Saturday: DayHours;
  Sunday: DayHours;
};

export type BusinessHours = {
  id: string;
  businessAccountId: string;
  hours: BusinessHoursData;
  createdAt: string;
  updatedAt: string;
};
