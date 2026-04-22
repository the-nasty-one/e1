import { T_DropdownItem } from '@auxidus/components/select/select'

export function createDropdownOptions<T>(items: T[], labelKey?: keyof T, valueKey?: keyof T) {
    const localItems =
        labelKey && valueKey
            ? items.map(
                  (item) =>
                      ({
                          ...item,
                          label: item?.[labelKey] ? String(item?.[labelKey]) : '',
                          value: item[valueKey],
                      }) as T_DropdownItem<T[keyof T]>
              )
            : items.map(
                  (item) =>
                      ({
                          label: String(item),
                          value: item,
                      }) as T_DropdownItem<T>
              )

    return localItems.sort((a, b) => (a.label > b.label ? 1 : -1))
}
