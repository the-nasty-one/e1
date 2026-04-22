import type { DurationUnitType } from 'dayjs/plugin/duration'

export const DATETIME = {
    FORMAT: {
        BACK_END_DATE: 'YYYY-MM-DD' as T_DatetimeFormat,
        BACK_END_DATE_TIME: 'YYYY-MM-DDTHH:mm:ss' as T_DatetimeFormat,
        BACK_END_TIME: 'HH:mm:ss' as T_DatetimeFormat,
        FRONT_END_DATE: 'MM-DD-YYYY' as T_DatetimeFormat,
        FRONT_END_DATE_WITH_SLASHES: 'MM/DD/YYYY' as T_DatetimeFormat,
        FRONT_END_TIME: 'hh:mm A' as T_DatetimeFormat,
        HOURS: 'hour' as DurationUnitType,
        MINUTES: 'minute' as DurationUnitType,
        WEEKDAY_CAPITALIZED: 'dddd' as T_DatetimeFormat,
    },
    WEEKDAYS: {
        CAPITALIZED: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const as T_WeekDayBackEnd[],
        LOWERCASE: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'] as const as Lowercase<T_Weekday>[],
        UPPERCASE: ['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY'] as const as T_Weekday[],
    },
}
export enum WEEKDAY {
    MONDAY = 1,
    TUESDAY = 2,
    WEDNESDAY = 3,
    THURSDAY = 4,
    FRIDAY = 5,
    SATURDAY = 6,
    SUNDAY = 7,
}

export type T_Weekday = keyof typeof WEEKDAY
export type T_WeekDayBackEnd = 'Monday' | 'Tuesday' | 'Wednesday' | 'Thursday' | 'Friday' | 'Saturday' | 'Sunday'

export type T_DateFormat = 'YYYY-MM-DD' | 'MM-DD-YYYY' | 'MM/DD/YYYY'
export type T_TimeFormat = 'hh:mm A' | 'HH:mm' | 'hh:mm:ss' | 'HH:mm:ss'
export type T_DatetimeFormat = 'YYYY-MM-DDTHH:mm:ss' | T_DateFormat | T_TimeFormat
