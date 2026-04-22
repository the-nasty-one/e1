import { Typography } from '@auxidus/components/typography/typography'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

function hexToRgbString(hex: string): string {
    const normalized = hex.replace('#', '')
    const full =
        normalized.length === 3
            ? normalized
                  .split('')
                  .map((c) => `${c}${c}`)
                  .join('')
            : normalized
    const parsed = Number.parseInt(full, 16)
    const r = (parsed >> 16) & 255
    const g = (parsed >> 8) & 255
    const b = parsed & 255
    return `rgb(${r}, ${g}, ${b})`
}

describe('Typography', () => {
    it('renders children correctly', () => {
        renderWithTheme(<Typography>Test text</Typography>)
        expect(screen.getByText('Test text')).toBeInTheDocument()
    })

    it('applies ellipsis text styles by default', () => {
        renderWithTheme(<Typography>Long text that might overflow</Typography>)
        const element = screen.getByText('Long text that might overflow')

        expect(element).toHaveStyle({
            textOverflow: 'ellipsis',
            whiteSpace: 'nowrap',
        })
    })

    it('disables ellipsis when ellipseText is false', () => {
        renderWithTheme(<Typography ellipseText={false}>Long text that might overflow</Typography>)
        const element = screen.getByText('Long text that might overflow')

        expect(element).toHaveStyle({
            textOverflow: 'clip',
            whiteSpace: 'normal',
        })
    })

    it('handles onClick event', () => {
        const handleClick = vi.fn()
        renderWithTheme(<Typography onClick={handleClick}>Clickable text</Typography>)

        fireEvent.click(screen.getByText('Clickable text'))
        expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('prevents default when href is provided and clicked', () => {
        const handleClick = vi.fn()
        renderWithTheme(
            <Typography href='/test-link' onClick={handleClick}>
                Link text
            </Typography>
        )

        const element = screen.getByText('Link text')
        const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true })
        const preventDefaultSpy = vi.spyOn(clickEvent, 'preventDefault')

        fireEvent(element, clickEvent)

        expect(preventDefaultSpy).toHaveBeenCalled()
        expect(handleClick).toHaveBeenCalled()
    })

    it('does not prevent default when no href', () => {
        const handleClick = vi.fn()
        renderWithTheme(<Typography onClick={handleClick}>Regular text</Typography>)

        const element = screen.getByText('Regular text')
        const clickEvent = new MouseEvent('click', { bubbles: true, cancelable: true })
        const preventDefaultSpy = vi.spyOn(clickEvent, 'preventDefault')

        fireEvent(element, clickEvent)

        expect(preventDefaultSpy).not.toHaveBeenCalled()
        expect(handleClick).toHaveBeenCalled()
    })

    it('passes through MUI Typography props', () => {
        const theme = createTheme()
        renderWithTheme(
            <Typography align='center' color='primary' gutterBottom variant='h1'>
                Styled text
            </Typography>
        )

        const element = screen.getByText('Styled text')
        expect(element).toHaveClass('MuiTypography-h1')
        expect(element).toHaveClass('MuiTypography-alignCenter')
        expect(element).toHaveClass('MuiTypography-gutterBottom')

        expect(getComputedStyle(element).color).toBe(hexToRgbString(theme.palette.primary.main))
    })

    it('renders with custom component', () => {
        renderWithTheme(<Typography component='span'>Span text</Typography>)
        const element = screen.getByText('Span text')
        expect(element.tagName).toBe('SPAN')
    })

    it('is memoized component', () => {
        const { rerender } = renderWithTheme(<Typography>Memoized text</Typography>)
        const firstRender = screen.getByText('Memoized text')

        rerender(
            <ThemeProvider theme={createTheme()}>
                <Typography>Memoized text</Typography>
            </ThemeProvider>
        )
        const secondRender = screen.getByText('Memoized text')

        expect(firstRender).toBe(secondRender)
    })

    it('handles fontSize prop', () => {
        renderWithTheme(<Typography fontSize={20}>Custom font size</Typography>)
        const element = screen.getByText('Custom font size')
        expect(element).toHaveStyle({ fontSize: '20px' })
    })

    it('handles multiple children', () => {
        renderWithTheme(
            <Typography>
                <span>First</span>
                <span>Second</span>
                Text node
            </Typography>
        )

        expect(screen.getByText('First')).toBeInTheDocument()
        expect(screen.getByText('Second')).toBeInTheDocument()
        expect(screen.getByText('Text node')).toBeInTheDocument()
    })
})
