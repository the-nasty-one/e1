import Autocomplete, { type AutocompleteProps, type AutocompleteRenderInputParams } from '@mui/material/Autocomplete'
import ListItemButton from '@mui/material/ListItemButton'
import ListItemText from '@mui/material/ListItemText'
import { useTheme } from '@mui/material/styles'
import TextField, { type TextFieldProps } from '@mui/material/TextField'
import type React from 'react'
import { memo, type SyntheticEvent, useCallback, useEffect, useMemo, useState } from 'react'
import type { T_DropdownItem } from '../select'

export type T_NonOptionTypeahead<T extends number | string | boolean, O extends object = {}> = Omit<
    AutocompleteProps<T_DropdownItem<T, O> | string, false, true, true>,
    'renderInput' | 'onChange' | 'groupBy' | 'value' | 'options' | 'freeSolo'
> & {
    readonly label?: string
    readonly options: T_DropdownItem<T, O>[]
    readonly size?: 'small' | 'medium'
    readonly value: T | null
    readonly onChange: (newValue: T_DropdownItem<T, O>) => void
    readonly inputProps?: TextFieldProps
    readonly renderInput?: (params: AutocompleteRenderInputParams) => React.JSX.Element
    readonly required?: boolean
    readonly setSearchValue: (newSearch: string) => void
    readonly searchValue: string
}

type T_TypeaheadWithNonOptionsComponent = <T extends number | string | boolean, O extends object = {}>(props: T_NonOptionTypeahead<T, O>) => React.JSX.Element

export const TypeaheadWithNonOptions = memo(function TypeaheadWithNonOptions<T extends number | string | boolean, O extends object = {}>({
    className = '',
    disableClearable = true,
    disabled = false,
    label = '',
    options = [],
    size = 'small',
    fullWidth = true,
    required = false,
    renderOption = (optionProps, option) => (
        <ListItemButton
            component='li'
            sx={{
                columnGap: 1,
                display: 'grid',
                gridTemplateColumns: 'auto 1fr',
                py: 1,
            }}
            {...optionProps}
        >
            <ListItemText primary={typeof option === 'string' ? option : option.value} />
        </ListItemButton>
    ),
    getOptionLabel = (option) => (typeof option === 'string' ? option : String(option?.label ?? option?.value ?? '')),
    isOptionEqualToValue = (option, value) => {
        if (typeof option === 'string' && typeof value === 'string') return option === value
        return (typeof option === 'string' ? option : option?.value) === value
    },
    onChange = () => {},
    setSearchValue = () => {},
    inputProps = {},
    value = null,
    ...props
}: T_NonOptionTypeahead<T, O>) {
    const theme = useTheme()

    const [optionGroups, setOptionGroups] = useState<string[]>([])

    const handleChange = useCallback(
        (_: SyntheticEvent, newSelection: T_DropdownItem<T, O> | string) => {
            const updatedSelection = typeof newSelection === 'string' ? options.find((option) => option.value === newSelection) : newSelection
            if (!updatedSelection) return

            onChange(
                updatedSelection ??
                    ({
                        label: props.searchValue,
                        value: props.searchValue,
                    } as T_DropdownItem<T, O>)
            )
        },
        [props.searchValue, options, onChange]
    )

    useEffect(() => {
        const updatedGroups = options.reduce<string[]>((acc, option) => {
            if (option?.groupBy && !acc.includes(option?.groupBy) && option?.groupBy !== '') {
                acc.push(option?.groupBy)
            }

            return acc
        }, [])

        setOptionGroups((prev) => (prev.length !== updatedGroups.length || prev.some((group) => !updatedGroups.includes(group)) ? updatedGroups : prev))
    }, [options])

    const selectedOption = useMemo(() => {
        const match = options.find((option) => (typeof option === 'string' ? option : option?.value) === value)
        return match ?? null
    }, [options, value])

    return (
        <Autocomplete
            {...props}
            filterOptions={(options, state) => {
                // filter options based on name or employeeNumber
                const filteredOptions = options.filter((option) =>
                    typeof option === 'string'
                        ? option.toLowerCase().includes(state.inputValue.toLowerCase())
                        : (option.label?.toLowerCase() ?? '').includes(state.inputValue.toLowerCase()) ||
                          String(option.value ?? '')
                              .toLowerCase()
                              .includes(state.inputValue.toLowerCase())
                )

                return filteredOptions
            }}
            renderInput={(params) => (
                <TextField
                    {...params}
                    {...inputProps}
                    label={label}
                    placeholder={inputProps.placeholder}
                    required={required}
                    slotProps={{
                        htmlInput: {
                            ...params.inputProps,
                            error: required && !value,
                        },
                        input: {
                            ...params.InputProps,
                            error: required && !value,
                        },
                    }}
                />
            )}
            sx={{
                '.MuiInputBase-root': {
                    ...(disabled
                        ? {}
                        : {
                              background: theme.palette.background.paper,
                          }),
                },
                minWidth: 0,
                ...(props.sx ?? {}),
            }}
            {...(!props.multiple && {
                onInputChange: (_, newValue) => {
                    setSearchValue(newValue)
                },
            })}
            className={className}
            disableClearable={disableClearable}
            disabled={disabled}
            freeSolo
            fullWidth={fullWidth}
            getOptionLabel={getOptionLabel}
            groupBy={(option) => (typeof option === 'string' || optionGroups.length <= 1 ? '' : (option?.groupBy ?? ''))}
            isOptionEqualToValue={isOptionEqualToValue}
            onChange={handleChange}
            options={options}
            renderOption={renderOption}
            size={size}
            value={selectedOption as unknown as T_DropdownItem<T, O>}
        />
    )
}) as unknown as T_TypeaheadWithNonOptionsComponent

// const ListboxComponent = forwardRef<HTMLDivElement, HTMLAttributes<HTMLDivElement>>(function RenderListbox({ children, ...props }, ref) {
//     const items = Children.toArray(children)
//     const parentRef = useRef<HTMLDivElement>(null)
//     const rowVirtualizer = useVirtualizer({
//         count: items.length,
//         estimateSize: () => 68,
//         getScrollElement: () => parentRef.current,
//     })

//     // Calculate a reasonable max height based on the number of items
//     // but don't let it exceed 40vh (40% of viewport height)
//     const totalSize = rowVirtualizer.getTotalSize()
//     const maxHeight = Math.min(totalSize, window.innerHeight * 0.4)

//     return (
//         <div
//             ref={ref}
//             {...props}
//             style={{
//                 ...props.style,
//                 padding: 0,
//                 // Remove any overflow settings that might be coming from MUI
//                 overflow: 'visible',
//             }}
//         >
//             <div
//                 ref={parentRef}
//                 style={{
//                     // Set a maximum height with auto sizing up to that max
//                     maxHeight: `${maxHeight}px`,
//                     // Only show scrollbar when content exceeds maxHeight
//                     overflowY: 'auto',
//                     // Prevent horizontal scrollbar
//                     overflowX: 'hidden',
//                 }}
//             >
//                 <List
//                     sx={{
//                         height: `${totalSize}px`,
//                         position: 'relative',
//                         padding: 0,
//                     }}
//                 >
//                     {rowVirtualizer.getVirtualItems().map((virtualItem) => {
//                         const item = items[virtualItem.index] as ReactElement<ListItemProps & { ['data-index']: number }>
//                         return cloneElement(item, {
//                             ...item.props,
//                             ['data-index']: virtualItem.index,
//                             ref: rowVirtualizer.measureElement,
//                             sx: {
//                                 height: `${virtualItem.size}px`,
//                                 left: 0,
//                                 position: 'absolute',
//                                 top: 0,
//                                 transform: `translateY(${virtualItem.start}px)`,
//                                 width: '100%',
//                             },
//                         })
//                     })}
//                 </List>
//             </div>
//         </div>
//     )
// })
