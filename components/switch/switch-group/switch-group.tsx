import { T_Switch, T_SwitchGroup } from '@auxidus/types/deprecated/components'
import FormControl from '@mui/material/FormControl'
import FormControlLabel from '@mui/material/FormControlLabel'
import FormGroup from '@mui/material/FormGroup'
import FormLabel from '@mui/material/FormLabel'
import MuiSwitch from '@mui/material/Switch'
import { useCallback } from 'react'

export const SwitchGroup = (props: T_SwitchGroup) => {
    const createSwitch = useCallback(
        (s: T_Switch, i: number) => {
            return props.switchType === 'labeled' ? (
                <FormControlLabel control={<MuiSwitch {...s} />} disabled={props.disabled} key={i} label={s.label} />
            ) : (
                <MuiSwitch key={i} {...s} />
            )
        },
        [props.switchType, props.disabled]
    )

    return (
        <FormControl component='fieldset' variant='standard'>
            {!!props.title && <FormLabel component='legend'>{props.title}</FormLabel>}
            <FormGroup>{props.fields.map((field, i) => createSwitch(field, i))}</FormGroup>
        </FormControl>
    )
}
