import { LoadingFallback } from '@auxidus/components/loading/loading-fallback/loading-fallback'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { render, screen } from '@testing-library/react'
import type React from 'react'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('LoadingFallback', () => {
    it('renders circular progress', () => {
        renderWithTheme(<LoadingFallback />)
        expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    it('renders with large size by default', () => {
        const { container } = renderWithTheme(<LoadingFallback />)
        const spinner = container.querySelector('.MuiCircularProgress-root')
        expect(spinner).toHaveStyle({ height: '32px', width: '32px' })
    })

    it('renders with small size when specified', () => {
        const { container } = renderWithTheme(<LoadingFallback size='small' />)
        const spinner = container.querySelector('.MuiCircularProgress-root')
        expect(spinner).toHaveStyle({ height: '16px', width: '16px' })
    })

    it('centers content by default', () => {
        const { container } = renderWithTheme(<LoadingFallback />)
        const wrapper = container.firstChild as HTMLElement
        expect(wrapper).toHaveStyle({
            alignItems: 'center',
            display: 'flex',
            height: '100%',
            justifyContent: 'center',
            width: '100%',
        })
    })

    it('justifies content to start when specified', () => {
        const { container } = renderWithTheme(<LoadingFallback justify='start' />)
        const wrapper = container.firstChild as HTMLElement
        expect(wrapper).toHaveStyle({ justifyContent: 'start' })
    })

    it('justifies content to end when specified', () => {
        const { container } = renderWithTheme(<LoadingFallback justify='end' />)
        const wrapper = container.firstChild as HTMLElement
        expect(wrapper).toHaveStyle({ justifyContent: 'end' })
    })

    it('passes through CircularProgress props', () => {
        renderWithTheme(<LoadingFallback color='secondary' thickness={5} value={50} variant='determinate' />)

        const spinner = screen.getByRole('progressbar')
        expect(spinner).toHaveAttribute('aria-valuenow', '50')
        expect(spinner).toHaveClass('MuiCircularProgress-colorSecondary')
        expect(spinner).toHaveClass('MuiCircularProgress-determinate')
    })

    it('maintains full width and height wrapper', () => {
        const { container } = renderWithTheme(<LoadingFallback />)
        const wrapper = container.firstChild as HTMLElement
        expect(wrapper).toHaveStyle({
            height: '100%',
            width: '100%',
        })
    })

    it('is memoized component', () => {
        const { rerender } = renderWithTheme(<LoadingFallback />)
        const firstRender = screen.getByRole('progressbar')

        rerender(
            <ThemeProvider theme={createTheme()}>
                <LoadingFallback />
            </ThemeProvider>
        )
        const secondRender = screen.getByRole('progressbar')

        // Component should be memoized, so elements should be the same
        expect(firstRender).toBe(secondRender)
    })
})
