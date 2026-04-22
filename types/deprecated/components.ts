import type React from 'react'
import type { Dispatch } from 'react'

export type T_RowAction = 'select' | 'collapse' | undefined
export interface T_TableRow {
    expandedRowBody?: React.JSX.Element | React.ReactNode
    columns: T_TableCell[]
    id: string
    children?: React.ReactNode
}
export interface T_TableAction {
    label: string
    disabled?: boolean
    dispatch: (selectedRows: string[]) => void
}
export interface T_TableCell {
    id: string
    value?: unknown
    numeric?: boolean
    onClick?: (p?: unknown) => void
}
export type T_TableColumn = T_TableCell & {
    label: string | number
    primaryColumn: boolean
    isSortDefault?: boolean
    columnWidth?: string
}
export interface T_TableMuiProps {
    title: string
    rows: T_TableRow[]
    columns: T_TableColumn[]
    isCollapsible?: boolean
    selectedRowActions?: T_TableAction[]
    tableActions?: T_TableAction[]
    selectableRows?: boolean
    defaultRowAction?: T_RowAction
    multiExpand?: boolean
    multiSelect?: boolean
    dense?: boolean
    hideHeader?: boolean
    paginated?: boolean
    hasSearchBar?: boolean
    hasSearchBarWithFilters?: boolean
    searchValue?: string
    setSearchValue?: Dispatch<string>
    filterMenu?: (args: { closeMenu: () => void }) => React.ReactNode
    activeFiltersCount?: number
}
export type T_SwitchType = 'labeled' | 'unlabeled'
export interface T_Switch {
    label?: string
    checked: boolean
    disabled?: boolean
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => void
}
export interface T_SwitchGroup {
    switchType: T_SwitchType
    fields: T_Switch[]
    multiSelect?: boolean
    title?: string
    disabled?: boolean
}
