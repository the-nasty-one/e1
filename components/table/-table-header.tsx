import Checkbox from '@mui/material/Checkbox'
import TableCell from '@mui/material/TableCell'
import TableHead from '@mui/material/TableHead'
import TableRow from '@mui/material/TableRow'
import TableSortLabel from '@mui/material/TableSortLabel'
import { memo, useContext, useMemo } from 'react'
import { Typography } from '../typography/typography'
import { TableContext } from './-table-context'

const TableHeader = memo(function TableHeader() {
    const { selectableRows, rowStates, columns, handleSelectAll, sortDirection, sortByColumn, handleSort, isCollapsable } = useContext(TableContext)

    const checkboxState: 'indeterminate' | 'checked' | 'unchecked' = useMemo(() => {
        if (rowStates.length === 0) {
            return 'unchecked'
        }

        const updatedCheckboxState = rowStates.reduce(
            (accumulator, row) => {
                if (row.selected && accumulator.allDeselected) accumulator.allDeselected = false

                if (!row.selected && accumulator.allSelected) accumulator.allSelected = false

                return accumulator
            },
            { allDeselected: true, allSelected: true }
        )

        return updatedCheckboxState.allDeselected ? 'unchecked' : updatedCheckboxState.allSelected ? 'checked' : 'indeterminate'
    }, [rowStates])

    const createSortHandler = (property: string) => (event: React.MouseEvent<unknown>) => {
        handleSort(event, property)
    }

    return (
        <TableHead sx={{ height: 'max-content' }}>
            <TableRow>
                {!!selectableRows && (
                    <TableCell padding={'checkbox'}>
                        <Checkbox
                            checked={checkboxState === 'checked'}
                            color='primary'
                            indeterminate={checkboxState === 'indeterminate'}
                            onChange={handleSelectAll}
                            size={'small'}
                        />
                    </TableCell>
                )}

                {columns.map((column) => (
                    <TableCell
                        align={column.numeric ? 'right' : 'left'}
                        key={column.id}
                        sortDirection={sortDirection}
                        sx={{
                            maxWidth: '100%',
                            whiteSpace: 'nowrap',
                            width: column.primaryColumn ? '100%' : 'auto',
                        }}
                    >
                        <TableSortLabel
                            active={sortByColumn === column.id}
                            direction={sortByColumn === column.id ? sortDirection : 'desc'}
                            onClick={createSortHandler(column.id)}
                        >
                            <Typography fontWeight={sortByColumn === column.id ? 500 : 400}>{column.label}</Typography>
                        </TableSortLabel>
                    </TableCell>
                ))}

                {!!isCollapsable && <TableCell />}
            </TableRow>
        </TableHead>
    )
})

export { TableHeader }
