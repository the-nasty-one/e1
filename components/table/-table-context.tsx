import { createContext, type Dispatch } from 'react'
import type { T_RowAction, T_TableAction, T_TableColumn, T_TableRow } from '../../types/deprecated/components'

export const TableContext = createContext<T_TableContext>({
    columns: [],
    currentPage: 0,
    defaultRowAction: undefined,
    dense: false,
    emptyRows: 0,
    handleChangePage: () => {},
    handleChangeRowsPerPage: () => {},
    handleRowClick: () => {},
    handleSelectAll: () => {},
    handleSelectRow: () => {},
    handleSort: () => {},
    handleToggleCollapse: () => {},
    hasSearchBar: false,
    hasSearchBarWithFilters: false,
    hideHeader: false,
    isCollapsable: false,
    multiExpand: false,
    multiSelect: false,
    paginated: true,
    rowStates: [],
    rowsPerPage: 0,
    searchValue: '',
    selectableRows: false,
    selectedRowActions: [],
    setSearchValue: () => {},
    filterMenu: () => <></>,
    activeFiltersCount: 0,
    sortByColumn: '',
    sortDirection: 'asc',
    sortedRows: [],
    tableActions: [],
    title: '',
    totalRowCount: 0,
})
export interface T_TableContext {
    title: string
    isCollapsable: boolean
    selectableRows: boolean
    hasSearchBar: boolean
    hasSearchBarWithFilters: boolean
    searchValue: string
    setSearchValue: Dispatch<string>
    filterMenu: (args: { closeMenu: () => void }) => React.ReactNode
    activeFiltersCount: number
    defaultRowAction: T_RowAction
    selectedRowActions: T_TableAction[]
    tableActions: T_TableAction[]
    columns: T_TableColumn[]
    hideHeader: boolean
    dense: boolean
    multiExpand: boolean
    multiSelect: boolean
    emptyRows: number
    sortDirection: 'asc' | 'desc'
    sortByColumn: string
    rowStates: { id: string; collapsed: boolean; selected: boolean }[]
    rowsPerPage: number
    currentPage: number
    sortedRows: T_TableRow[]
    paginated: boolean
    totalRowCount: number
    handleSort: (event: React.MouseEvent<unknown>, columnId: string) => void
    handleChangePage: (event: unknown, newPageNumber: number) => void
    handleSelectAll: (event: React.ChangeEvent<HTMLInputElement>) => void
    handleSelectRow: (id: string) => void
    handleChangeRowsPerPage: (event: React.ChangeEvent<HTMLInputElement>) => void
    handleRowClick: (event: React.MouseEvent<unknown>, id: string) => void
    handleToggleCollapse: (id: string) => void
}
