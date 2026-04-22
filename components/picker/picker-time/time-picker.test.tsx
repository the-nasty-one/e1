import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { TimePicker } from '@auxidus/components/picker/picker-time/time-picker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import type React from 'react'

function TestWrapper({ children }: { readonly children: React.ReactNode }) {
    return <LocalizationProvider dateAdapter={AdapterDayjs}>{children}</LocalizationProvider>
}

describe('TimePicker', () => {
    const testLabel = 'Test Time Picker'

    it('renders with provided label', () => {
        render(
            <TestWrapper>
                <TimePicker label={testLabel} onChange={() => {}} value={null} />
            </TestWrapper>
        )
        expect(screen.getByLabelText(testLabel)).toBeInTheDocument()
    })
})
