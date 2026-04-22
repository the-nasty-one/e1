import type { T_TriggerEvent } from '@auxidus/hooks/use-trigger'
import { useViewport } from '@auxidus/hooks/use-viewport'
import styled from '@emotion/styled'
import FilterIcon from '@mui/icons-material/FilterList'
import Badge from '@mui/material/Badge'
import ListItem from '@mui/material/ListItem'
import ListItemButton from '@mui/material/ListItemButton'
import { useTheme } from '@mui/material/styles'
import { memo } from 'react'
import { SearchBar } from '../input/input-search/search-input'
import { PopoverTrigger } from '../popover/popover-trigger'

interface T_SidebarFiltersProps {
    readonly filterMenu: (args: { closeMenu: () => void }) => React.ReactNode
    readonly searchValue: string
    readonly setSearchValue: (newState: string) => void
    readonly activeFiltersCount?: number
    readonly on?: T_TriggerEvent
}

export default memo(function PageSidebarFilters({ filterMenu, searchValue, setSearchValue, activeFiltersCount, on = 'click' }: T_SidebarFiltersProps) {
    const theme = useTheme()
    const { isMobile } = useViewport()
    return (
        <FiltersContainer sx={{ gap: 1, px: isMobile ? 1 : 2, width: '100%' }}>
            <SearchBar fullWidth label={''} setValue={setSearchValue} value={searchValue} />
            <PopoverTrigger
                anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                on={on}
                popoverContents={filterMenu}
                transformOrigin={{ horizontal: 'right', vertical: 'top' }}
            >
                <Badge badgeContent={activeFiltersCount} color='primary'>
                    <ListItemButton
                        sx={{
                            border: `1px solid ${theme.palette.grey[400]}`,
                            p: 0.9,
                        }}
                    >
                        <FilterIcon htmlColor={theme.palette.grey[800]} />
                    </ListItemButton>
                </Badge>
            </PopoverTrigger>
        </FiltersContainer>
    )
})

const FiltersContainer = styled(ListItem)`
    display: grid;
    grid-template-columns: 1fr auto;
    align-items: center;
`
