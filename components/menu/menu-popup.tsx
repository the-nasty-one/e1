import { Typography } from '@mui/material'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import MenuItem from '@mui/material/MenuItem'
import MenuList from '@mui/material/MenuList'
import Popover, { type PopoverProps } from '@mui/material/Popover'
import { useTheme } from '@mui/material/styles'
import { useMemo, useState } from 'react'

type T_Icon = React.ComponentType<{ fontSize?: 'small' | 'medium' | 'large' }>

export type T_PopperMenuItem =
    | 'divider'
    | {
          label: string
          Icon?: T_Icon
          disabled?: boolean
          onClickHandler: (event: React.MouseEvent<HTMLLIElement>) => void
          selected?: boolean
      }
type T_IconPosition = 'start' | 'end'
type T_PopperPosition = 'right' | 'left' | 'bottom' | 'top' | 'center'
type T_PopoverMuiProps = Omit<PopoverProps, 'open'> & {
    readonly disabled?: boolean
    readonly iconPosition?: T_IconPosition
    readonly menuItems: T_PopperMenuItem[]
    readonly position?: T_PopperPosition
    readonly isPending?: boolean
}

export function PopupMenu({ menuItems = [], iconPosition = 'start', position = 'center', isPending, ...props }: T_PopoverMuiProps) {
    const theme = useTheme()
    const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null)
    const open = Boolean(anchorEl)

    const popoverPosition: { anchorOrigin: PopoverProps['anchorOrigin']; transformOrigin: PopoverProps['transformOrigin'] } = useMemo(() => {
        switch (position) {
            case 'top': {
                return {
                    anchorOrigin: { horizontal: 'center', vertical: 'top' },
                    transformOrigin: {
                        horizontal: 'center',
                        vertical: 'bottom',
                    },
                }
            }
            case 'bottom': {
                return {
                    anchorOrigin: { horizontal: 'center', vertical: 'bottom' },
                    transformOrigin: { horizontal: 'center', vertical: 'top' },
                }
            }
            case 'left': {
                return {
                    anchorOrigin: { horizontal: 'left', vertical: 'center' },
                    transformOrigin: {
                        horizontal: 'right',
                        vertical: 'center',
                    },
                }
            }
            case 'right': {
                return {
                    anchorOrigin: { horizontal: 'right', vertical: 'center' },
                    transformOrigin: { horizontal: 'left', vertical: 'center' },
                }
            }
            default: {
                return {
                    anchorOrigin: { horizontal: 'center', vertical: 'center' },
                    transformOrigin: {
                        horizontal: 'center',
                        vertical: 'center',
                    },
                }
            }
        }
    }, [position])

    const handleClose = (event: React.MouseEvent<HTMLLIElement>) => {
        setAnchorEl(null)
        event.stopPropagation()
    }
    const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        if (props.disabled) {
            return
        }

        event.stopPropagation()
        setAnchorEl(event.currentTarget)
    }

    return (
        <>
            <Popover anchorEl={anchorEl} anchorOrigin={popoverPosition.anchorOrigin} onClose={handleClose} open={open} transformOrigin={popoverPosition.transformOrigin}>
                <MenuList>
                    {menuItems.map((item, index) =>
                        item === 'divider' ? (
                            <Divider key={`divider-${index.toString()}`} variant={'middle'} />
                        ) : (
                            <MenuItem
                                disabled={item.disabled || isPending}
                                key={item.label}
                                onClick={(e) => {
                                    e.stopPropagation()
                                    item.onClickHandler(e)
                                    handleClose(e)
                                }}
                                selected={item.selected}
                                style={{
                                    columnGap: theme.spacing(3),
                                    display: 'grid',
                                    gridTemplateColumns: item.Icon ? (iconPosition === 'start' ? 'auto 1fr' : '1fr auto') : '1fr',
                                    width: '100%',
                                }}
                            >
                                {item.Icon && iconPosition === 'start' ? <item.Icon fontSize={'small'} /> : null}

                                <Typography variant={'body1'}>{item.label}</Typography>

                                {item.Icon && iconPosition === 'end' ? <item.Icon fontSize={'small'} /> : null}
                            </MenuItem>
                        )
                    )}
                </MenuList>
            </Popover>

            <Box onClick={handleClick} sx={{ cursor: props.disabled ? 'not-allowed' : 'pointer' }}>
                {props.children}
            </Box>
        </>
    )
}
