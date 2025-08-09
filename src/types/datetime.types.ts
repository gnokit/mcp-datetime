export interface CurrentTimeResult {
  iso: string;
  locale: string;
  timestamp: number;
  timezone: string;
  utc: string;
}

export interface TimezoneConverterInput {
  datetime: string;
  fromTimezone: string;
  toTimezone: string;
  format?: string;
}

export interface TimezoneConverterResult {
  original: string;
  converted: string;
  fromTimezone: string;
  toTimezone: string;
  format: string;
}

export interface TimeCalculatorInput {
  datetime: string;
  operation: 'add' | 'subtract';
  value: number;
  unit: 'years' | 'months' | 'days' | 'hours' | 'minutes' | 'seconds';
  format?: string;
}

export interface TimeCalculatorResult {
  original: string;
  result: string;
  operation: string;
  amount: number;
  unit: string;
  format: string;
}

export interface SystemInfo {
  timezone: string;
  locale: string;
  offset: number;
  utcOffset: string;
  dst: boolean;
}

export interface FormatTemplate {
  name: string;
  description: string;
  format: string;
  example: string;
}