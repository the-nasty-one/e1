import DeleteIcon from '@mui/icons-material/Delete'
import SendIcon from '@mui/icons-material/Send'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Button } from './button'

describe('Button', () => {
    it('renders button with children', () => {
        render(<Button>Click me</Button>)
        expect(screen.getByRole('button')).toHaveTextContent('Click me')
    })

    it('applies default props correctly', () => {
        render(<Button>Default Button</Button>)
        const button = screen.getByRole('button')

        expect(button).toHaveClass('MuiButton-contained')
        expect(button).toHaveClass('MuiButton-sizeMedium')
        expect(button).toHaveClass('MuiButton-containedPrimary')
        expect(button).not.toBeDisabled()
    })

    describe('variants', () => {
        it('renders text variant', () => {
            render(<Button variant='text'>Text Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-text')
        })

        it('renders outlined variant', () => {
            render(<Button variant='outlined'>Outlined Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-outlined')
        })

        it('renders contained variant', () => {
            render(<Button variant='contained'>Contained Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-contained')
        })
    })

    describe('sizes', () => {
        it('renders small size', () => {
            render(<Button size='small'>Small Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-sizeSmall')
        })

        it('renders medium size', () => {
            render(<Button size='medium'>Medium Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-sizeMedium')
        })

        it('renders large size', () => {
            render(<Button size='large'>Large Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-sizeLarge')
        })
    })

    describe('colors', () => {
        it('renders primary color', () => {
            render(<Button color='primary'>Primary Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-containedPrimary')
        })

        it('renders secondary color', () => {
            render(<Button color='secondary'>Secondary Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-containedSecondary')
        })

        it('renders success color', () => {
            render(<Button color='success'>Success Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-containedSuccess')
        })

        it('renders error color', () => {
            render(<Button color='error'>Error Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-containedError')
        })

        it('renders info color', () => {
            render(<Button color='info'>Info Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-containedInfo')
        })

        it('renders warning color', () => {
            render(<Button color='warning'>Warning Button</Button>)
            expect(screen.getByRole('button')).toHaveClass('MuiButton-containedWarning')
        })
    })

    it('renders fullWidth button', () => {
        render(<Button fullWidth>Full Width Button</Button>)
        expect(screen.getByRole('button')).toHaveClass('MuiButton-fullWidth')
    })

    it('renders disabled button', () => {
        render(<Button disabled>Disabled Button</Button>)
        expect(screen.getByRole('button')).toBeDisabled()
    })

    it('renders button without elevation', () => {
        render(<Button disableElevation>No Elevation Button</Button>)
        expect(screen.getByRole('button')).toHaveClass('MuiButton-disableElevation')
    })

    it('renders button with start icon', () => {
        render(<Button startIcon={<DeleteIcon data-testid='start-icon' />}>Delete</Button>)
        expect(screen.getByTestId('start-icon')).toBeInTheDocument()
        expect(screen.getByRole('button')).toHaveTextContent('Delete')
    })

    it('renders button with end icon', () => {
        render(<Button endIcon={<SendIcon data-testid='end-icon' />}>Send</Button>)
        expect(screen.getByTestId('end-icon')).toBeInTheDocument()
        expect(screen.getByRole('button')).toHaveTextContent('Send')
    })

    it('renders button with both start and end icons', () => {
        render(
            <Button startIcon={<DeleteIcon data-testid='start-icon' />} endIcon={<SendIcon data-testid='end-icon' />}>
                Both Icons
            </Button>
        )
        expect(screen.getByTestId('start-icon')).toBeInTheDocument()
        expect(screen.getByTestId('end-icon')).toBeInTheDocument()
        expect(screen.getByRole('button')).toHaveTextContent('Both Icons')
    })

    it('handles click events', () => {
        const handleClick = vi.fn()
        render(<Button onClick={handleClick}>Click Me</Button>)

        fireEvent.click(screen.getByRole('button'))
        expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('does not trigger click when disabled', () => {
        const handleClick = vi.fn()
        render(
            <Button disabled onClick={handleClick}>
                Disabled
            </Button>
        )

        fireEvent.click(screen.getByRole('button'))
        expect(handleClick).not.toHaveBeenCalled()
    })

    it('forwards additional props to MUI Button', () => {
        render(
            <Button data-testid='custom-button' aria-label='Custom aria label' tabIndex={-1}>
                Custom Props
            </Button>
        )

        const button = screen.getByTestId('custom-button')
        expect(button).toHaveAttribute('aria-label', 'Custom aria label')
        expect(button).toHaveAttribute('tabindex', '-1')
    })

    it('applies sx prop for custom styling', () => {
        render(<Button sx={{ marginTop: '16px' }}>Styled Button</Button>)

        const button = screen.getByRole('button')
        expect(button).toHaveStyle({ marginTop: '16px' })
    })

    it('renders without ripple effect when disableRipple is true', () => {
        render(<Button disableRipple>No Ripple</Button>)
        const button = screen.getByRole('button')

        // MUI adds a TouchRipple component when ripple is enabled
        // When disabled, it shouldn't have the ripple root
        const rippleRoot = button.querySelector('.MuiTouchRipple-root')
        expect(rippleRoot).not.toBeInTheDocument()
    })

    it('renders with proper type attribute', () => {
        render(<Button type='submit'>Submit Button</Button>)
        expect(screen.getByRole('button')).toHaveAttribute('type', 'submit')
    })
})
