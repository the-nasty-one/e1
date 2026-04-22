import { FeedbackButton } from '@auxidus/components/button/button-feedback/feedback-button'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('FeedbackButton', () => {
    it('renders children correctly', () => {
        renderWithTheme(<FeedbackButton onClick={() => {}}>Click me</FeedbackButton>)
        expect(screen.getByRole('button', { name: 'Click me' })).toBeInTheDocument()
    })

    it('calls onClick handler when clicked', () => {
        const handleClick = vi.fn()
        renderWithTheme(<FeedbackButton onClick={handleClick}>Click me</FeedbackButton>)

        fireEvent.click(screen.getByRole('button'))
        expect(handleClick).toHaveBeenCalledTimes(1)
    })

    it('does not call onClick when disabled', () => {
        const handleClick = vi.fn()
        renderWithTheme(
            <FeedbackButton disabled onClick={handleClick}>
                Click me
            </FeedbackButton>
        )

        fireEvent.click(screen.getByRole('button'))
        expect(handleClick).not.toHaveBeenCalled()
    })

    it('shows tooltip with feedback message on hover', async () => {
        renderWithTheme(
            <FeedbackButton feedbackMessage='This is helpful feedback' onClick={() => {}}>
                Hover me
            </FeedbackButton>
        )

        const button = screen.getByRole('button')
        fireEvent.mouseOver(button)

        await waitFor(() => {
            expect(screen.getByText('This is helpful feedback')).toBeInTheDocument()
        })
    })

    it('passes through additional Button props', () => {
        renderWithTheme(
            <FeedbackButton color='primary' onClick={() => {}} size='large' variant='contained'>
                Styled Button
            </FeedbackButton>
        )

        const button = screen.getByRole('button')
        expect(button).toHaveClass('MuiButton-contained')
        expect(button).toHaveClass('MuiButton-containedPrimary')
        expect(button).toHaveClass('MuiButton-sizeLarge')
    })

    it('renders without tooltip when feedbackMessage is not provided', async () => {
        renderWithTheme(<FeedbackButton onClick={() => {}}>No tooltip</FeedbackButton>)

        const button = screen.getByRole('button')
        fireEvent.mouseOver(button)

        // Wait a bit to ensure no tooltip appears
        await new Promise((resolve) => setTimeout(resolve, 100))
        expect(screen.queryByRole('tooltip')).not.toBeInTheDocument()
    })

    it('maintains disabled state visually', () => {
        renderWithTheme(
            <FeedbackButton disabled onClick={() => {}}>
                Disabled Button
            </FeedbackButton>
        )

        const button = screen.getByRole('button')
        expect(button).toBeDisabled()
        expect(button).toHaveAttribute('disabled')
    })
})
