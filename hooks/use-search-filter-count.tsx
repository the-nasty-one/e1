import { useSearch } from '@tanstack/react-router'

/**
 * Generic hook to count active search filters
 * @param keys - Array of filter keys to check
 * @param searchValidator - Search validator with defaults property
 * @returns Number of active filters (non-default values)
 */
export function useSearchFilterCount<TDefaults extends Record<string, unknown>>(keys: readonly (keyof TDefaults)[], defaults: TDefaults): number {
    const search = useSearch({ shouldThrow: false, strict: false }) ?? {}
    const searchRecord = search as Record<string, unknown>

    return keys.filter((key) => {
        const defaultValue = defaults[key]
        const searchValue = searchRecord[String(key)]
        return searchValue !== undefined && searchValue !== defaultValue
    }).length
}
