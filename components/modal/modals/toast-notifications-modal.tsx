import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { toastStoreActions, useToasts } from '../../../stores/toast-store'
import { IconButton } from '../../icon/icon-button/icon-button'
import { ErrorStatusIcon } from '../../icon/icons/error-status'
import { InfoStatusIcon } from '../../icon/icons/info-status'
import { SuccessStatusIcon } from '../../icon/icons/success-status'
import { WarningStatusIcon } from '../../icon/icons/warning-status'
import { Typography } from '../../typography/typography'
import { ModalBody } from '../modal-body'
import { ModalFooter } from '../modal-footer'
import { ModalTitle } from '../modal-title'
import { ModalWrapper } from '../modal-wrapper'

interface T_ToastNotificationsModalProps {
    readonly open: boolean
    readonly onClose: () => void
}

export function ToastNotificationsModal({ open, onClose }: T_ToastNotificationsModalProps) {
    const toasts = useToasts()
    const disableClear = toasts.length === 0

    return (
        <ModalWrapper onClose={onClose} open={open}>
            <ModalTitle closeModal={onClose}>Notifications</ModalTitle>
            <ModalBody sx={{ maxHeight: '300px', overflowY: 'auto', width: '350px' }}>
                {disableClear ? (
                    <Typography>No notifications to display.</Typography>
                ) : (
                    toasts.map((toast) => (
                        <NotificationRow key={toast.id}>
                            <IconButton
                                icon={
                                    toast.type === 'success'
                                        ? SuccessStatusIcon
                                        : toast.type === 'error'
                                          ? ErrorStatusIcon
                                          : toast.type === 'warning'
                                            ? WarningStatusIcon
                                            : InfoStatusIcon
                                }
                            />
                            <Typography ellipseText={false}>{toast.message}</Typography>
                        </NotificationRow>
                    ))
                )}
            </ModalBody>
            <ModalFooter>
                <Button color={'error'} disabled={disableClear} disableElevation onClick={() => toastStoreActions.clearToasts()} variant={disableClear ? 'text' : 'contained'}>
                    Clear
                </Button>
                <Button onClick={onClose}>Close</Button>
            </ModalFooter>
        </ModalWrapper>
    )
}

const NotificationRow = styled(Box)`
  display: grid;
  grid-template-columns: auto 1fr;
  column-gap: ${(props) => props.theme.spacing(2)};
`
