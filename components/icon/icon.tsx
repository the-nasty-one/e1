import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import type { IconProps } from '@mui/material/Icon'
import type { OverridableComponent } from '@mui/material/OverridableComponent'
import type { SvgIconTypeMap } from '@mui/material/SvgIcon'
import { useTheme } from '@mui/material/styles'
import { memo, useMemo } from 'react'

interface T_IconProps {
    readonly icon: OverridableComponent<SvgIconTypeMap<Record<string, unknown>, 'svg'>>
    readonly size?: 'small' | 'medium' | 'large' | 'inherit'
    readonly color?: string
    readonly sx?: IconProps['sx']
}

export type T_Icon = OverridableComponent<SvgIconTypeMap<Record<string, unknown>, 'svg'>>

export const Icon = memo(function Icon({ icon: IconComponent, size = 'inherit', color, sx = {} }: T_IconProps) {
    const theme = useTheme()

    // Memoize the color value to prevent recalculation on every render
    const iconColor = useMemo(() => color ?? theme.palette.grey[800], [color, theme.palette.grey])

    return (
        <IconWrapper>
            <IconComponent fontSize={size} htmlColor={iconColor} sx={sx} />
        </IconWrapper>
    )
})

const IconWrapper = styled(Box)`
    display: flex;
    align-items: center;
    justify-content: center;
`
