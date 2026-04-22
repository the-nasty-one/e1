import { TextField, type TextFieldProps } from '@mui/material'
import React from 'react'

interface T_PhoneNumberInputProps extends Omit<TextFieldProps, 'onChange' | 'value'> {
    readonly value?: string
    readonly onChange?: (value: string) => void
}

/**
 * Validates a phone number string
 * @param phone - The phone number string to validate
 * @returns boolean indicating if the phone number is valid
 */
const validatePhoneNumber = (phone: string): boolean => {
    if (!phone) return true
    // Basic phone number validation - allows for international formats
    const phoneRegex = /^\+?[\d\s-()]{10,}$/
    return phoneRegex.test(phone)
}

/**
 * Formats a phone number string
 * @param phone - The phone number string to format
 * @returns Formatted phone number string
 */
const formatPhoneNumber = (phone: string): string => {
    // Remove all non-digit characters
    const cleaned = phone.replace(/\D/g, '')

    // Format as (XXX) XXX-XXXX for US numbers
    if (cleaned.length === 10) {
        return `(${cleaned.slice(0, 3)}) ${cleaned.slice(3, 6)}-${cleaned.slice(6)}`
    }

    return phone
}

/**
 * A memoized phone number input component that validates and formats phone numbers
 */
export const PhoneNumberInput: React.FC<T_PhoneNumberInputProps> = React.memo(
    ({ value = '', onChange, placeholder = 'Phone number', error = false, helperText = '', ...textFieldProps }) => {
        // Local state for formatted value and validation
        const [localValue, setLocalValue] = React.useState(value)
        const [isValid, setIsValid] = React.useState(true)

        React.useEffect(() => {
            setLocalValue(value)
        }, [value])

        const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
            const newValue = e.target.value
            const formattedValue = formatPhoneNumber(newValue)
            setLocalValue(formattedValue)

            const valid = validatePhoneNumber(formattedValue)
            setIsValid(valid)
            onChange?.(formattedValue)
        }

        return (
            <TextField
                {...textFieldProps}
                error={error || !isValid}
                fullWidth
                helperText={error ? helperText : !isValid ? 'Invalid phone number' : helperText}
                inputProps={{
                    autoComplete: 'tel',
                    inputMode: 'tel',
                    ...textFieldProps.inputProps,
                }}
                onChange={handleChange}
                placeholder={placeholder}
                type='tel'
                value={localValue}
                variant='outlined'
            />
        )
    }
)

// Add display name for debugging purposes
PhoneNumberInput.displayName = 'PhoneNumberInput'
