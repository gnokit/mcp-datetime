import { format } from 'date-fns';
import { toZonedTime, fromZonedTime } from 'date-fns-tz';
import { addYears, addMonths, addDays, addHours, addMinutes, addSeconds, subYears, subMonths, subDays, subHours, subMinutes, subSeconds } from 'date-fns';
import { SystemInfo } from '../types/datetime.types.js';

export function getSystemInfo(): SystemInfo {
  const now = new Date();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;
  const locale = Intl.DateTimeFormat().resolvedOptions().locale;
  const offset = now.getTimezoneOffset();
  const utcOffset = `${offset <= 0 ? '+' : '-'}${String(Math.floor(Math.abs(offset) / 60)).padStart(2, '0')}:${String(Math.abs(offset) % 60).padStart(2, '0')}`;
  
  // Check if DST is in effect
  const jan = new Date(now.getFullYear(), 0, 1);
  const jul = new Date(now.getFullYear(), 6, 1);
  const dst = now.getTimezoneOffset() < Math.max(jan.getTimezoneOffset(), jul.getTimezoneOffset());

  return {
    timezone,
    locale,
    offset,
    utcOffset,
    dst
  };
}

export function formatDateTime(date: Date, formatStr: string, timezone?: string): string {
  if (timezone) {
    return format(toZonedTime(date, timezone), formatStr, { timeZone: timezone });
  }
  return format(date, formatStr);
}

export function parseDateTime(input: string): Date {
  const date = new Date(input);
  if (isNaN(date.getTime())) {
    throw new Error(`Invalid date format: ${input}`);
  }
  return date;
}

export function convertTimezone(date: Date, fromTimezone: string, toTimezone: string): Date {
  const utcDate = fromZonedTime(date, fromTimezone);
  return toZonedTime(utcDate, toTimezone);
}

export function calculateTime(
  date: Date,
  operation: 'add' | 'subtract',
  value: number,
  unit: 'years' | 'months' | 'days' | 'hours' | 'minutes' | 'seconds'
): Date {
  const operations = {
    add: {
      years: addYears,
      months: addMonths,
      days: addDays,
      hours: addHours,
      minutes: addMinutes,
      seconds: addSeconds
    },
    subtract: {
      years: subYears,
      months: subMonths,
      days: subDays,
      hours: subHours,
      minutes: subMinutes,
      seconds: subSeconds
    }
  };

  const operationFn = operations[operation][unit];
  return operationFn(date, value);
}

export function getCommonTimezones(): string[] {
  return [
    'UTC',
    'America/New_York',
    'America/Chicago',
    'America/Denver',
    'America/Los_Angeles',
    'Europe/London',
    'Europe/Paris',
    'Europe/Berlin',
    'Asia/Tokyo',
    'Asia/Shanghai',
    'Asia/Kolkata',
    'Australia/Sydney',
    'Pacific/Auckland'
  ];
}

export function getFormatTemplates() {
  return [
    { name: 'ISO', format: "yyyy-MM-dd'T'HH:mm:ss.SSSxxx", example: '2025-08-09T14:30:00.000+00:00' },
    { name: 'ISO Date', format: 'yyyy-MM-dd', example: '2025-08-09' },
    { name: 'ISO Time', format: 'HH:mm:ss', example: '14:30:00' },
    { name: 'Locale', format: 'PPpp', example: 'Aug 9, 2025, 2:30:00 PM' },
    { name: 'Short', format: 'M/d/yyyy h:mm a', example: '8/9/2025 2:30 PM' },
    { name: 'Full', format: 'EEEE, MMMM d, yyyy h:mm:ss a zzzz', example: 'Saturday, August 9, 2025 2:30:00 PM GMT+00:00' },
    { name: '24 Hour', format: 'dd/MM/yyyy HH:mm', example: '09/08/2025 14:30' },
    { name: 'RFC2822', format: 'EEE, dd MMM yyyy HH:mm:ss xx', example: 'Sat, 09 Aug 2025 14:30:00 +0000' }
  ];
}