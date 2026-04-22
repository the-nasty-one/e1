import { Dayjs } from 'dayjs'

export const assertIf = {
    array: (value: unknown): value is Array<unknown> => Array.isArray(value),
    boolean: (value: unknown): value is boolean => typeof value === 'boolean',
    date: (value: unknown): value is Date => value instanceof Date,
    function: (value: unknown): value is Function => typeof value === 'function',
    moment: (value: unknown): value is Dayjs => {
        if (value === null || value === undefined || typeof value !== 'object') {
            return false
        }

        return 'isValid' in value && 'format' in value && '$d' in value
    },
    nonEmptyString: (value: unknown): value is string => typeof value === 'string' && value.length > 0 && value !== '',
    null: (value: unknown): value is null => value === null,
    number: (value: unknown): value is number => typeof value === 'number' && !Number.isNaN(value),
    object: (value: unknown): value is object => value !== null && typeof value === 'object',
    string: (value: unknown): value is string => typeof value === 'string',
    undefined: (value: unknown): value is undefined => typeof value === 'undefined',
}
