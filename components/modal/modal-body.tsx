import styled from '@emotion/styled'
import Box from '@mui/material/Box'

export const ModalBody = styled(Box)`
    position: relative;
    flex: 1;
    margin-left: ${(props) => props.theme.spacing(3)};
    margin-right: ${(props) => props.theme.spacing(3)};
`
