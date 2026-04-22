import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import Dialog, { type DialogProps } from '@mui/material/Dialog'
import { memo } from 'react'

type T_ModalWrapper = Omit<DialogProps, 'onClose'> & {
    readonly onClose?: () => void
}
export const ModalWrapper = memo(function RenderModal({ children, open, onClose, ...props }: T_ModalWrapper) {
    return (
        <StyledModal {...props} onClose={onClose} open={open}>
            <Box sx={{ overflow: 'auto', width: '100%' }}>{children}</Box>
        </StyledModal>
    )
})

const StyledModal = styled(Dialog)`
    margin: auto;
    width: 100%;
    overflow: hidden;
    border-radius: ${({ theme }) => theme.shape.borderRadius};
`
