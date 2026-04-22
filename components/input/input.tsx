import TextField, { type TextFieldProps } from '@mui/material/TextField'
import { useCallback, useMemo } from 'react'

export type T_InputProps = Omit<TextFieldProps, 'onChange'> & { readonly onChange: (value: string) => void }

export function Input({ size = 'small', value, slotProps = {}, onChange, ...props }: T_InputProps) {
    const handleChange = useCallback(
        (e: React.ChangeEvent<HTMLInputElement>) => {
            onChange(e.target.value)
        },
        [onChange]
    )

    const backgroundColor = useMemo(() => (props.disabled ? 'background.default' : 'background.paper'), [props.disabled])
    const isError = !!props.error || (!!props.required && !value)

    return (
        <TextField
            {...props}
            error={isError}
            onChange={handleChange}
            size={size}
            slotProps={{
                ...slotProps,
                htmlInput: {
                    ...props.inputProps,
                    ...slotProps?.htmlInput,
                },
                input: {
                    ...props.InputProps,
                    ...slotProps?.input,
                    sx: { backgroundColor, ...(props.InputProps?.sx ?? {}) },
                },
            }}
            value={value}
        />
    )
}
