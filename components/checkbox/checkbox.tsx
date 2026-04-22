import CheckboxMui, { type CheckboxProps } from '@mui/material/Checkbox'
import { memo, useEffect, useState } from 'react'

type T_CheckboxProps = Omit<CheckboxProps, 'onChange'> & {
    readonly onChange: (newState: boolean, event: React.ChangeEvent<HTMLInputElement>) => void
}

export const Checkbox = memo(function Checkbox(props: T_CheckboxProps) {
    const [checkboxState, setCheckboxState] = useState<boolean>(props.checked ?? false)

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (props.disabled) {
            return
        }

        if (props.checked === undefined) {
            setCheckboxState(event.target.checked)
        }

        event.stopPropagation()
        props.onChange(event.target.checked, event)
    }

    useEffect(() => {
        if (props.checked !== undefined) {
            setCheckboxState(props.checked)
        }
    }, [props.checked])

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
        if (props.disabled) {
            return
        }
        event.stopPropagation()
        props.onClick?.(event)
    }

    return <CheckboxMui {...props} checked={checkboxState} color={props.color ?? 'primary'} onChange={handleChange} onClick={handleClick} />
})
