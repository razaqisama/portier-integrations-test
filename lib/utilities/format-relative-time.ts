/**
 * Formats a date or date string into a relative time (e.g., "1 minute ago", "2 days ago").
 * Automatically handles the difference between the provided date and the current user local time.
 */
export function formatRelativeTime(
  dateInput: string | Date | number | null
): string {
  if (!dateInput) {
    return "Unknown";
  }

  const date = new Date(dateInput);
  if (Number.isNaN(date.getTime())) {
    return "Unknown";
  }

  const now = new Date();
  const diffInSeconds = Math.trunc((date.getTime() - now.getTime()) / 1000);

  const rtf = new Intl.RelativeTimeFormat("en", { numeric: "always" });

  const absDiff = Math.abs(diffInSeconds);

  if (absDiff < 60) {
    return rtf.format(diffInSeconds, "second");
  }

  const diffInMinutes = Math.trunc(diffInSeconds / 60);
  const absDiffInMinutes = Math.abs(diffInMinutes);

  if (absDiffInMinutes < 60) {
    return rtf.format(diffInMinutes, "minute");
  }

  const diffInHours = Math.trunc(diffInMinutes / 60);
  const absDiffInHours = Math.abs(diffInHours);

  if (absDiffInHours < 24) {
    return rtf.format(diffInHours, "hour");
  }

  const diffInDays = Math.trunc(diffInHours / 24);
  const absDiffInDays = Math.abs(diffInDays);

  if (absDiffInDays < 30) {
    return rtf.format(diffInDays, "day");
  }

  const diffInMonths = Math.trunc(diffInDays / 30);
  const absDiffInMonths = Math.abs(diffInMonths);

  if (absDiffInMonths < 12) {
    return rtf.format(diffInMonths, "month");
  }

  const diffInYears = Math.trunc(diffInDays / 365);
  return rtf.format(diffInYears, "year");
}
