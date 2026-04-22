import type { T_Weekday } from '../types/datetime'

export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'] as const as T_Weekday[]

export const DATETIME_FORMATS = {
    BACK_END_DATE: 'YYYY-MM-DD',
    BACK_END_DATE_TIME: 'YYYY-MM-DDTHH:mm:ss',
    BACK_END_TIME: 'HH:mm:ss',
    FRONT_END_DATE: 'MM-DD-YYYY',
    FRONT_END_DATE_WITH_SLASHES: 'MM/DD/YYYY',
    FRONT_END_TIME: 'hh:mm A',
    HOURS: 'hour',
    MINUTES: 'minute',
    WEEKDAY_CAPITALIZED: 'dddd',
}
