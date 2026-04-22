import { unCamelCase } from './un-camel-case'

describe('unCamelCase', () => {
    it('should convert camelCase to spaced capitalized string', () => {
        expect(unCamelCase('camelCase')).toBe('Camel Case')
        expect(unCamelCase('someLongCamelCaseString')).toBe('Some Long Camel Case String')
        expect(unCamelCase('myVariableName')).toBe('My Variable Name')
    })

    it('should handle PascalCase (first letter capitalized)', () => {
        expect(unCamelCase('PascalCase')).toBe('Pascal Case')
        expect(unCamelCase('SomeLongPascalCaseString')).toBe('Some Long Pascal Case String')
    })

    it('should handle single word strings', () => {
        expect(unCamelCase('word')).toBe('Word')
        expect(unCamelCase('Word')).toBe('Word')
        expect(unCamelCase('WORD')).toBe('Word')
    })

    it('should handle strings with numbers', () => {
        expect(unCamelCase('camelCase123')).toBe('Camel Case123')
        expect(unCamelCase('test1Test2')).toBe('Test1 Test2')
    })

    it('should handle consecutive capital letters', () => {
        expect(unCamelCase('XMLHttpRequest')).toBe('XML Http Request')
        expect(unCamelCase('HTTPSConnection')).toBe('HTTPS Connection')
    })

    it('should return an empty string if input is an empty string', () => {
        expect(unCamelCase('')).toBe('')
    })
})
