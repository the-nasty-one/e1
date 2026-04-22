import { TimePicker as MuiTimePicker } from '@mui/x-date-pickers/TimePicker'
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers'
import { useEffect, useState } from 'react'

export type T_TimeInput = {
    readonly label: string
    readonly value: Date | null
    readonly disabled?: boolean
    readonly onChange: (newDate: Date | null) => void
    readonly size?: 'small' | 'medium'
    readonly backgroundColor?: string
    readonly textColor?: string
    readonly fullWidth?: boolean
}

export function TimeInput({ label, value, disabled, onChange, size = 'small', backgroundColor = 'inherit', textColor = 'inherit', fullWidth = false }: T_TimeInput) {
    const [currentTime, setCurrentTime] = useState<Date | null>(null)

    const handleChange = (newValue: Date | null) => {
        if (!disabled) onChange(newValue)
    }

    useEffect(() => {
        setCurrentTime((prev) => (value === prev ? prev : value))
    }, [value])

    return (
        <MuiTimePicker
            disabled={disabled}
            label={label}
            minutesStep={15}
            onAccept={handleChange}
            slotProps={{ textField: { size } }}
            sx={{
                '& .MuiInputBase-root': {
                    color: textColor,
                },
                backgroundColor,
                borderRadius: '3px',
                color: textColor,
                width: fullWidth ? '100%' : 'max-content',
            }}
            value={currentTime}
            viewRenderers={{
                hours: renderTimeViewClock,
                minutes: renderTimeViewClock,
                seconds: renderTimeViewClock,
            }}
        />
    )
}
