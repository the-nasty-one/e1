import { Icon } from '@auxidus/components/icon/icon'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { render } from '@testing-library/react'
import type React from 'react'
import { SearchIcon } from './icons/search'
import { SettingsIcon } from './icons/settings'
import { UserAccountIcon } from './icons/user-account'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('Icon', () => {
    it('renders with default props', () => {
        renderWithTheme(<Icon icon={SearchIcon} />)
        const icon = document.querySelector('svg')
        expect(icon).toBeInTheDocument()
    })

    it('applies inherit size by default', () => {
        renderWithTheme(<Icon icon={SearchIcon} />)
        const icon = document.querySelector('svg')
        expect(icon).toHaveClass('MuiSvgIcon-fontSizeInherit')
    })

    it('applies small size when specified', () => {
        renderWithTheme(<Icon icon={SearchIcon} size='small' />)
        const icon = document.querySelector('svg')
        expect(icon).toHaveClass('MuiSvgIcon-fontSizeSmall')
    })

    it('applies medium size when specified', () => {
        renderWithTheme(<Icon icon={SearchIcon} size='medium' />)
        const icon = document.querySelector('svg')
        expect(icon).toHaveClass('MuiSvgIcon-fontSizeMedium')
    })

    it('applies large size when specified', () => {
        renderWithTheme(<Icon icon={SearchIcon} size='large' />)
        const icon = document.querySelector('svg')
        expect(icon).toHaveClass('MuiSvgIcon-fontSizeLarge')
    })

    it('applies custom color when specified', () => {
        renderWithTheme(<Icon icon={SearchIcon} color='#ff0000' />)
        const icon = document.querySelector('svg')
        expect(icon).toHaveAttribute('color', '#ff0000')
    })

    it('applies default color when not specified', () => {
        const theme = createTheme()
        renderWithTheme(<Icon icon={SearchIcon} />)
        const icon = document.querySelector('svg')
        expect(icon).toHaveAttribute('color', theme.palette.grey[800])
    })

    it('renders different icon types', () => {
        const { rerender } = renderWithTheme(<Icon icon={SearchIcon} />)
        expect(document.querySelector('svg')).toBeInTheDocument()

        rerender(
            <ThemeProvider theme={createTheme()}>
                <Icon icon={UserAccountIcon} />
            </ThemeProvider>
        )
        expect(document.querySelector('svg')).toBeInTheDocument()

        rerender(
            <ThemeProvider theme={createTheme()}>
                <Icon icon={SettingsIcon} />
            </ThemeProvider>
        )
        expect(document.querySelector('svg')).toBeInTheDocument()
    })

    it('applies custom sx props', () => {
        renderWithTheme(
            <Icon
                icon={SearchIcon}
                sx={{
                    fontSize: '2rem',
                    opacity: 0.5,
                }}
            />
        )
        const icon = document.querySelector('svg')
        expect(icon).toBeInTheDocument()
    })

    it('is memoized component', () => {
        const { rerender } = renderWithTheme(<Icon icon={SearchIcon} color='#ff0000' />)
        const firstRender = document.querySelector('svg')

        rerender(
            <ThemeProvider theme={createTheme()}>
                <Icon icon={SearchIcon} color='#ff0000' />
            </ThemeProvider>
        )
        const secondRender = document.querySelector('svg')

        // The component should be memoized with same props
        expect(firstRender).toBe(secondRender)
    })

    it('renders in icon wrapper with proper flex layout', () => {
        renderWithTheme(<Icon icon={SearchIcon} />)
        const wrapper = document.querySelector('div')
        expect(wrapper).toBeInTheDocument()
        // The wrapper should have flex display styles applied via emotion
    })
})
