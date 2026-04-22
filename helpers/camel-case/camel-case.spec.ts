import { camelCase } from './camel-case'

describe('camelCase', () => {
    it('should camelCase a string', () => {
        expect(camelCase('camel case')).toBe('camelCase')
        expect(camelCase('camel_case')).toBe('camelCase')
        expect(camelCase('camel-case')).toBe('camelCase')
        expect(camelCase('camelCase')).toBe('camelcase')
        expect(camelCase('CAMELCASE')).toBe('camelcase')
    })

    it('should return an empty string if input is an empty string', () => {
        expect(camelCase('')).toBe('')
    })
})
