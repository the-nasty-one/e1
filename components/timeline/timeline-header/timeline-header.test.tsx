import { TimelineHeader } from '@auxidus/components/timeline/timeline-header/timeline-header'
import { createTheme, ThemeProvider } from '@mui/material/styles'
import { render } from '@testing-library/react'

describe('TimelineHeader', () => {
    it('renders without crashing', () => {
        render(
            <ThemeProvider theme={createTheme()}>
                <TimelineHeader />
            </ThemeProvider>
        )
    })
})
