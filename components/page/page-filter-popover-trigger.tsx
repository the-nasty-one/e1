import Badge from '@mui/material/Badge'
import ListItemButton from '@mui/material/ListItemButton'
import Popover from '@mui/material/Popover'
import { useTheme } from '@mui/material/styles'
import PopupState, { bindPopover, bindTrigger } from 'material-ui-popup-state'
import { memo } from 'react'
import { FilterIcon } from '../icon/icons/filter'

type T_PageFilterPopoverTriggerProps = React.PropsWithChildren<{
    buttonTooltip: string
    disabled?: boolean
    activeFiltersCount: number
}>

export default memo(function PageFilterPopoverTrigger({ buttonTooltip = 'Filters', activeFiltersCount = 0, disabled, children }: T_PageFilterPopoverTriggerProps) {
    const theme = useTheme()
    return (
        <PopupState popupId={buttonTooltip} variant={'popover'}>
            {(popupState) => (
                <div>
                    <div {...bindTrigger(popupState)}>
                        <Badge badgeContent={activeFiltersCount} color='primary'>
                            <ListItemButton
                                sx={{
                                    background: theme.palette.background.paper,
                                    border: `1px solid ${theme.palette.grey[400]}`,
                                    p: 0.9,
                                }}
                            >
                                <FilterIcon htmlColor={theme.palette.grey[800]} />
                            </ListItemButton>
                        </Badge>
                    </div>

                    <Popover
                        elevation={1}
                        {...bindPopover({
                            ...popupState,
                            isOpen: !disabled && popupState.isOpen,
                        })}
                        anchorOrigin={{
                            horizontal: 'left',
                            vertical: 'bottom',
                        }}
                        transformOrigin={{
                            horizontal: 'left',
                            vertical: 'top',
                        }}
                    >
                        {children}
                    </Popover>
                </div>
            )}
        </PopupState>
    )
})
