import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import MuiSwitch, { type SwitchProps } from '@mui/material/Switch'
import { useCallback } from 'react'

type T_SwitchProps = Omit<SwitchProps, 'onChange'> & {
    readonly onChange: (newState: boolean) => void
    readonly justifyContent?: string
}
export function Switch({ disabled = false, onChange = () => {}, justifyContent = 'center', ...switchProps }: T_SwitchProps) {
    const handleChange = useCallback(
        (event: React.ChangeEvent<HTMLInputElement>) => {
            if (!disabled) {
                event.stopPropagation()
                onChange(event.target.checked)
            }
        },
        [disabled, onChange]
    )

    return (
        <SwitchWrapper justifyContent={justifyContent}>
            <MuiSwitch disabled={disabled} onChange={handleChange} {...switchProps} />
        </SwitchWrapper>
    )
}

// switch has a hardcoded width which causes overflow issues without the wrapper.
const SwitchWrapper = styled(Box)<{ justifyContent: string }>`
    width: inherit;
    height: inherit;
    overflow: hidden;
    justify-content: ${(props) => props.justifyContent};
    align-items: center;
    display: flex;
`
