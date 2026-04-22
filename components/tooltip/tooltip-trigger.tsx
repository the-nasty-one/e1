import { Box } from '@mui/material'
import Tooltip, { type TooltipProps } from '@mui/material/Tooltip'
import React from 'react'

type T_TooltipTriggerProps = Omit<TooltipProps, 'title'> & { readonly tooltipContents: React.ReactNode }
export const TooltipTrigger = ({ children, tooltipContents, ...tooltipProps }: T_TooltipTriggerProps) => {
    return (
        <Tooltip title={tooltipContents} {...tooltipProps}>
            <Box>{children}</Box>
        </Tooltip>
    )
}
