import MuiButton, { type ButtonProps as MuiButtonProps } from '@mui/material/Button'
import type { ReactNode } from 'react'

export interface ButtonProps extends MuiButtonProps {
    children?: ReactNode
    variant?: 'text' | 'outlined' | 'contained'
    size?: 'small' | 'medium' | 'large'
    color?: 'inherit' | 'primary' | 'secondary' | 'success' | 'error' | 'info' | 'warning'
    fullWidth?: boolean
    disabled?: boolean
    disableElevation?: boolean
    disableRipple?: boolean
    startIcon?: ReactNode
    endIcon?: ReactNode
}

export function Button({
    children,
    variant = 'contained',
    size = 'medium',
    color = 'primary',
    fullWidth = false,
    disabled = false,
    disableElevation = false,
    disableRipple = false,
    startIcon,
    endIcon,
    ...props
}: ButtonProps) {
    return (
        <MuiButton
            variant={variant}
            size={size}
            color={color}
            fullWidth={fullWidth}
            disabled={disabled}
            disableElevation={disableElevation}
            disableRipple={disableRipple}
            startIcon={startIcon}
            endIcon={endIcon}
            {...props}
        >
            {children}
        </MuiButton>
    )
}
