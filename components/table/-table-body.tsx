import { CollapsedIcon } from '@auxidus/components/icon/icons/collapsed'
import { ExpandedIcon } from '@auxidus/components/icon/icons/expanded'
import Divider from '@mui/material/Divider'
import Paper from '@mui/material/Paper'
import Table from '@mui/material/Table'
import MuiTableBody from '@mui/material/TableBody'
import TableCell from '@mui/material/TableCell'
import TableContainer from '@mui/material/TableContainer'
import TablePagination from '@mui/material/TablePagination'
import TableRow from '@mui/material/TableRow'
import { Fragment, memo, type ReactNode, useContext, useMemo } from 'react'
import { Checkbox } from '../checkbox/checkbox'
import { Typography } from '../typography/typography'
import { TableActionsToolbar } from './-table-actions-toolbar'
import { TableContext } from './-table-context'
import { TableHeader } from './-table-header'
import { ClickHandlerSpan } from './css'

const TableBody = memo(function TableBody() {
    const {
        sortedRows,
        currentPage,
        paginated,
        dense,
        hideHeader,
        totalRowCount,
        multiExpand,
        handleChangePage,
        handleChangeRowsPerPage,
        rowsPerPage,
        isCollapsable,
        selectableRows,
        handleSelectRow,
        rowStates,
        columns,
        handleRowClick,
    } = useContext(TableContext)

    const statefulTableRows = useMemo(
        () =>
            sortedRows.map((row) => {
                const rowState = rowStates.find((state) => state.id === row.id)
                return { ...row, ...rowState }
            }),
        [sortedRows, rowStates]
    )

    return (
        <Paper sx={{ display: 'grid', gridTemplateRows: 'auto 1fr auto auto' }} variant={'outlined'}>
            {!hideHeader && <TableActionsToolbar />}

            <TableContainer>
                <Table size={dense ? 'small' : 'medium'}>
                    <TableHeader />
                    <MuiTableBody sx={{ flex: 1 }}>
                        {statefulTableRows.map((row) => {
                            const isSelected: boolean = row.selected || (!multiExpand && row.collapsed === false)
                            const isExpanded: boolean = row.collapsed === undefined ? false : !row.collapsed
                            const interactive: boolean = selectableRows || isCollapsable
                            const totalCellCount: number = columns.length + (selectableRows ? 1 : 0) + (isCollapsable ? 1 : 0)
                            const primaryColIndex: number = columns.findIndex((col) => col.primaryColumn)

                            return (
                                <Fragment key={row.id}>
                                    <TableRow
                                        hover={interactive ? !isSelected : undefined}
                                        key={`${row.id}-collapsed`}
                                        onClick={(event: React.MouseEvent<unknown>) => {
                                            handleRowClick(event, row.id)
                                        }}
                                        role={selectableRows ? 'checkbox' : 'presentation'}
                                        selected={false}
                                        sx={{
                                            '& > *': {
                                                borderBottom: isExpanded ? 'none' : 'initial',
                                            },
                                            cursor: interactive ? 'pointer' : 'initial',
                                        }}
                                    >
                                        {!!selectableRows && (
                                            <TableCell
                                                onClick={(e) => {
                                                    e.stopPropagation()
                                                }}
                                                padding='checkbox'
                                            >
                                                <Checkbox
                                                    checked={row.selected}
                                                    onChange={() => {
                                                        handleSelectRow(row.id)
                                                    }}
                                                />
                                            </TableCell>
                                        )}

                                        {row.columns.map((column) => (
                                            <TableCell
                                                align={columns[columns.findIndex((c) => c.id === column.id)]?.numeric ? 'right' : 'left'}
                                                key={column.id}
                                                style={{
                                                    width: columns[columns.findIndex((c) => c.id === column.id)]?.columnWidth ?? 'inherit',
                                                }}
                                            >
                                                <ClickHandlerSpan
                                                    onClick={
                                                        column.onClick
                                                            ? (e) => {
                                                                  e.stopPropagation()
                                                                  column.onClick?.()
                                                              }
                                                            : () => {}
                                                    }
                                                >
                                                    <Typography>{column.value as ReactNode}</Typography>
                                                </ClickHandlerSpan>
                                            </TableCell>
                                        ))}

                                        {!!isCollapsable && <TableCell padding='checkbox'>{row.collapsed ? <CollapsedIcon /> : <ExpandedIcon />}</TableCell>}
                                    </TableRow>

                                    {!!isCollapsable && !!isExpanded && (
                                        <TableRow key={`${row.id}-expanded`} selected={false}>
                                            {!!selectableRows && <TableCell />}
                                            {row.columns.map((_, i) =>
                                                i < primaryColIndex ? (
                                                    <TableCell key={`${i.toString()}-${row.id}`} />
                                                ) : (
                                                    i === primaryColIndex && (
                                                        <TableCell
                                                            colSpan={totalCellCount - primaryColIndex - (selectableRows ? 1 : 0) - 1}
                                                            key={`${i.toString()}-${row.id}`}
                                                            style={{
                                                                overflowX: 'hidden',
                                                                overflowY: 'auto',
                                                                paddingBottom: 0,
                                                                paddingTop: 0,
                                                            }}
                                                        >
                                                            <div
                                                                style={{
                                                                    width: '100%',
                                                                }}
                                                            >
                                                                {typeof row.children === 'string' || typeof row.children === 'number' ? (
                                                                    <Typography>{row.children}</Typography>
                                                                ) : (
                                                                    row.children
                                                                )}
                                                            </div>
                                                        </TableCell>
                                                    )
                                                )
                                            )}
                                            <TableCell />
                                        </TableRow>
                                    )}
                                </Fragment>
                            )
                        })}
                    </MuiTableBody>
                </Table>
            </TableContainer>

            {!!paginated && (
                <>
                    <Divider flexItem />
                    <TablePagination
                        component='div'
                        count={totalRowCount}
                        onPageChange={handleChangePage}
                        onRowsPerPageChange={handleChangeRowsPerPage}
                        page={currentPage}
                        rowsPerPage={rowsPerPage}
                        rowsPerPageOptions={[3, 5, 10, 25]}
                    />
                </>
            )}
        </Paper>
    )
})

export { TableBody }
