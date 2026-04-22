import { IconButton } from '@auxidus/components/icon/icon-button/icon-button'
import { SearchIcon } from '@auxidus/components/icon/icons/search'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('IconButton', () => {
    it('calls onClick when clicked', () => {
        const handleClick = vi.fn()
        renderWithTheme(<IconButton icon={SearchIcon} onClick={handleClick} />)
        const button = document.querySelector('button') as HTMLButtonElement
        fireEvent.click(button)
        expect(handleClick).toHaveBeenCalled()
    })
})
