import { Icon } from '@auxidus/components/icon/icon'
import { TooltipTrigger } from '@auxidus/components/tooltip/tooltip-trigger'
import { Typography } from '@auxidus/components/typography/typography'
import type { T_ExtractFunctionProps } from '@auxidus/types/utilities'
import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import { alpha, darken, lighten, useTheme } from '@mui/material/styles'
import { type ReactNode, useCallback } from 'react'

type T_Icon = T_ExtractFunctionProps<typeof Icon>['icon']

type T_StackedTextButtonProps = Omit<React.JSX.IntrinsicElements['div'], 'onClick'> & {
    readonly Icon: T_Icon
    readonly primaryText: ReactNode
    readonly secondaryText: string
    readonly disabled?: boolean
    readonly onClickHandler?: (e: React.MouseEvent<HTMLButtonElement>) => void
    readonly tooltip?: string
    readonly iconPosition?: 'left' | 'right'
    readonly size?: 'small' | 'medium'
    readonly isButton?: boolean
    readonly fullWidth?: boolean
    readonly disableBorder?: boolean
}

export function StackedTextButton(props: T_StackedTextButtonProps) {
    const theme = useTheme()
    const handleClick = useCallback(
        (e: React.MouseEvent<HTMLButtonElement>) => {
            if (!props.onClickHandler || props.disabled) {
                return
            }

            props.onClickHandler(e)
        },
        [props]
    )

    const color = props.disabled ? theme.palette.text.disabled : (props.color ?? theme.palette.primary.main)

    return (
        <TooltipTrigger arrow tooltipContents={!props.tooltip || props.disabled ? '' : props.tooltip}>
            <StyledButton
                borderColor={alpha(
                    props.disabled || !props.isButton ? lighten(theme.palette.divider, 0.5) : color,
                    props?.disableBorder ? 0 : props.disabled || !props.isButton ? 0.05 : 0.1
                )}
                disableBorder={props?.disableBorder}
                disabled={!!props.disabled || !props.isButton}
                fullWidth={props.fullWidth}
                iconPosition={props.iconPosition ?? 'right'}
                onClick={(e) => (props.isButton ? handleClick(e) : {})}
                style={props.style}
            >
                <Box
                    id={'stb-icon'}
                    sx={{
                        alignItems: 'center',
                        backgroundColor: props?.disableBorder ? 'transparent' : alpha(lighten(color, 0.75), props.disabled || !props.isButton ? 0.25 : 0.5),
                        borderRadius: '50%',
                        display: 'flex',
                        fontSize: props.size === 'small' ? theme.typography.h4.fontSize : theme.typography.h5.fontSize,
                        justifyContent: 'center',
                        p: props.size === 'small' ? 0 : 1,
                    }}
                >
                    <Icon color={color} icon={props.Icon} size={'inherit'} />
                </Box>
                <StackedTextFlexor size={props?.size ?? 'small'}>
                    <Typography color={color} fontFamily={'manrope'} fontWeight={500} variant={'button'}>
                        {props.secondaryText.toUpperCase()}
                    </Typography>
                    <Typography color={props.isButton && props.disabled ? theme.palette.text.secondary : theme.palette.text.primary} variant={'h6'}>
                        {props.primaryText}
                    </Typography>
                </StackedTextFlexor>
            </StyledButton>
        </TooltipTrigger>
    )
}

const StyledButton = styled(Button)<{
    disabled?: boolean
    iconPosition?: 'right' | 'left'
    fullWidth?: boolean
    borderColor: string
    disableBorder?: boolean
}>`
    display: grid;
    column-gap: ${(props) => props.theme.spacing(2)};
    grid-template-areas: ${(props) => (props.iconPosition === 'right' ? "'text icon'" : "'icon text'")};
    grid-template-columns: ${(props) => (props.iconPosition === 'right' ? '1fr auto' : 'auto 1fr')};
    user-select: none;
    width: ${(props) => (props.fullWidth ? '100%' : 'auto')};
    align-items: center;
    justify-content: center;
    padding: ${(props) => (props.disabled && props.disableBorder ? 0 : `${props.theme.spacing(1)} ${props.theme.spacing(1)}`)};
    background: ${(props) => alpha(props.borderColor, props.disableBorder ? 0 : props.disabled ? 0.05 : 0.05)};
    backdrop-filter: ${(props) => (props?.disableBorder ? 'none' : 'blur(10px)')};
    -webkit-backdrop-filter: ${(props) => (props?.disableBorder ? 'none' : 'blur(10px)')};
    border: 1px solid ${(props) => alpha(props.borderColor, props.disabled ? 0 : props?.disableBorder ? 0 : 0.1)};
    box-shadow: ${(props) => (props.disabled || props?.disableBorder ? 'none' : `0 0 ${props.theme.spacing(0.15)} ${alpha(darken(props.borderColor, 0.25), 0.15)}`)};

    &:hover {
        background: ${(props) => alpha(props.borderColor, props.disabled ? 0.025 : 0.1)};
        border-color: transparent;
    }
`

const StackedTextFlexor = styled.div<{ size: 'small' | 'medium' }>`
    grid-area: text;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: flex-start;
    row-gap: ${(props) => props.theme.spacing(props.size === 'small' ? 0.5 : 0.5)};
`
