import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import { type SxProps } from '@mui/material/styles'
import { IconButton } from '../icon/icon-button/icon-button'
import { CloseIcon } from '../icon/icons/close'

export function ModalTitle({
    children = '',
    closeModal = () => {},
    dividerDeletion = false,
    ...props
}: React.PropsWithChildren<{ closeModal?: () => void; dividerDeletion?: boolean; sx?: SxProps }>) {
    return (
        <ModalTitleWrapper>
            <ModalTitleContainer sx={{ mb: dividerDeletion ? 3 : 'none', mr: 2, mt: 2, mx: 3, ...props.sx }}>
                <Box>{children}</Box>
                <IconButton color={'common.black'} icon={CloseIcon} onClick={closeModal} size={'medium'} />
            </ModalTitleContainer>

            {!dividerDeletion ? <Divider flexItem sx={{ mb: 3 }} /> : null}
        </ModalTitleWrapper>
    )
}

const ModalTitleContainer = styled(Box)`
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
    column-gap: ${({ theme }) => theme.spacing(6)};
`
const ModalTitleWrapper = styled(Box)`
    display: flex;
    flex-direction: column;
    row-gap: ${({ theme }) => theme.spacing(1)};
`
