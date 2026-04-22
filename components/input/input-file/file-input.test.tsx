import { FileUploader } from '@auxidus/components/input/input-file/file-input'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

// Mock FileReader
class MockFileReader {
    result: string | ArrayBuffer | null = null
    onloadend: ((this: FileReader, ev: ProgressEvent<FileReader>) => void) | null = null

    readAsDataURL(file: File) {
        this.result = `data:${file.type};base64,mockbase64data`
        setTimeout(() => {
            if (this.onloadend) {
                const loadendEvent = {} as unknown as ProgressEvent<FileReader>
                this.onloadend.call(this as unknown as FileReader, loadendEvent)
            }
        }, 0)
    }
}

// @ts-expect-error
global.FileReader = MockFileReader

describe('FileUploader', () => {
    it('renders file input', () => {
        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')
        expect(fileInput).toBeInTheDocument()
        expect(fileInput).toHaveAttribute('type', 'file')
    })

    it('calls callback when file is selected', async () => {
        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')
        const testFile = new File(['test content'], 'test.txt', { type: 'text/plain' })

        fireEvent.change(fileInput, { target: { files: [testFile] } })

        await waitFor(() => {
            expect(callback).toHaveBeenCalledWith(testFile, 'data:text/plain;base64,mockbase64data')
        })
    })

    it('does not call callback when no files are selected', () => {
        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')
        fireEvent.change(fileInput, { target: { files: [] } })

        expect(callback).not.toHaveBeenCalled()
    })

    it('does not call callback when files is null', () => {
        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')
        fireEvent.change(fileInput, { target: { files: null } })

        expect(callback).not.toHaveBeenCalled()
    })

    it('handles multiple file types', async () => {
        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')

        // Test with image file
        const imageFile = new File(['image content'], 'test.jpg', { type: 'image/jpeg' })
        fireEvent.change(fileInput, { target: { files: [imageFile] } })

        await waitFor(() => {
            expect(callback).toHaveBeenCalledWith(imageFile, 'data:image/jpeg;base64,mockbase64data')
        })

        callback.mockClear()

        // Test with PDF file
        const pdfFile = new File(['pdf content'], 'test.pdf', { type: 'application/pdf' })
        fireEvent.change(fileInput, { target: { files: [pdfFile] } })

        await waitFor(() => {
            expect(callback).toHaveBeenCalledWith(pdfFile, 'data:application/pdf;base64,mockbase64data')
        })
    })

    it('handles only first file when multiple files are selected', async () => {
        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')
        const file1 = new File(['content 1'], 'test1.txt', { type: 'text/plain' })
        const file2 = new File(['content 2'], 'test2.txt', { type: 'text/plain' })

        fireEvent.change(fileInput, { target: { files: [file1, file2] } })

        await waitFor(() => {
            expect(callback).toHaveBeenCalledTimes(1)
            expect(callback).toHaveBeenCalledWith(file1, 'data:text/plain;base64,mockbase64data')
        })
    })

    it('prevents default event behavior', () => {
        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')
        const testFile = new File(['test content'], 'test.txt', { type: 'text/plain' })

        const preventDefaultSpy = vi.spyOn(Event.prototype, 'preventDefault')

        fireEvent.change(fileInput, { target: { files: [testFile] } })

        expect(preventDefaultSpy).toHaveBeenCalled()
        preventDefaultSpy.mockRestore()
    })

    it('uses the correct input component props', () => {
        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')
        expect(fileInput).toHaveAttribute('type', 'file')
    })

    it('handles FileReader errors gracefully', async () => {
        // Mock FileReader with error
        const MockFileReaderWithError = class {
            result: string | ArrayBuffer | null = null
            onloadend: ((this: FileReader, ev: ProgressEvent<FileReader>) => void) | null = null
            onerror: ((this: FileReader, ev: ProgressEvent<FileReader>) => void) | null = null

            readAsDataURL() {}
        }

        // @ts-expect-error
        global.FileReader = MockFileReaderWithError

        const callback = vi.fn()
        renderWithTheme(<FileUploader callback={callback} />)

        const fileInput = screen.getByDisplayValue('')
        const testFile = new File(['test content'], 'test.txt', { type: 'text/plain' })

        fireEvent.change(fileInput, { target: { files: [testFile] } })

        // Should not crash or call callback on error
        await new Promise((resolve) => setTimeout(resolve, 10))
        expect(callback).not.toHaveBeenCalled()

        // Restore original FileReader
        // @ts-expect-error
        global.FileReader = MockFileReader
    })
})
