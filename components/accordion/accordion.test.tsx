import { Accordion } from '@auxidus/components/accordion/accordion'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen } from '@testing-library/react'
import type React from 'react'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('Accordion', () => {
    it('toggles content visibility when header clicked', () => {
        renderWithTheme(
            <Accordion collapsedSection='Header'>
                <div data-testid='content'>Content</div>
            </Accordion>
        )

        const headerButton = screen.getByRole('button', { name: 'Header' })
        expect(headerButton).toHaveAttribute('aria-expanded', 'false')

        fireEvent.click(headerButton)
        expect(headerButton).toHaveAttribute('aria-expanded', 'true')
    })
})
