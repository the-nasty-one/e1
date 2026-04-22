import { Input } from '@auxidus/components/input/input'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('Input', () => {
    it('renders with default props', () => {
        renderWithTheme(<Input onChange={() => {}} value='' />)
        const input = screen.getByRole('textbox')
        expect(input).toBeInTheDocument()
    })

    it('calls onChange when input value changes', () => {
        const handleChange = vi.fn()
        renderWithTheme(<Input onChange={handleChange} value='' />)
        const input = screen.getByRole('textbox')

        fireEvent.change(input, { target: { value: 'test input' } })
        expect(handleChange).toHaveBeenCalledWith('test input')
    })

    it('displays the correct value', () => {
        renderWithTheme(<Input onChange={() => {}} value='test value' />)
        const input = screen.getByDisplayValue('test value')
        expect(input).toBeInTheDocument()
    })

    it('applies small size by default', () => {
        renderWithTheme(<Input onChange={() => {}} value='' />)
        const input = screen.getByRole('textbox')
        expect(input.closest('.MuiInputBase-root')).toHaveClass('MuiInputBase-sizeSmall')
    })

    it('applies medium size when specified', () => {
        renderWithTheme(<Input onChange={() => {}} size='medium' value='' />)
        const input = screen.getByRole('textbox')
        expect(input.closest('.MuiInputBase-root')).not.toHaveClass('MuiInputBase-sizeSmall')
    })

    it('shows error state when error prop is true', () => {
        renderWithTheme(<Input error onChange={() => {}} value='' />)
        const input = screen.getByRole('textbox')
        expect(input).toHaveAttribute('aria-invalid', 'true')
    })

    it('shows error state when required and value is empty', () => {
        renderWithTheme(<Input onChange={() => {}} required value='' />)
        const input = screen.getByRole('textbox')
        expect(input).toHaveAttribute('aria-invalid', 'true')
    })

    it('does not show error state when required and value is provided', () => {
        renderWithTheme(<Input onChange={() => {}} required value='test' />)
        const input = screen.getByRole('textbox')
        expect(input).not.toHaveAttribute('aria-invalid', 'true')
    })

    it('applies disabled styling when disabled', () => {
        renderWithTheme(<Input disabled onChange={() => {}} value='' />)
        const input = screen.getByRole('textbox')
        expect(input).toBeDisabled()
    })

    it('passes through additional TextField props', () => {
        renderWithTheme(<Input label='Test Label' onChange={() => {}} placeholder='Test placeholder' value='' />)

        expect(screen.getByLabelText('Test Label')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('Test placeholder')).toBeInTheDocument()
    })

    it('applies custom input props through slotProps', () => {
        renderWithTheme(
            <Input
                onChange={() => {}}
                slotProps={{
                    htmlInput: { 'data-testid': 'custom-input' },
                }}
                value=''
            />
        )

        expect(screen.getByTestId('custom-input')).toBeInTheDocument()
    })
})
