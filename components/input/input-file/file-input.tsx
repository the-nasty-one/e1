import MuiInput from '@mui/material/Input'
import { useRef } from 'react'

export function FileUploader(props: { readonly callback: (file: File, dataURL?: string | ArrayBuffer | null) => void }) {
    const fileInput = useRef<HTMLInputElement | null>(null)
    const handleUploadDocument = (event: React.ChangeEvent<HTMLInputElement>) => {
        event.preventDefault()
        const files = event.target.files
        if (!files || files.length === 0) {
            return
        }

        const file = files[0]
        if (!file) {
            return
        }
        const reader = new FileReader()
        reader.onloadend = () => {
            const dataURL = reader.result
            if (file && dataURL) {
                props?.callback(file, dataURL)
            }
        }
        reader.readAsDataURL(file)
    }

    return <MuiInput inputRef={fileInput} onChange={handleUploadDocument} type={'file'} />
}
