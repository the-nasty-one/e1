import { TimelineRow } from '@auxidus/components/timeline/timeline-row/timeline-row'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { render } from '@testing-library/react'
import dayjs from 'dayjs'

describe('TimelineRow', () => {
    it('renders without crashing', () => {
        render(
            <ThemeProvider theme={createTheme()}>
                <TimelineRow date={dayjs()} segments={[]} timelineEvents={[]} />
            </ThemeProvider>
        )
    })
})
