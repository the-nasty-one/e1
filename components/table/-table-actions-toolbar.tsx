import styled from '@emotion/styled'
import FilterIcon from '@mui/icons-material/FilterList'
import Badge from '@mui/material/Badge'
import ListItemButton from '@mui/material/ListItemButton'
import { useTheme } from '@mui/material/styles'
import Toolbar from '@mui/material/Toolbar'
import { memo, useContext, useMemo } from 'react'
import { IconButton } from '../../components/icon/icon-button/icon-button'
import { SettingsIcon } from '../../components/icon/icons/settings'
import { Typography } from '../../components/typography/typography'
import { SearchBar } from '../input/input-search/search-input'
import { PopupMenu, T_PopperMenuItem } from '../menu/menu'
import { PopoverTrigger } from '../popover/popover-trigger'
import { TableContext } from './-table-context'

const TableActionsToolbar = memo(function TableActionsToolbar() {
    const theme = useTheme()
    const {
        title,
        selectableRows,
        tableActions,
        rowStates,
        selectedRowActions,
        hasSearchBar,
        hasSearchBarWithFilters,
        searchValue,
        setSearchValue,
        filterMenu,
        activeFiltersCount,
    } = useContext(TableContext)
    const selectedRows = rowStates.filter((row) => row.selected).map((row) => row.id)

    const updatedTableActions = useMemo(() => {
        const sortedTableActions = tableActions
            .sort((a, b) => (a.label > b.label ? 1 : -1))
            .map((action) => ({
                disabled: action.disabled ?? false,
                label: action.label,
                onClickHandler: action.dispatch,
            }))
        const sortedSelectedRowActions = selectedRowActions
            .sort((a, b) => (a.label > b.label ? 1 : -1))
            .map((action) => ({
                disabled: selectedRows.length === 0,
                label: action.label,
                onClickHandler: () => {
                    action.dispatch(selectedRows)
                },
            }))
        const dividers = sortedTableActions.length > 0 && sortedSelectedRowActions.length > 0 ? ['divider'] : []

        return [...sortedTableActions, ...dividers, ...sortedSelectedRowActions] as T_PopperMenuItem[]
    }, [tableActions, selectedRowActions, selectedRows])

    return (
        <Toolbar
            sx={{
                alignItems: 'center',
                columnGap: theme.spacing(3),
                display: 'flex',
                flexDirection: 'row',
                pl: 2,
                pr: 2,
            }}
        >
            <Typography color={theme.palette.text.secondary} variant={'h6'}>
                {title} {!selectableRows || selectedRows.length === 0 ? '' : `(${selectedRows.length} Selected)`}
            </Typography>

            {updatedTableActions.length > 0 && (
                <PopupMenu menuItems={updatedTableActions}>
                    <IconButton color={theme.palette.text.secondary} icon={SettingsIcon} size={'small'} />
                </PopupMenu>
            )}

            {!!hasSearchBar && (
                <SearchbarWrapper>
                    <SearchBar
                        label={'Search'}
                        setValue={(value) => {
                            setSearchValue(value)
                        }}
                        value={searchValue}
                    />
                </SearchbarWrapper>
            )}
            {!!hasSearchBarWithFilters && (
                <FiltersContainer>
                    <SearchBar
                        label={'Search'}
                        setValue={(value) => {
                            setSearchValue(value)
                        }}
                        value={searchValue}
                    />
                    <PopoverTrigger
                        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                        on={'click'}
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
            )}
        </Toolbar>
    )
})

export { TableActionsToolbar }

const SearchbarWrapper = styled.div`
    margin-left: auto;
    display: flex;
    align-items: center;
`
const FiltersContainer = styled.div`
    margin-left: auto;
    display: flex;
    align-items: center;
    gap: ${(props) => props.theme.spacing(1)};
`
