import FormControl from '@mui/material/FormControl'
import InputLabel from '@mui/material/InputLabel'
import MenuItem from '@mui/material/MenuItem'
import SelectMui, { type SelectProps as MuiSelectProps, type SelectChangeEvent } from '@mui/material/Select'
import { useTheme } from '@mui/material/styles'

export type T_DropdownItem<T, O extends object = {}> = O & {
    label: string
    value: T
    groupBy?: string
}

interface SelectProps<T extends string | number | boolean> extends Partial<Omit<MuiSelectProps<string>, 'value' | 'onChange'>> {
    readonly options: T_DropdownItem<T>[]
    readonly value: T
    readonly label: string
    readonly disabled?: boolean
    readonly fullWidth?: boolean
    readonly size?: 'small' | 'medium'
    readonly textAlign?: 'left' | 'right' | 'center' | 'inherit'
    readonly backgroundColor?: string
    readonly onChange: (updatedValue: T) => void
}

export const Select = <T extends string | number | boolean>({
    options,
    value,
    label,
    onChange,
    disabled = false,
    fullWidth = true,
    size = 'small',
    textAlign = 'inherit',
    backgroundColor,
    ...selectProps
}: SelectProps<T>) => {
    const theme = useTheme()

    const handleCallback = (event: SelectChangeEvent) => {
        const selectedValue = options.find((option) => String(option.value) === event.target.value)
        if (selectedValue) {
            onChange(selectedValue.value) // Automatically converts the value back to T
        }
    }

    return (
        <FormControl fullWidth={fullWidth} size={size}>
            <InputLabel id={`${label}-label`}>{label}</InputLabel>
            <SelectMui
                {...selectProps}
                disabled={disabled}
                id={`${label}-select`}
                inputProps={{
                    sx: {
                        backgroundColor: backgroundColor ?? theme.palette.background.paper,
                        textAlign: textAlign,
                    },
                }}
                label={label}
                labelId={`${label}-label`}
                onChange={handleCallback} // Automatically converts T to string for SelectMui
                value={String(value)}
            >
                {options.map((option) => (
                    <MenuItem key={String(option.value)} value={String(option.value)}>
                        {option.label}
                    </MenuItem>
                ))}
            </SelectMui>
        </FormControl>
    )
}
