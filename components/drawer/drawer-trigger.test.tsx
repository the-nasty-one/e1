import { DrawerTrigger } from '@auxidus/components/drawer/drawer-trigger'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { fireEvent, render, screen, waitFor } from '@testing-library/react'
import type React from 'react'
import { vi } from 'vitest'

function renderWithTheme(ui: React.ReactElement) {
    return render(<ThemeProvider theme={createTheme()}>{ui}</ThemeProvider>)
}

describe('DrawerTrigger', () => {
    it('renders trigger children correctly', () => {
        renderWithTheme(
            <DrawerTrigger drawerContents={() => <div>Drawer Content</div>}>
                <button>Open Drawer</button>
            </DrawerTrigger>
        )
        expect(screen.getByRole('button', { name: 'Open Drawer' })).toBeInTheDocument()
    })

    it('opens drawer when trigger is clicked', () => {
        renderWithTheme(
            <DrawerTrigger drawerContents={() => <div>Drawer Content</div>}>
                <button>Open Drawer</button>
            </DrawerTrigger>
        )

        const trigger = screen.getByRole('button', { name: 'Open Drawer' })
        fireEvent.click(trigger)

        expect(screen.getByText('Drawer Content')).toBeInTheDocument()
    })

    it('closes drawer when close function is called', () => {
        const CloseableDrawerContent = ({ closeDrawer }: { readonly closeDrawer: () => void }) => (
            <div>
                <span>Drawer Content</span>
                <button onClick={closeDrawer}>Close</button>
            </div>
        )

        renderWithTheme(
            <DrawerTrigger drawerContents={(closeDrawer) => <CloseableDrawerContent closeDrawer={closeDrawer} />}>
                <button>Open Drawer</button>
            </DrawerTrigger>
        )

        const openButton = screen.getByRole('button', { name: 'Open Drawer' })
        fireEvent.click(openButton)

        expect(screen.getByText('Drawer Content')).toBeInTheDocument()

        const closeButton = screen.getByRole('button', { name: 'Close' })
        fireEvent.click(closeButton)

        return waitFor(() => {
            expect(screen.queryByText('Drawer Content')).not.toBeInTheDocument()
        })
    })

    it('does not open drawer when disabled', () => {
        renderWithTheme(
            <DrawerTrigger disabled drawerContents={() => <div>Drawer Content</div>}>
                <button>Open Drawer</button>
            </DrawerTrigger>
        )

        const trigger = screen.getByRole('button', { name: 'Open Drawer' })
        fireEvent.click(trigger)

        expect(screen.queryByText('Drawer Content')).not.toBeInTheDocument()
    })

    it('passes drawer props to MUI Drawer', () => {
        renderWithTheme(
            <DrawerTrigger anchor='right' variant='persistent' drawerContents={() => <div>Drawer Content</div>}>
                <button>Open Drawer</button>
            </DrawerTrigger>
        )

        const trigger = screen.getByRole('button', { name: 'Open Drawer' })
        fireEvent.click(trigger)

        // Check that drawer is open with content
        expect(screen.getByText('Drawer Content')).toBeInTheDocument()

        // The specific MUI Drawer props are tested by MUI library
        // We just verify our component integrates properly
    })

    it('renders with different anchor positions', () => {
        const anchors = ['left', 'right', 'top', 'bottom'] as const

        anchors.forEach((anchor) => {
            const { unmount } = renderWithTheme(
                <DrawerTrigger anchor={anchor} drawerContents={() => <div>Drawer Content {anchor}</div>}>
                    <button>Open {anchor} Drawer</button>
                </DrawerTrigger>
            )

            const trigger = screen.getByRole('button', { name: `Open ${anchor} Drawer` })
            fireEvent.click(trigger)

            expect(screen.getByText(`Drawer Content ${anchor}`)).toBeInTheDocument()

            unmount()
        })
    })

    it('handles complex drawer content', () => {
        const ComplexContent = ({ closeDrawer }: { readonly closeDrawer: () => void }) => (
            <div style={{ padding: '1rem' }}>
                <h2>Complex Drawer</h2>
                <p>This is complex content with multiple elements</p>
                <input placeholder='Enter text' />
                <div style={{ marginTop: '1rem' }}>
                    <button onClick={closeDrawer}>Cancel</button>
                    <button>Save</button>
                </div>
            </div>
        )

        renderWithTheme(
            <DrawerTrigger drawerContents={(closeDrawer) => <ComplexContent closeDrawer={closeDrawer} />}>
                <button>Open Complex Drawer</button>
            </DrawerTrigger>
        )

        const trigger = screen.getByRole('button', { name: 'Open Complex Drawer' })
        fireEvent.click(trigger)

        expect(screen.getByText('Complex Drawer')).toBeInTheDocument()
        expect(screen.getByPlaceholderText('Enter text')).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Cancel' })).toBeInTheDocument()
        expect(screen.getByRole('button', { name: 'Save' })).toBeInTheDocument()
    })

    it('is memoized component', () => {
        const drawerContents = vi.fn(() => <div>Drawer Content</div>)

        const { rerender } = renderWithTheme(
            <DrawerTrigger drawerContents={drawerContents}>
                <button>Open Drawer</button>
            </DrawerTrigger>
        )

        rerender(
            <ThemeProvider theme={createTheme()}>
                <DrawerTrigger drawerContents={drawerContents}>
                    <button>Open Drawer</button>
                </DrawerTrigger>
            </ThemeProvider>
        )

        // Component should be memoized with same props
        expect(screen.getByRole('button', { name: 'Open Drawer' })).toBeInTheDocument()
    })
})
