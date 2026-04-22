import { TimePicker as MuiTimePicker } from '@mui/x-date-pickers/TimePicker'
import { renderTimeViewClock } from '@mui/x-date-pickers/timeViewRenderers'
import type { Dayjs } from 'dayjs'
import { use, useEffect, useState } from 'react'
import { AppContext } from '../../../app/app-context'

export type T_TimePickerProps = {
    readonly label: string
    readonly value: Date | null
    readonly disabled?: boolean
    readonly onChange: (newDate: Date | null) => void
    readonly size?: 'small' | 'medium'
    readonly backgroundColor?: string
    readonly textColor?: string
    readonly fullWidth?: boolean
}

export function TimePicker({ label, value, disabled, onChange, size = 'small', backgroundColor = 'inherit', textColor = 'inherit', fullWidth = false }: T_TimePickerProps) {
    const { moment } = use(AppContext)
    const [currentTime, setCurrentTime] = useState<Dayjs | null>(null)

    const handleChange = (newValue: Dayjs | null) => {
        if (disabled) {
            return
        }

        onChange(newValue?.toDate() ?? null)
    }

    useEffect(() => {
        const updatedTime = moment(value) as Dayjs | null
        setCurrentTime(updatedTime)
    }, [moment, value])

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
