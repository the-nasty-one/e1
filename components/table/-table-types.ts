// EXAMPLE USAGE
// type T_User = { name: string; id: number }

import type { T_TableRow } from '../../types/deprecated/components'

// const rows: T_TableRow<T_User, typeof columns>[] = [{ name: 'John', id: 2 }]
// const columns: T_TableColumns<T_User> = {
//     name: { order: 1 },
// }
// const filters: T_ColumnFilter<T_User>[] = [
//     { key: 'name', filterType: 'notEquals', value: 'John' },
//     { key: 'id', filterType: 'greaterThan', value: 5 },
// ]

export interface T_TableState<T> {
    columns: T_TableColumns<T>[]
    filters: T_ColumnFilter<T>[]
    multiExpand: boolean
    multiSelect: boolean
    rowExpansion: 'chevron' | 'onClick' | false
    rowSelection: 'checkbox' | 'onClick' | false
    rows: T_TableRow[]
    selectedRowActions: T_TableRowAction[]
    sort:
        | undefined
        | {
              direction: 'asc' | 'desc'
              by: keyof T extends string ? keyof T : never
          }
}

export interface T_TableActions {
    setStateValue: <K extends keyof T_TableState<unknown>>(key: K, value: T_TableState<unknown>[K]) => void
}

export type T_TableColumns<T> = {
    [K in keyof Partial<T>]: {
        order: number
    }
}

export type T_FilterType<T> = T extends string
    ? 'contains' | 'equals' | 'startsWith' | 'endsWith' | 'notContains' | 'notEquals' | 'notStartsWith' | 'notEndsWith' | 'isEmpty' | 'isNotEmpty'
    : T extends number
      ? 'equals' | 'notEquals' | 'greaterThan' | 'greaterThanOrEqual' | 'lessThan' | 'lessThanOrEqual' | 'isEmpty' | 'isNotEmpty'
      : T extends Date
        ? 'equals' | 'notEquals' | 'isBefore' | 'isAfter' | 'isBetween' | 'isEmpty' | 'isNotEmpty'
        : T extends boolean
          ? 'equals' | 'notEquals' | 'isEmpty' | 'isNotEmpty' | 'isDeterminate' | 'isIndeterminate'
          : never

export interface T_ColumnFilter<T> {
    key: keyof T
    filterType: T_FilterType<T[keyof T]>
    value: T[keyof T]
}

export interface T_TableRowAction {
    label: string
    disabled?: boolean
    onClick: (selectedRowIds: string[]) => void
}
