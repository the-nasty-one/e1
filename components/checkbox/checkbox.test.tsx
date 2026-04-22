import { Checkbox } from '@auxidus/components/checkbox/checkbox'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('Checkbox', () => {
    it('invokes onChange with toggled value', () => {
        const handleChange = vi.fn()
        renderWithTheme(<Checkbox onChange={handleChange} />)
        const checkbox = screen.getByRole('checkbox')

        fireEvent.click(checkbox)
        expect(handleChange).toHaveBeenCalledWith(true, expect.any(Object))

        fireEvent.click(checkbox)
        expect(handleChange).toHaveBeenCalledWith(false, expect.any(Object))
    })

    it('renders with default unchecked state', () => {
        renderWithTheme(<Checkbox onChange={() => {}} />)
        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).not.toBeChecked()
    })

    it('renders with checked state when checked prop is true', () => {
        renderWithTheme(<Checkbox checked onChange={() => {}} />)
        const checkbox = screen.getByRole('checkbox')
        expect(checkbox).toBeChecked()
    })

    it('updates checked state when prop changes', async () => {
        const { rerender } = renderWithTheme(<Checkbox checked={false} onChange={() => {}} />)
        const checkbox = screen.getByRole('checkbox')

        expect(checkbox).not.toBeChecked()

        rerender(
            <ThemeProvider theme={createTheme()}>
                <Checkbox checked={true} onChange={() => {}} />
            </ThemeProvider>
        )

        await waitFor(() => {
            expect(checkbox).toBeChecked()
        })
    })

    it('does not trigger onChange when disabled', () => {
        const handleChange = vi.fn()
        renderWithTheme(<Checkbox disabled onChange={handleChange} />)
        const checkbox = screen.getByRole('checkbox')

        fireEvent.click(checkbox)
        expect(handleChange).not.toHaveBeenCalled()
        expect(checkbox).toBeDisabled()
    })

    it('stops event propagation', () => {
        const handleChange = vi.fn()
        const handleDivClick = vi.fn()

        renderWithTheme(
            <div onClick={handleDivClick}>
                <Checkbox onChange={handleChange} />
            </div>
        )

        const checkbox = screen.getByRole('checkbox')
        fireEvent.click(checkbox)

        expect(handleChange).toHaveBeenCalled()
        expect(handleDivClick).not.toHaveBeenCalled()
    })

    it('applies primary color by default', () => {
        renderWithTheme(<Checkbox onChange={() => {}} />)
        const checkbox = screen.getByRole('checkbox')
        expect(checkbox.closest('.MuiCheckbox-root')).toHaveClass('MuiCheckbox-colorPrimary')
    })

    it('applies custom color when specified', () => {
        renderWithTheme(<Checkbox color='secondary' onChange={() => {}} />)
        const checkbox = screen.getByRole('checkbox')
        expect(checkbox.closest('.MuiCheckbox-root')).toHaveClass('MuiCheckbox-colorSecondary')
    })

    it('passes through additional MUI Checkbox props', () => {
        renderWithTheme(<Checkbox indeterminate inputProps={{ 'aria-label': 'Custom checkbox' }} onChange={() => {}} size='small' />)

        const checkbox = screen.getByRole('checkbox')
        expect(checkbox.closest('.MuiCheckbox-root')).toHaveClass('MuiCheckbox-sizeSmall')
        expect(checkbox).toHaveAttribute('aria-label', 'Custom checkbox')
    })

    it('is memoized component', () => {
        const onChange = vi.fn()
        const { rerender } = renderWithTheme(<Checkbox onChange={onChange} />)
        const firstRender = screen.getByRole('checkbox')

        rerender(
            <ThemeProvider theme={createTheme()}>
                <Checkbox onChange={onChange} />
            </ThemeProvider>
        )

        const secondRender = screen.getByRole('checkbox')
        expect(firstRender).toBe(secondRender)
    })

    it('maintains internal state correctly', () => {
        const handleChange = vi.fn()
        renderWithTheme(<Checkbox onChange={handleChange} />)
        const checkbox = screen.getByRole('checkbox')

        // Click to check
        fireEvent.click(checkbox)
        expect(checkbox).toBeChecked()

        // Click to uncheck
        fireEvent.click(checkbox)
        expect(checkbox).not.toBeChecked()
    })

    it('passes event object as second parameter to onChange', () => {
        const handleChange = vi.fn()
        renderWithTheme(<Checkbox onChange={handleChange} />)
        const checkbox = screen.getByRole('checkbox')

        fireEvent.click(checkbox)

        const [, event] = handleChange.mock.calls[0] as [boolean, React.ChangeEvent<HTMLInputElement>]
        expect(event).toBeDefined()
        expect(event.target).toBeDefined()
        expect(event.target.checked).toBe(true)
    })
})
