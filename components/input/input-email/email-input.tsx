import { TextField, type TextFieldProps } from '@mui/material'
import React from 'react'

interface T_EmailInputProps extends Omit<TextFieldProps, 'onChange' | 'value'> {
    readonly value?: string
    readonly onChange?: (value: string) => void
    readonly placeholder?: string
    readonly error?: boolean
    readonly helperText?: string
}

/**
 * Validates an email address using a regular expression
 * @param email - The email address to validate
 * @returns boolean indicating if the email address is valid
 */
const validateEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
}

/**
 * A memoized email input component that validates email addresses
 */
export const EmailInput: React.FC<T_EmailInputProps> = React.memo(({ value = '', onChange, placeholder = 'Email', error = false, helperText = '', ...textFieldProps }) => {
    // Local state for validation
    const [isValid, setIsValid] = React.useState(true)

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value
        const valid = validateEmail(newValue)
        setIsValid(valid)
        onChange?.(newValue)
    }

    return (
        <TextField
            {...textFieldProps}
            error={error || !isValid}
            fullWidth
            helperText={error || !isValid ? 'Invalid email address' : helperText}
            inputProps={{
                autoComplete: 'email',
                inputMode: 'email',
                ...textFieldProps.inputProps,
            }}
            onChange={handleChange}
            placeholder={placeholder}
            type='email'
            value={value}
            variant='outlined'
        />
    )
})

// Add display name for debugging purposes
EmailInput.displayName = 'EmailInput'
