import { memo } from 'react'
import type { T_TableMuiProps } from '../../types/deprecated/components'
import { TableContextProvider } from './-table-provider'

export default memo(function Table(props: T_TableMuiProps) {
    return <TableContextProvider {...props} />
})
