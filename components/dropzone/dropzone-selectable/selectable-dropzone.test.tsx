import { SelectableDropzone } from '@auxidus/components/dropzone/dropzone-selectable/selectable-dropzone'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

class MockFileReader {
    public result: string | ArrayBuffer | null = 'data:mock'
    public onloadend: () => void = () => {}
    public readAsDataURL = vi.fn(() => {
        this.onloadend()
    })
}

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('SelectableDropzone', () => {
    const originalFileReader = global.FileReader as unknown

    beforeAll(() => {
        // @ts-expect-error
        global.FileReader = MockFileReader
    })

    afterAll(() => {
        // @ts-expect-error
        global.FileReader = originalFileReader
    })

    it('invokes callback with selected file and dataURL', () => {
        const handleCallback = vi.fn()
        const { container } = renderWithTheme(<SelectableDropzone callback={handleCallback} />)
        const input = container.querySelector('input[type="file"]') as HTMLInputElement
        const file = new File(['hello'], 'hello.txt', { type: 'text/plain' })
        fireEvent.change(input, { target: { files: [file] } })
        expect(handleCallback).toHaveBeenCalledWith(file, 'data:mock')
    })
})
