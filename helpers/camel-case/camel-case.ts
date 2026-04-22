import { REGEX } from '@auxidus/constants/regex'
import { assertIf } from '@auxidus/helpers/assert-if/assert-if'

/**
 * Converts string to camelCase.
 **/
export function camelCase(s: string) {
    if (!assertIf.nonEmptyString(s)) return ''
    return s
        .toLowerCase() // only the first letter of each word is capitalized
        .replaceAll('_', ' ') // ensures underscores and spaces are both accounted for
        .replaceAll('-', ' ') // ensures hyphens and spaces are both accounted for
        .replaceAll(REGEX.WORD_FROM_STRING.ALL_INSTANCES, (ltr, idx) => (idx === 0 ? ltr.toLowerCase() : ltr.toUpperCase())) // capitalize first letter of each word
        .replaceAll(REGEX.WHITESPACE.ALL_INSTANCES, '') // remove spaces
}
