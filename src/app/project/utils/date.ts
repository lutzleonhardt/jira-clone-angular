import * as dateFns from 'date-fns';

const DAY_FORMAT = 'yyyy-MM-dd';

export class DateUtil {
  static getNow(): string {
    return new Date().toISOString();
  }

  // Parses a yyyy-MM-dd day as local midnight, so no time zone shift occurs.
  static parseDay(day: string): Date {
    return dateFns.parse(day, DAY_FORMAT, new Date());
  }

  static formatDay(date: Date): string {
    return dateFns.format(date, DAY_FORMAT);
  }
}
