import { LoadingSpinner } from '@auxidus/components/loading/loading-spinner/loading-spinner'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { render, screen } from '@testing-library/react'
import type React from 'react'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('LoadingSpinner', () => {
    it('renders circular progress', () => {
        renderWithTheme(<LoadingSpinner />)
        expect(screen.getByRole('progressbar')).toBeInTheDocument()
    })

    it('renders with large size by default', () => {
        const { container } = renderWithTheme(<LoadingSpinner />)
        const spinner = container.querySelector('.MuiCircularProgress-root')
        expect(spinner).toHaveStyle({ height: '32px', width: '32px' })
    })

    it('renders with small size when specified', () => {
        const { container } = renderWithTheme(<LoadingSpinner size='small' />)
        const spinner = container.querySelector('.MuiCircularProgress-root')
        expect(spinner).toHaveStyle({ height: '16px', width: '16px' })
    })

    it('passes through CircularProgress props', () => {
        renderWithTheme(<LoadingSpinner color='secondary' thickness={5} value={75} variant='determinate' />)

        const spinner = screen.getByRole('progressbar')
        expect(spinner).toHaveAttribute('aria-valuenow', '75')
        expect(spinner).toHaveClass('MuiCircularProgress-colorSecondary')
        expect(spinner).toHaveClass('MuiCircularProgress-determinate')
    })

    it('maintains indeterminate state by default', () => {
        renderWithTheme(<LoadingSpinner />)
        const spinner = screen.getByRole('progressbar')
        expect(spinner).toHaveClass('MuiCircularProgress-indeterminate')
    })

    it('applies custom className', () => {
        renderWithTheme(<LoadingSpinner className='custom-spinner' />)
        const spinner = screen.getByRole('progressbar')
        expect(spinner).toHaveClass('custom-spinner')
    })

    it('handles style prop', () => {
        renderWithTheme(<LoadingSpinner style={{ margin: '10px' }} />)
        const spinner = screen.getByRole('progressbar')
        expect(spinner).toHaveStyle({ margin: '10px' })
    })
})
