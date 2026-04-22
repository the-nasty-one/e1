import styled from '@emotion/styled'
import Box, { type BoxProps } from '@mui/material/Box'

export default function TooltipWrapper({ children, ...props }: BoxProps) {
    return <StyledTooltipWrapper {...props}>{children}</StyledTooltipWrapper>
}

const StyledTooltipWrapper = styled(Box)`
    display: flex;
    flex-direction: column;
    row-gap: ${(props) => props.theme.spacing(1)};
    padding: ${(props) => `${props.theme.spacing(1)} ${props.theme.spacing(1)}`};
    overflow: hidden;
`
