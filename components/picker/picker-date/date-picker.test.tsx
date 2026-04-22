import { render, screen } from '@testing-library/react'
import '@testing-library/jest-dom'
import { DatePicker } from '@auxidus/components/picker/picker-date/date-picker'
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import type React from 'react'

function TestWrapper({ children }: { readonly children: React.ReactNode }) {
    return <LocalizationProvider dateAdapter={AdapterDayjs}>{children}</LocalizationProvider>
}

describe('DatePicker', () => {
    const testLabel = 'Test Date Picker'

    it('renders with provided label', () => {
        render(
            <TestWrapper>
                <DatePicker label={testLabel} onChange={() => {}} />
            </TestWrapper>
        )
        expect(screen.getByLabelText(testLabel)).toBeInTheDocument()
    })
})
