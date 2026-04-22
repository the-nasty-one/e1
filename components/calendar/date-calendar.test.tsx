import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs'
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider'
import { fireEvent, render, screen } from '@testing-library/react'
import { DateCalendar } from '@auxidus/components/calendar/date-calendar'
import dayjs from 'dayjs'
import type React from 'react'
import { vi } from 'vitest'

function TestWrapper({ children }: { readonly children: React.ReactNode }) {
    return <LocalizationProvider dateAdapter={AdapterDayjs}>{children}</LocalizationProvider>
}

describe('DateCalendar', () => {
    it('renders with default props', () => {
        render(
            <TestWrapper>
                <DateCalendar onChange={() => {}} />
            </TestWrapper>
        )

        const currentMonth = dayjs().format('MMMM YYYY')
        expect(screen.getByText(currentMonth, { exact: false })).toBeInTheDocument()
    })

    it('calls onChange when a date is selected', () => {
        const onChange = vi.fn()
        render(
            <TestWrapper>
                <DateCalendar onChange={onChange} />
            </TestWrapper>
        )

        const dayButton = screen.getByRole('gridcell', { name: /15/ })
        fireEvent.click(dayButton)
        expect(onChange).toHaveBeenCalled()
    })
})
