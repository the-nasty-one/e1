import { PhoneNumberInput } from '@auxidus/components/input/input-phone/phone-input'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('PhoneNumberInput', () => {
    it('renders with default props', () => {
        renderWithTheme(<PhoneNumberInput />)
        const input = screen.getByRole('textbox')
        expect(input).toBeInTheDocument()
        expect(input).toHaveAttribute('type', 'tel')
        expect(input).toHaveAttribute('placeholder', 'Phone number')
    })

    it('formats US phone numbers correctly', () => {
        const onChange = vi.fn()
        renderWithTheme(<PhoneNumberInput onChange={onChange} />)

        const input = screen.getByRole('textbox')
        fireEvent.change(input, { target: { value: '1234567890' } })

        expect(onChange).toHaveBeenCalledWith('(123) 456-7890')
        expect(input).toHaveValue('(123) 456-7890')
    })

    it('handles partial phone number input', () => {
        const onChange = vi.fn()
        renderWithTheme(<PhoneNumberInput onChange={onChange} />)

        const input = screen.getByRole('textbox')
        fireEvent.change(input, { target: { value: '123456' } })

        expect(onChange).toHaveBeenCalledWith('123456')
        expect(input).toHaveValue('123456')
    })

    it('allows international phone numbers', () => {
        const onChange = vi.fn()
        renderWithTheme(<PhoneNumberInput onChange={onChange} />)

        const input = screen.getByRole('textbox')
        fireEvent.change(input, { target: { value: '+44 20 7946 0958' } })

        expect(onChange).toHaveBeenCalledWith('+44 20 7946 0958')
        expect(input).toHaveValue('+44 20 7946 0958')
    })

    it('validates phone numbers and shows error for invalid numbers', () => {
        renderWithTheme(<PhoneNumberInput />)

        const input = screen.getByRole('textbox')
        fireEvent.change(input, { target: { value: '123' } })

        expect(screen.getByText('Invalid phone number')).toBeInTheDocument()
    })

    it('does not show error for empty value', () => {
        renderWithTheme(<PhoneNumberInput />)

        const input = screen.getByRole('textbox')
        fireEvent.change(input, { target: { value: '' } })

        expect(screen.queryByText('Invalid phone number')).not.toBeInTheDocument()
    })

    it('uses custom placeholder when provided', () => {
        renderWithTheme(<PhoneNumberInput placeholder='Enter your phone' />)

        const input = screen.getByRole('textbox')
        expect(input).toHaveAttribute('placeholder', 'Enter your phone')
    })

    it('displays custom helper text when no error', () => {
        renderWithTheme(<PhoneNumberInput helperText='Include country code for international numbers' />)

        expect(screen.getByText('Include country code for international numbers')).toBeInTheDocument()
    })

    it('overrides helper text with error message when invalid', () => {
        renderWithTheme(<PhoneNumberInput helperText='Custom help text' />)

        const input = screen.getByRole('textbox')
        fireEvent.change(input, { target: { value: '123' } })

        expect(screen.getByText('Invalid phone number')).toBeInTheDocument()
        expect(screen.queryByText('Custom help text')).not.toBeInTheDocument()
    })

    it('handles external error prop', () => {
        renderWithTheme(<PhoneNumberInput error helperText='External error message' />)

        expect(screen.getByText('External error message')).toBeInTheDocument()
    })

    it('updates when value prop changes', () => {
        const { rerender } = renderWithTheme(<PhoneNumberInput value='1234567890' />)

        const input = screen.getByRole('textbox')
        expect(input).toHaveValue('1234567890')

        rerender(
            <ThemeProvider theme={createTheme()}>
                <PhoneNumberInput value='0987654321' />
            </ThemeProvider>
        )

        expect(input).toHaveValue('0987654321')
    })

    it('has correct input attributes for phone input', () => {
        renderWithTheme(<PhoneNumberInput />)

        const input = screen.getByRole('textbox')
        expect(input).toHaveAttribute('type', 'tel')
        expect(input).toHaveAttribute('autocomplete', 'tel')
        expect(input).toHaveAttribute('inputmode', 'tel')
    })

    it('merges custom inputProps with default ones', () => {
        renderWithTheme(
            <PhoneNumberInput
                inputProps={{
                    'aria-label': 'Custom phone input',
                    maxLength: 20,
                }}
            />
        )

        const input = screen.getByRole('textbox')
        expect(input).toHaveAttribute('aria-label', 'Custom phone input')
        expect(input).toHaveAttribute('maxlength', '20')
        expect(input).toHaveAttribute('autocomplete', 'tel')
    })

    it('handles special characters in phone numbers', () => {
        const onChange = vi.fn()
        renderWithTheme(<PhoneNumberInput onChange={onChange} />)

        const input = screen.getByRole('textbox')
        fireEvent.change(input, { target: { value: '(123) 456-7890' } })

        expect(onChange).toHaveBeenCalledWith('(123) 456-7890')
    })

    it('validates phone numbers with various formats', () => {
        const validNumbers = ['(123) 456-7890', '+1 123 456 7890', '123-456-7890', '1234567890', '+44 20 7946 0958']

        validNumbers.forEach((number) => {
            const { unmount } = renderWithTheme(<PhoneNumberInput value={number} />)
            expect(screen.queryByText('Invalid phone number')).not.toBeInTheDocument()
            unmount()
        })
    })

    it('rejects invalid phone numbers', () => {
        const invalidNumbers = ['123', 'abc', '12-34', '++123']

        invalidNumbers.forEach((number) => {
            const { unmount } = renderWithTheme(<PhoneNumberInput />)
            const input = screen.getByRole('textbox')
            fireEvent.change(input, { target: { value: number } })
            expect(screen.getByText('Invalid phone number')).toBeInTheDocument()
            unmount()
        })
    })

    it('is memoized component', () => {
        const onChange = vi.fn()
        const { rerender } = renderWithTheme(<PhoneNumberInput onChange={onChange} value='1234567890' />)

        const firstRender = screen.getByRole('textbox')

        rerender(
            <ThemeProvider theme={createTheme()}>
                <PhoneNumberInput onChange={onChange} value='1234567890' />
            </ThemeProvider>
        )

        const secondRender = screen.getByRole('textbox')
        expect(firstRender).toBe(secondRender)
    })

    it('passes through additional TextField props', () => {
        renderWithTheme(<PhoneNumberInput label='Phone Number' required fullWidth variant='outlined' />)

        expect(screen.getByLabelText('Phone Number *')).toBeInTheDocument()
    })
})
