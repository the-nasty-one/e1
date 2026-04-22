import styled from '@emotion/styled'
import { Button } from '@mui/material'
import { useRef } from 'react'

export function FilePicker(props: { readonly callback: (file: File, dataURL?: string | ArrayBuffer | null) => void }) {
    const fileInput = useRef<HTMLInputElement | null>(null)

    const handleChooseFile = () => {
        fileInput.current?.click()
    }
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

    return (
        <UploaderWrapper>
            <StyledInput onChange={handleUploadDocument} ref={fileInput} type='file' />
            <DradAndDropButtonContainer>
                <Button onClick={handleChooseFile} />
            </DradAndDropButtonContainer>
        </UploaderWrapper>
    )
}

const UploaderWrapper = styled.div`
  position: relative;
  padding: 0px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border-style: dotted;
  border-radius: 10px;
  border-color: ${(props) => props.theme.palette.grey[800]};
  background-color: ${(props) => props.theme.palette.grey[100]};
  min-width: 280px;
  min-height: 130px;
`
const StyledInput = styled('input')`
  position: relative;
  text-align: right;
  opacity: 0;
  z-index: 2;
  cursor: pointer;
  height: 130px;
  width: 280px;
`
const DradAndDropButtonContainer = styled.div`
  position: absolute;
  top: 0px;
  left: 0px;
  width: 100%;
  height: 100%;
  z-index: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`
