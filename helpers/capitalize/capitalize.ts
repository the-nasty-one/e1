import { assertIf } from '@auxidus/helpers/assert-if/assert-if'

/**
 * Capitalizes the first letter of a string.
 * @note not functionally equivalent to `text-transform: capitalize`.
 **/
export const capitalize = (stringToCapitalize: string) => {
    if (!assertIf.nonEmptyString(stringToCapitalize)) return ''
    return stringToCapitalize.charAt(0).toUpperCase() + stringToCapitalize.slice(1).toLowerCase()
}
