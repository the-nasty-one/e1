import { pascalCase } from './pascal-case'

describe('pascalCase', () => {
    it('should pascalCase a string', () => {
        expect(pascalCase('pascal case')).toBe('PascalCase')
        expect(pascalCase('pascal_case')).toBe('PascalCase')
        expect(pascalCase('pascal-case')).toBe('PascalCase')
        expect(pascalCase('pascalCase')).toBe('Pascalcase')
        expect(pascalCase('PASCALCASE')).toBe('Pascalcase')
    })

    it('should return an empty string if input is an empty string', () => {
        expect(pascalCase('')).toBe('')
    })
})
