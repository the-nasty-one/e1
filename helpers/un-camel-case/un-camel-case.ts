import { assertIf } from '@auxidus/helpers/assert-if/assert-if'
import { capitalize } from '@auxidus/helpers/capitalize/capitalize'

/**
 * Converts camelCase or PascalCase string to a spaced string with capitalized words.
 * @example
 * unCamelCase('camelCase') // 'Camel Case'
 * unCamelCase('PascalCase') // 'Pascal Case'
 * unCamelCase('someLongCamelCaseString') // 'Some Long Camel Case String'
 * unCamelCase('XMLHttpRequest') // 'XML Http Request'
 **/
export function unCamelCase(s: string): string {
    if (!assertIf.nonEmptyString(s)) return ''

    // Split at capital letters: add space before capital letters that are followed by lowercase
    // or before capital letters that come after lowercase letters
    // This handles both camelCase and consecutive capitals (like XMLHttpRequest)
    const words = s
        .replace(/([a-z\d])([A-Z])/g, '$1 $2') // Add space between lowercase/digit and uppercase
        .replace(/([A-Z]+)([A-Z][a-z])/g, '$1 $2') // Add space between consecutive capitals and following word
        .trim()
        .split(/\s+/) // Split on whitespace
        .filter((word) => word.length > 0) // Remove empty strings

    // Capitalize each word
    return words.map((word) => capitalize(word)).join(' ')
}
