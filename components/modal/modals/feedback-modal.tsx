import { usePostFeedback } from '@auxidus/services/account/feedback/post-feedback'
import Button from '@mui/material/Button'
import { useEffect, useState } from 'react'
import { Input } from '../../input/input'
import { ModalBody } from '../modal-body'
import { ModalFooter } from '../modal-footer'
import { ModalTitle } from '../modal-title'
import { ModalWrapper } from '../modal-wrapper'

interface T_FeedbackModalProps {
    readonly open: boolean
    readonly onClose: () => void
}

export function FeedbackModal({ open, onClose }: T_FeedbackModalProps) {
    const [userFeedback, setUserFeedback] = useState('')
    const { mutate: submitFeedback } = usePostFeedback()

    const handleConfirm = () => {
        submitFeedback({ feedback: userFeedback })
        onClose()
    }

    useEffect(() => {
        if (!open) setUserFeedback('')
    }, [open])

    return (
        <ModalWrapper onClose={onClose} open={open}>
            <ModalTitle closeModal={onClose}>Submit Feedback</ModalTitle>
            <ModalBody sx={{ width: '300px' }}>
                <Input
                    fullWidth
                    maxRows={5}
                    minRows={3}
                    multiline={true}
                    onChange={setUserFeedback}
                    placeholder={'Share your thoughts or let us know about any issues you encounter.'}
                    value={userFeedback}
                />
            </ModalBody>
            <ModalFooter>
                <Button onClick={onClose}>Cancel</Button>
                <Button onClick={handleConfirm}>Confirm</Button>
            </ModalFooter>
        </ModalWrapper>
    )
}
