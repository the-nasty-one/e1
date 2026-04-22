/**
 * Dedupes an array by value or by key, depending on the type of array.
 * @example
 *      dedupe([1, 2, 3, 4, 2, 4]) // returns [1, 2, 3, 4]
 *      dedupe([{ a: 1, b: 2 }, { a: 1, b: 3 }, { a: 2, b: 2 }], 'a') // returns [{ a: 1, b: 2 }, { a: 2, b: 2 }]
 **/
export function dedupe<T extends Record<string, unknown> | number | string | boolean>(array: T[], key?: T extends Record<string, unknown> ? keyof T : never): T[] {
    return typeof array[0] === 'object' && !!array[0] && key
        ? array.filter((value, index, self) => self.findIndex((v) => v[key as keyof T] === value[key as keyof T]) === index)
        : array.filter((value, index, self) => self.indexOf(value) === index)
}
