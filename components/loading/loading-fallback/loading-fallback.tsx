import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import CircularProgress, { type CircularProgressProps } from '@mui/material/CircularProgress'
import { memo, useMemo } from 'react'

type T_LoadingProps = Omit<CircularProgressProps, 'size'> & { readonly size?: 'small' | 'large'; readonly justify?: 'start' | 'center' | 'end' }
export const LoadingFallback = memo(function LoadingFallback({ size = 'large', justify = 'center', ...props }: T_LoadingProps) {
    const updatedSize = useMemo(() => (size === 'small' ? 16 : 32), [size])

    return (
        <Wrapper justify={justify}>
            <CircularProgress size={updatedSize} {...props} />
        </Wrapper>
    )
})

const Wrapper = styled(Box)<{ justify: 'start' | 'center' | 'end' }>`
    width: 100%;
    height: 100%;
    display: flex;
    align-items: center;
    justify-content: ${(props) => props.justify};
`
