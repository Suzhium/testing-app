import { format as formatFns } from "date-fns";

export function formatDate(datetime: Date | string, formatString = "dd MMM yyyy"): string {
  return formatFns(new Date(datetime), formatString);
}

export function mapDayToLabel(day: number): string {
  const days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Public Holiday"];
  return days[day % 8];
}
// Adjusts mapDayToLabel to be 1-based: 1 = Monday, 7 = Sunday, 8 = Public Holiday
export function mapDayToLabel1Based(day: number): string {
  const days = [
    "Monday", // 1
    "Tuesday", // 2
    "Wednesday", // 3
    "Thursday", // 4
    "Friday", // 5
    "Saturday", // 6
    "Sunday", // 7
    "Public Holiday", // 8
  ];
  // Clamp day between 1 and 8
  if (day < 1 || day > 8) return "";
  return days[day - 1];
}

// Utility to convert "HH:mm" (24hr) to "h:mm A" (12hr)
export const formatTo12Hour = (time24: string): string => {
  if (!time24) return "";
  const [hourStr, minuteStr] = time24.split(":");
  let hour = Number.parseInt(hourStr, 10);
  const minute = Number.parseInt(minuteStr, 10);
  const ampm = hour >= 12 ? "PM" : "AM";
  hour = hour % 12 || 12;
  return `${hour}:${minute.toString().padStart(2, "0")} ${ampm}`;
};
