import { useCallback, useEffect, useMemo, useState } from 'react'
import type { T_TableMuiProps, T_TableRow } from '../../types/deprecated/components'
import { TableBody } from './-table-body'
import { T_TableContext, TableContext } from './-table-context'

export const TableContextProvider = (props: T_TableMuiProps) => {
    // Memoize the primaryColumnId calculation to prevent recalculation
    const primaryColumnId = useMemo(() => {
        const primaryCol = props.columns[props.columns.findIndex((col) => col.isSortDefault ?? col.primaryColumn)] ?? props.columns[0]
        return primaryCol?.id ?? ''
    }, [props.columns])

    const [sortDirection, setSortDirection] = useState<'asc' | 'desc'>('desc')
    const [sortByColumn, setSortByColumn] = useState<string>(primaryColumnId)
    const [rowStates, setRowStates] = useState<{ id: string; collapsed: boolean; selected: boolean }[]>([])
    const [rowsPerPage, setRowsPerPage] = useState<number>(3)
    const [currentPage, setCurrentPage] = useState<number>(0)

    // Ensures consistent table size regardless of how many items are displayed.
    const emptyRows: number = useMemo(
        () => (props.paginated ? (currentPage > 0 ? Math.max(0, (1 + currentPage) * rowsPerPage - props.rows.length) : 0) : 0),
        [currentPage, rowsPerPage, props.rows.length, props.paginated]
    )

    // Memoize the sort function to prevent recreation on each render
    const sortFunction = useCallback(
        (a: T_TableRow, b: T_TableRow) => {
            const aCol = a.columns.length > 0 && a.columns[a.columns.findIndex((column) => column.id === sortByColumn)]
            const bCol = b.columns.length > 0 && b.columns[b.columns.findIndex((column) => column.id === sortByColumn)]
            const aValue = (aCol ? (aCol.numeric ? Number(aCol.value) : aCol.value) : -1) as unknown
            const bValue = (bCol ? (bCol.numeric ? Number(bCol.value) : bCol.value) : -1) as unknown

            return String(aValue) > String(bValue) ? (sortDirection === 'asc' ? -1 : 1) : sortDirection === 'asc' ? 1 : -1
        },
        [sortByColumn, sortDirection]
    )

    const sortedRows: T_TableRow[] = useMemo(() => {
        // Create a new array to avoid mutating props
        const sortedArray = [...props.rows].sort(sortFunction)

        // If pagination is applied, return array partial, otherwise return the full sorted array
        // Note: props?.paginated is an optional bool. !props?.paginated would cause pagination to be the default behavior,
        //       so we specify props?.paginated === false.
        return props.paginated === false ? sortedArray : sortedArray.slice(currentPage * rowsPerPage, currentPage * rowsPerPage + rowsPerPage)
    }, [props.rows, sortFunction, currentPage, rowsPerPage, props.paginated])

    useEffect(() => {
        if (props.rows.length === 0) {
            if (rowStates.length > 0) {
                setRowStates([])
            }
            return
        }

        // Use memoization to prevent rebuilding the entire array if nothing changed
        const updatedRows = props.rows.map((row) => {
            const existingRow = rowStates.find((existing) => existing.id === row.id)
            return (
                existingRow ?? {
                    collapsed: true,
                    id: row.id,
                    selected: false,
                }
            )
        })

        // Only update state if there's an actual change
        // Replace JSON.stringify with a more efficient comparison for large datasets
        if (
            updatedRows.length !== rowStates.length ||
            updatedRows.some(
                (row, index) =>
                    !rowStates[index] || row.id !== rowStates[index].id || row.collapsed !== rowStates[index].collapsed || row.selected !== rowStates[index].selected
            )
        ) {
            setRowStates(updatedRows)
        }
    }, [props.rows, rowStates])

    const handleChangePage = useCallback((_: unknown, newPageNumber: number) => {
        setCurrentPage(newPageNumber)
    }, [])

    const handleSort = useCallback(
        (_: React.MouseEvent<unknown>, columnId: string) => {
            const isDescending = sortByColumn === columnId && sortDirection === 'desc'
            setSortDirection(isDescending ? 'asc' : 'desc')
            setSortByColumn(columnId)
        },
        [sortByColumn, sortDirection]
    )

    const handleSelectAll = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setRowStates((prev) =>
            prev.map((row) => ({
                ...row,
                selected: event.target.checked,
            }))
        )
    }, [])

    const handleSelectRow = useCallback(
        (id: string) => {
            setRowStates((prev) =>
                prev.map((row) => ({
                    ...row,
                    selected: row.id === id ? !row.selected : props.multiSelect ? row.selected : false,
                }))
            )
        },
        [props.multiSelect]
    )

    const handleToggleCollapse = useCallback(
        (id: string) => {
            setRowStates((prev) =>
                prev.map((row) => ({
                    ...row,
                    collapsed: row.id === id ? !row.collapsed : props.multiExpand ? row.collapsed : true,
                }))
            )
        },
        [props.multiExpand]
    )

    const handleChangeRowsPerPage = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
        setRowsPerPage(Number.parseInt(event.target.value, 10))
        setCurrentPage(0)
    }, [])

    const handleRowClick = useCallback(
        (event: React.MouseEvent<unknown>, id: string) => {
            event.stopPropagation()

            const _defaultRowAction = (props.defaultRowAction ?? props.isCollapsible) ? 'collapse' : props.selectableRows ? 'select' : undefined

            if (!_defaultRowAction) {
                return
            }
            if (_defaultRowAction === 'collapse') {
                handleToggleCollapse(id)
            } else {
                handleSelectRow(id)
            }
        },
        [handleSelectRow, handleToggleCollapse, props.defaultRowAction, props.isCollapsible, props.selectableRows]
    )

    // Memoize the TableAPI object to prevent unnecessary re-renders of children
    const TableAPI: T_TableContext = useMemo(
        () => ({
            columns: props.columns,
            currentPage,
            defaultRowAction: props.defaultRowAction ?? 'select',
            dense: props.dense ?? false,
            emptyRows,
            handleChangePage,
            handleChangeRowsPerPage,
            handleRowClick,
            handleSelectAll,
            handleSelectRow,
            handleSort,
            handleToggleCollapse,
            hasSearchBar: props.hasSearchBar ?? false,
            hasSearchBarWithFilters: props.hasSearchBarWithFilters ?? false,
            hideHeader: props.hideHeader ?? false,
            isCollapsable: props.isCollapsible ?? false,
            multiExpand: props.multiExpand ?? true,
            multiSelect: props.multiSelect ?? true,
            paginated: props.paginated ?? true,
            rowStates,
            rowsPerPage,
            searchValue: props.searchValue ?? '',
            selectableRows: props.selectableRows ?? false,
            selectedRowActions: props.selectedRowActions ?? [],
            setSearchValue: props.setSearchValue ?? (() => {}),
            filterMenu: props.filterMenu ?? (() => <></>),
            activeFiltersCount: props.activeFiltersCount ?? 0,
            sortByColumn,
            sortDirection,
            sortedRows,
            tableActions: props.tableActions ?? [],
            title: props.title,
            totalRowCount: props.rows.length,
        }),
        [
            emptyRows,
            sortDirection,
            props.tableActions,
            sortByColumn,
            props.title,
            rowStates,
            rowsPerPage,
            currentPage,
            sortedRows,
            props.rows.length,
            props.hideHeader,
            props.columns,
            props.isCollapsible,
            props.paginated,
            props.selectableRows,
            props.defaultRowAction,
            props.dense,
            props.selectedRowActions,
            props.multiExpand,
            props.multiSelect,
            props.hasSearchBar,
            props.hasSearchBarWithFilters,
            props.searchValue,
            props.setSearchValue,
            props.filterMenu,
            props.activeFiltersCount,
            handleRowClick,
            handleSelectRow,
            handleSort,
            handleToggleCollapse,
            handleSelectAll,
            handleChangePage,
            handleChangeRowsPerPage,
        ]
    )

    return (
        <TableContext.Provider value={TableAPI}>
            <TableBody />
        </TableContext.Provider>
    )
}
