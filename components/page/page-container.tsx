import styled from '@emotion/styled'
import Container, { type ContainerProps } from '@mui/material/Container'
import { memo } from 'react'
import { useViewport } from '../../hooks/use-viewport'

export type T_PageWrapperProps = React.PropsWithChildren<ContainerProps & { variant: 'responsive' | 'static' }>
export const PageContainer = memo(function PageContainer({ children, ...props }: T_PageWrapperProps) {
    const { isMobile } = useViewport()
    return (
        <StyledContainer isMobile={isMobile} {...props}>
            {children}
        </StyledContainer>
    )
})

const StyledContainer = styled(Container)<{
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
