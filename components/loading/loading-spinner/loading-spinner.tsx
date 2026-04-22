import CircularProgress, { type CircularProgressProps } from '@mui/material/CircularProgress'
import { useMemo } from 'react'

type T_LoadingSpinnerProps = Omit<CircularProgressProps, 'size'> & { readonly size?: 'small' | 'large' }
export function LoadingSpinner({ size = 'large', ...props }: T_LoadingSpinnerProps) {
    const updatedSize = useMemo(() => (size === 'small' ? 16 : 32), [size])

    return <CircularProgress size={updatedSize} {...props} />
}
