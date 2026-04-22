import { Switch } from '@auxidus/components/switch/switch'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('Switch', () => {
    it('invokes onChange with toggled state', () => {
        const handleChange = vi.fn()
        renderWithTheme(<Switch onChange={handleChange} />)
        const input = document.querySelector('input[type="checkbox"]') as HTMLInputElement
        fireEvent.click(input)
        expect(handleChange).toHaveBeenCalledWith(true)
    })
})
