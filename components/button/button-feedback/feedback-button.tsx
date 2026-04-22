import Button, { type ButtonProps } from '@mui/material/Button'
import type { MouseEventHandler, ReactNode } from 'react'
import { TooltipTrigger } from '../../tooltip/tooltip-trigger'

interface T_FeedbackButtonProps extends ButtonProps {
    readonly children?: ReactNode
    readonly feedbackMessage?: string
    readonly disabled?: boolean
    readonly onClick: MouseEventHandler<HTMLButtonElement> | undefined
}

export function FeedbackButton({ feedbackMessage, disabled, onClick, children, ...buttonProps }: T_FeedbackButtonProps) {
    return (
        <TooltipTrigger arrow placement={'top'} tooltipContents={feedbackMessage}>
            <Button disabled={disabled} onClick={onClick} {...buttonProps}>
                {children}
            </Button>
        </TooltipTrigger>
    )
}
