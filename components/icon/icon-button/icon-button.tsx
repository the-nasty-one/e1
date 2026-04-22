import { T_ExtractFunctionProps } from '@auxidus/types/utilities'
import IconButtonMui, { type IconButtonProps } from '@mui/material/IconButton'
import { type CSSProperties, memo, useMemo } from 'react'
import { Icon } from '../icon'

// override mui's color prop to support any color rather than just 'primary'|'secondary'
type T_IconButtonProps = Omit<IconButtonProps, 'color' | 'children'> & {
    readonly icon: T_ExtractFunctionProps<typeof Icon>['icon']
    readonly color?: string
    readonly onClick?: (event: React.MouseEvent<HTMLButtonElement>) => void
    readonly isLoading?: boolean
}

export const IconButton = memo(function IconButton({ size = 'small', color, style, ...iconButtonProps }: T_IconButtonProps) {
    const buttonSize = size === 'large' ? 'medium' : 'small' // hack to remove excessive padding from large button hover ripple not applied to actual icon
    const iconColor = useMemo(() => {
        if (color === 'transparent') {
            return 'transparent'
        }

        if (iconButtonProps.disabled || iconButtonProps.isLoading) {
            return 'action.disabled'
        }

        return color
    }, [color, iconButtonProps.disabled, iconButtonProps.isLoading])

    const combinedStyle: CSSProperties = useMemo(
        () => ({
            justifyContent: style?.justifyContent ?? 'flex-start',
            ...style,
        }),
        [style]
    )

    return (
        <IconButtonMui {...iconButtonProps} size={buttonSize} style={combinedStyle}>
            <Icon color={iconColor} icon={iconButtonProps.icon} size={size} />
        </IconButtonMui>
    )
})
