import { Responsive } from '@auxidus/components/conditional/responsive/responsive'
import * as viewportModule from '@auxidus/hooks/use-viewport'
import { render, screen } from '@testing-library/react'
import { vi } from 'vitest'

describe('Responsive', () => {
    it('renders mobile component when isMobile is true', () => {
        vi.spyOn(viewportModule, 'useViewport').mockReturnValue({ isMobile: true })
        render(<Responsive desktop={<span>Desktop</span>} mobile={<span>Mobile</span>} />)
        expect(screen.getByText('Mobile')).toBeInTheDocument()
    })

    it('renders desktop component when isMobile is false', () => {
        vi.spyOn(viewportModule, 'useViewport').mockReturnValue({ isMobile: false })
        render(<Responsive desktop={<span>Desktop</span>} mobile={<span>Mobile</span>} />)
        expect(screen.getByText('Desktop')).toBeInTheDocument()
    })
})
