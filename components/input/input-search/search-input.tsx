import ClearIcon from '@mui/icons-material/ClearRounded'
import IconButton from '@mui/material/IconButton'
import InputAdornment from '@mui/material/InputAdornment'
import { useTheme } from '@mui/material/styles'
import TextField from '@mui/material/TextField'
import { useEffect, useMemo, useState } from 'react'
import { SearchIcon } from '../../icon/icons/search'

export interface T_SearchbarProps {
    readonly label: string
    readonly value: string
    readonly setValue: (newValue: string) => void
    readonly disabled?: boolean
    readonly fullWidth?: boolean
}

export function SearchBar({ setValue, ...props }: T_SearchbarProps) {
    const [inputValue, setInputValue] = useState<string>(props.value)

    const theme = useTheme()

    const handleSetInputValue = (event: React.ChangeEvent<HTMLInputElement>) => {
        setInputValue(event.target.value)
    }

    const isDirty = useMemo(() => {
        return String(props.value) !== String(inputValue)
    }, [props.value, inputValue])

    useEffect(() => {
        let interval: NodeJS.Timeout

        if (isDirty) {
            let remainingTime = 1
            interval = setInterval(() => {
                if (remainingTime >= 1) {
                    remainingTime -= 1
                } else {
                    setValue(inputValue)
                    clearInterval(interval)
                }
            }, 250)
        }

        return () => {
            clearInterval(interval)
        }
    }, [inputValue, isDirty, setValue])

    return (
        <TextField
            {...props}
            fullWidth
            onChange={handleSetInputValue}
            onClick={(e) => e.stopPropagation()}
            size={'small'}
            slotProps={{
                input: {
                    endAdornment: (
                        <InputAdornment position='end'>
                            <IconButton disabled={props.disabled || inputValue.length === 0} edge='end' onClick={() => setInputValue('')} size={'small'}>
                                <ClearIcon fontSize={'small'} htmlColor={props.disabled || inputValue.length === 0 ? theme.palette.text.disabled : theme.palette.error.main} />
                            </IconButton>
                        </InputAdornment>
                    ),
                    startAdornment: (
                        <InputAdornment position='start'>
                            <SearchIcon fontSize={'small'} />
                        </InputAdornment>
                    ),
                    sx: { backgroundColor: 'background.paper' },
                },
            }}
            value={inputValue}
        />
    )
}
