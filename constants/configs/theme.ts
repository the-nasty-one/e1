import { css } from '@emotion/react'
import type { Components, PaletteOptions, ThemeOptions, TypographyVariantsOptions } from '@mui/material/styles'

// color palette
const palette: PaletteOptions = {
    background: {
        default: '#F8F9FA',
        paper: '#FFFFFF',
    },
    common: {
        black: '#2D2D2D',
        white: '#FEFEFE',
    },
    primary: {
        main: '#0F7BFF',
    },
    secondary: {
        main: '#EF5350',
    },
}

// typography (also determines component sizing)
const typography: TypographyVariantsOptions = {
    fontFamily: "'Roboto Variable', sans-serif",
    fontSize: 10,
}

// component overrides
const components: Components<Omit<ThemeOptions, 'components'>> = {
    MuiAccordion: {
        defaultProps: {
            elevation: 0,
        },
    },
    MuiAppBar: {
        defaultProps: {
            elevation: 0,
            position: 'static',
        },
    },
    MuiCardActionArea: {
        defaultProps: {
            style: {
                borderRadius: 3,
            },
        },
    },
    MuiCheckbox: {
        defaultProps: {
            color: 'primary',
            size: 'small',
        },
    },
    MuiDrawer: {
        defaultProps: {
            anchor: 'left',
            keepMounted: true,
            variant: 'temporary',
        },
    },
    MuiIconButton: {
        defaultProps: {
            size: 'small',
        },
    },
    MuiInput: {
        defaultProps: {
            size: 'small',
        },
    },
    MuiListItemButton: {
        styleOverrides: {
            root: {
                borderRadius: 3,
            },
        },
    },
    MuiPagination: {
        defaultProps: {
            color: 'secondary',
            page: 1,
            shape: 'circular',
            variant: 'text',
        },
    },
    MuiPopover: {
        defaultProps: {
            anchorOrigin: {
                horizontal: 'left',
                vertical: 'bottom',
            },
            elevation: 1,
            transformOrigin: {
                horizontal: 'left',
                vertical: 'top',
            },
        },
    },
    MuiTextField: {
        defaultProps: {
            fullWidth: true,
            size: 'small',
        },
    },
    MuiToolbar: {
        defaultProps: {
            disableGutters: true,
            sx: {
                ml: 3,
                mr: 3,
            },
        },
    },
    MuiTooltip: {
        defaultProps: {
            arrow: true,
            disableInteractive: true,
            enterDelay: 350,
            followCursor: false,
            placement: 'bottom',
            slotProps: {
                popper: {
                    disablePortal: false,
                },
            },
        },
    },
    MuiTypography: {
        defaultProps: {
            fontWeight: 'inherit',
            letterSpacing: 1,
            lineHeight: '1.15em',
            minWidth: 0,
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
        },
    },
}

export const DEFAULT_THEME_OPTIONS: ThemeOptions = {
    components,
    palette,
    typography,
}

export const EXTENDED_CSS_BASELINE = css`
a {
	text-decoration: none;
}
`
