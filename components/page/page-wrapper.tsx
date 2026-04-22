import { useViewport } from '@auxidus/hooks/use-viewport'
import styled from '@emotion/styled'
import Box, { type BoxProps } from '@mui/material/Box'
import { memo } from 'react'

export type T_PageWrapperProps = React.PropsWithChildren<BoxProps & { variant: 'responsive' | 'static' }>
export default memo(function PageWrapper({ children, ...props }: T_PageWrapperProps) {
    const { isMobile } = useViewport()
    return (
        <StyledBox isMobile={isMobile} {...props}>
            {children}
        </StyledBox>
    )
})

const StyledBox = styled(Box)<{
    variant: 'responsive' | 'static'
    isMobile: boolean
}>`
  height: 100%;
  width: 100%;
  overflow: hidden;
  position: relative;
  display: grid;

  grid-template-columns: ${(props) => (!props.isMobile && props.variant === 'responsive' ? 'auto 1fr' : 'auto')};
  grid-template-rows: ${(props) => (props.variant === 'static' || props.isMobile ? 'auto' : '1fr')};
`
