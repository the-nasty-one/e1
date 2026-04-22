import { createDropdownOptions } from '@auxidus/helpers/create-options/create-options'
import { Chip } from '@mui/material'
import Autocomplete from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import { memo, SyntheticEvent, useCallback, useMemo } from 'react'
import { T_DropdownItem } from '../select'

export interface T_MultipleCostTagTaskCodesSelectProps {
    readonly label: string
    readonly value: T_DropdownItem<string>[]
    readonly options: T_DropdownItem<string>[]
    readonly onChange: (updatedValues: T_DropdownItem<string>[]) => void
}

export const MultipleTagSelect = memo(function MultipleTagSelect({ label, options = [], onChange = () => {}, value = [] }: T_MultipleCostTagTaskCodesSelectProps) {
    const handleChange = useCallback(
        (_: SyntheticEvent, newSelections: T_DropdownItem<string>[]) => {
            onChange(newSelections)
        },
        [onChange]
    )

    const selectedTagsValue = useMemo(() => createDropdownOptions(value, 'label', 'value') as T_DropdownItem<string>[], [value])

    return (
        <Autocomplete
            filterSelectedOptions
            fullWidth
            getOptionLabel={(option: T_DropdownItem<string>) => option.label}
            multiple
            onChange={handleChange}
            options={options}
            renderInput={(params) => <TextField {...params} label={label} />}
            renderTags={(value, getTagProps) =>
                value.map((option, index) => {
                    return <Chip size={'small'} {...getTagProps({ index })} key={option.label} label={option.label} variant='outlined' />
                })
            }
            size={'small'}
            value={selectedTagsValue}
        />
    )
})
