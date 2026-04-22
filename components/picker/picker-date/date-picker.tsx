import { useTheme } from '@mui/material/styles'
import type { TextFieldProps } from '@mui/material/TextField'
import { DatePicker as DatePickerMui } from '@mui/x-date-pickers/DatePicker'
import { useEffect, useState } from 'react'

export type T_DatePickerProps = {
    readonly label?: string
    readonly value?: Date | null
    readonly disabled?: boolean
    readonly required?: boolean
    readonly onChange: (newDate: Date | null) => void
    readonly size?: TextFieldProps['size']
}

export function DatePicker({ label = '', value, disabled, required, onChange, size = 'small' }: T_DatePickerProps) {
    const theme = useTheme()

    const [currentDate, setCurrentDate] = useState<Date | null>()

    const handleChange = (newValue: Date | null) => {
        if (disabled) {
            return
        }

        onChange(newValue)
    }

    useEffect(() => {
        if (value) setCurrentDate(value)
    }, [value])

    return (
        <DatePickerMui
            label={label}
            onChange={(event) => {
                handleChange(event)
            }}
            slotProps={{
                textField: {
                    disabled,
                    fullWidth: true,
                    InputProps: { disabled: disabled, required: required },
                    required,
                    size,
                    sx: { backgroundColor: theme.palette.background.paper },
                },
            }}
            value={currentDate}
        />
    )
}
