import { REGEX } from '@auxidus/constants/regex'
import { assertIf } from '@auxidus/helpers/assert-if/assert-if'

/**
 * Converts string to PascalCase.
 **/
export function pascalCase(s: string) {
    if (!assertIf.nonEmptyString(s)) return ''
    return s
        .toLowerCase() // normalize to lowercase first
        .replaceAll('_', ' ') // ensures underscores and spaces are both accounted for
        .replaceAll('-', ' ') // ensures hyphens and spaces are both accounted for
        .replaceAll(REGEX.WORD_FROM_STRING.ALL_INSTANCES, (ltr) => ltr.toUpperCase()) // capitalize first letter of each word
        .replaceAll(REGEX.WHITESPACE.ALL_INSTANCES, '') // remove spaces
}
