import Autocomplete, { type AutocompleteProps, type AutocompleteRenderInputParams } from '@mui/material/Autocomplete'
import TextField, { type TextFieldProps } from '@mui/material/TextField'
import { memo, type SyntheticEvent, useCallback, useMemo } from 'react'
import type { T_DropdownItem } from '../select'

export type T_TypeaheadStrictProps<T, O extends object = {}> = Omit<
    AutocompleteProps<T_DropdownItem<T, O>, false, true, false>,
    'renderInput' | 'onChange' | 'groupBy' | 'value' | 'options' | 'freeSolo'
> & {
    readonly error?: boolean
    readonly label?: string
    readonly options: T_DropdownItem<T, O>[]
    readonly size?: 'small' | 'medium'
    readonly value: T | null
    readonly onChange: (newValue: T_DropdownItem<T, O>) => void
    readonly inputProps?: TextFieldProps
    readonly renderInput?: (params: AutocompleteRenderInputParams) => React.JSX.Element
    readonly required?: boolean
}

type T_TypeaheadComponent = <T, O extends object = {}>(props: T_TypeaheadStrictProps<T, O>) => React.JSX.Element

export const Typeahead = memo(function Typeahead<T, O extends object>({
    className = '',
    disableClearable = true,
    disabled = false,
    label = '',
    options = [],
    size = 'small',
    fullWidth = true,
    required = false,
    error = false,
    getOptionLabel = (option) => String(option.label ?? option.value),
    isOptionEqualToValue = (option, value) => option.value === value?.value,
    onChange = () => {},
    inputProps = {},
    value = null,
    renderInput = (params) => (
        <TextField
            {...params}
            {...inputProps}
            disabled={disabled}
            error={error}
            label={label}
            ref={params.InputProps.ref}
            required={required}
            slotProps={{
                htmlInput: {
                    ...params.inputProps,
                    error: !!error || (required && !value),
                    fullWidth,
                },
                input: {
                    ...params.InputProps,
                    error: !!error || (required && !value),
                    fullWidth,
                },
            }}
        />
    ),

    ...props
}: T_TypeaheadStrictProps<T, O>) {
    const handleChange = useCallback(
        (_: SyntheticEvent, selectedOption: T_DropdownItem<T, O> | null) => {
            if (selectedOption) {
                onChange(selectedOption)
            }
        },
        [onChange]
    )

    const selectedOption = useMemo(() => {
        const match = options.find((option) => (typeof option === 'string' ? option : option?.value) === value)
        return match ?? null
    }, [options, value])

    return (
        <Autocomplete
            {...props}
            className={className}
            disableClearable={disableClearable}
            disabled={disabled}
            fullWidth={fullWidth}
            getOptionLabel={getOptionLabel}
            groupBy={(option) => option?.groupBy ?? ''}
            isOptionEqualToValue={isOptionEqualToValue}
            onChange={handleChange}
            options={options}
            renderInput={renderInput}
            size={size}
            sx={{
                '.MuiInputBase-root': {
                    ...(disabled
                        ? {}
                        : {
                              background: 'background.paper',
                          }),
                },
                minWidth: 0,
                ...(props.sx ?? {}),
            }}
            value={selectedOption as unknown as T_DropdownItem<T, O>}
        />
    )
}) as unknown as T_TypeaheadComponent
