import dayjs from 'dayjs'
import { assertIf } from './assert-if'

describe('assertIf', () => {
    describe('array validation', () => {
        it('should return true for array values', () => {
            expect(assertIf.array([])).toBe(true)
            expect(assertIf.array([1, 2, 3])).toBe(true)
            expect(assertIf.array(['a', 'b', 'c'])).toBe(true)
            expect(assertIf.array(new Array(5))).toBe(true)
            expect(assertIf.array(Array.from('hello'))).toBe(true)
        })

        it('should return false for non-array values', () => {
            expect(assertIf.array('array')).toBe(false)
            expect(assertIf.array(123)).toBe(false)
            expect(assertIf.array({})).toBe(false)
            expect(assertIf.array(null)).toBe(false)
        })
    })

    describe('boolean validation', () => {
        it('should return true for boolean values', () => {
            expect(assertIf.boolean(true)).toBe(true)
            expect(assertIf.boolean(false)).toBe(true)
        })

        it('should return false for non-boolean values', () => {
            expect(assertIf.boolean(0)).toBe(false)
            expect(assertIf.boolean(1)).toBe(false)
            expect(assertIf.boolean('true')).toBe(false)
            expect(assertIf.boolean(null)).toBe(false)
        })
    })

    describe('date validation', () => {
        it('should return true for Date instances', () => {
            expect(assertIf.date(new Date())).toBe(true)
            expect(assertIf.date(new Date('2023-01-01'))).toBe(true)
            expect(assertIf.date(new Date('invalid'))).toBe(true) // Invalid dates are still Date instances
        })

        it('should return false for non-Date values', () => {
            expect(assertIf.date('2023-01-01')).toBe(false)
            expect(assertIf.date(1672531200000)).toBe(false)
            expect(assertIf.date({})).toBe(false)
        })
    })

    describe('dayjs validation', () => {
        it('should return true for valid Dayjs instances', () => {
            expect(assertIf.moment(dayjs())).toBe(true)
            expect(assertIf.moment(dayjs('2023-01-01'))).toBe(true)
            expect(assertIf.moment(dayjs('invalid-date'))).toBe(true)
        })

        it('should return false for non-Dayjs values', () => {
            expect(assertIf.moment(new Date())).toBe(false)
            expect(assertIf.moment('2023-01-01')).toBe(false)
            expect(assertIf.moment({ format: () => 'test' })).toBe(false)
        })
    })

    describe('function validation', () => {
        it('should return true for function values', () => {
            expect(assertIf.function(() => {})).toBe(true)
            expect(assertIf.function(async () => {})).toBe(true)
            expect(assertIf.function(Array.isArray)).toBe(true)
            expect(assertIf.function(Date)).toBe(true)
        })

        it('should return false for non-function values', () => {
            expect(assertIf.function('function')).toBe(false)
            expect(assertIf.function(123)).toBe(false)
            expect(assertIf.function({})).toBe(false)
        })
    })

    describe('nonEmptyString validation', () => {
        it('should return true for non-empty string values', () => {
            expect(assertIf.nonEmptyString('hello')).toBe(true)
            expect(assertIf.nonEmptyString('123')).toBe(true)
            expect(assertIf.nonEmptyString(' ')).toBe(true)
        })

        it('should return false for empty strings or non-strings', () => {
            expect(assertIf.nonEmptyString('')).toBe(false)
            expect(assertIf.nonEmptyString(123)).toBe(false)
            expect(assertIf.nonEmptyString(null)).toBe(false)
        })
    })

    describe('null validation', () => {
        it('should return true for null values', () => {
            expect(assertIf.null(null)).toBe(true)
        })

        it('should return false for non-null values', () => {
            expect(assertIf.null(undefined)).toBe(false)
            expect(assertIf.null(0)).toBe(false)
            expect(assertIf.null('')).toBe(false)
        })
    })

    describe('number validation', () => {
        it('should return true for valid numbers', () => {
            expect(assertIf.number(0)).toBe(true)
            expect(assertIf.number(123)).toBe(true)
            expect(assertIf.number(-1)).toBe(true)
            expect(assertIf.number(3.14)).toBe(true)
            expect(assertIf.number(Infinity)).toBe(true)
        })

        it('should return false for NaN and non-numbers', () => {
            expect(assertIf.number(NaN)).toBe(false)
            expect(assertIf.number('123')).toBe(false)
            expect(assertIf.number(true)).toBe(false)
        })
    })

    describe('object validation', () => {
        it('should return true for object values', () => {
            expect(assertIf.object({})).toBe(true)
            expect(assertIf.object([])).toBe(true)
            expect(assertIf.object(new Date())).toBe(true)
            expect(assertIf.object(/regex/)).toBe(true)
        })

        it('should return false for null and non-objects', () => {
            expect(assertIf.object(null)).toBe(false)
            expect(assertIf.object('string')).toBe(false)
            expect(assertIf.object(123)).toBe(false)
            expect(assertIf.object(() => {})).toBe(false)
        })
    })

    describe('string validation', () => {
        it('should return true for string values', () => {
            expect(assertIf.string('')).toBe(true)
            expect(assertIf.string('hello')).toBe(true)
            expect(assertIf.string('123')).toBe(true)
        })

        it('should return false for non-string values', () => {
            expect(assertIf.string(123)).toBe(false)
            expect(assertIf.string(true)).toBe(false)
            expect(assertIf.string(null)).toBe(false)
        })
    })

    describe('undefined validation', () => {
        it('should return true for undefined values', () => {
            expect(assertIf.undefined(undefined)).toBe(true)
            expect(assertIf.undefined(void 0)).toBe(true)
        })

        it('should return false for defined values', () => {
            expect(assertIf.undefined(null)).toBe(false)
            expect(assertIf.undefined(0)).toBe(false)
            expect(assertIf.undefined('')).toBe(false)
        })
    })
})
