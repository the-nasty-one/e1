import styled from '@emotion/styled'
import Box from '@mui/material/Box'

export const ModalFooter = styled(Box)`
    display: flex;
    justify-content: flex-end;
    column-gap: ${(props) => props.theme.spacing(1)};
    margin-top: ${(props) => props.theme.spacing(2)};
    margin-bottom: ${(props) => props.theme.spacing(2)};
    margin-left: ${(props) => props.theme.spacing(3)};
    margin-right: ${(props) => props.theme.spacing(3)};
`
