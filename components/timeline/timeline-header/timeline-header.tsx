import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import { Typography } from '../../typography/typography'

const TIMES = Array.from({ length: 24 }, (_, i) => `${i % 12 || 12} ${i < 12 ? 'AM' : 'PM'}`)

export function TimelineHeader() {
    return (
        <TimelineHeaderRow>
            {TIMES.map((hour, i) => (
                <Typography key={hour} variant={'subtitle2'}>
                    {i !== 0 && hour}
                </Typography>
            ))}
        </TimelineHeaderRow>
    )
}

const TimelineHeaderRow = styled(Box)`
  display: grid;
  align-items: center;
  grid-template-columns: repeat(24, 1fr); // hourly increments
  padding-bottom: ${(props) => props.theme.spacing(1)};
`
