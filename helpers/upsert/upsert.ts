// adds or updates an item in an array, depending on whether or not the item is already in the array
export function upsert<T>(array: T[], item: T, findIndexBy: (cachedItem: T) => boolean) {
    const index = array.findIndex((cachedItem) => findIndexBy(cachedItem))
    if (index === -1) {
        array.push(item)
    } else {
        array[index] = item
    }

    return array
}
