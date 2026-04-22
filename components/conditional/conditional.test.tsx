import { Conditional } from '@auxidus/components/conditional/conditional'
import { render, screen } from '@testing-library/react'

describe('Conditional', () => {
    it('renders ifTrue when condition is true', () => {
        render(<Conditional if={true} then={<span>True</span>} />)
        expect(screen.getByText('True')).toBeInTheDocument()
    })

    it('renders ifFalse when condition is false', () => {
        render(<Conditional if={false} then={<span>True</span>} />)
        expect(screen.queryByText('True')).not.toBeInTheDocument()
    })
})
