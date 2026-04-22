import { Pagination } from '@auxidus/components/pagination/pagination'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('Pagination', () => {
    it('calls onChange with selected page number', () => {
        const handleChange = vi.fn()
        renderWithTheme(<Pagination count={3} onChange={handleChange} page={1} />)
        const page2Button = document.querySelector('button[aria-label="Go to page 2"]') as HTMLButtonElement
        fireEvent.click(page2Button)
        expect(handleChange).toHaveBeenCalledWith(2)
    })
})
