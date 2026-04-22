import styled from '@emotion/styled'
import type { MouseEvent } from 'react'

export const ClickHandlerSpan = styled.span<{
    onClick?: (event: React.MouseEvent<HTMLSpanElement, MouseEvent>) => void
}>`
    /* color: ${(props) => (props.onClick === undefined ? 'inherit' : 'blue')}; */
    cursor: ${(props) => (props.onClick === undefined ? 'initial' : 'pointer')};
`
