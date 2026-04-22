import styled from '@emotion/styled'
import Box from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import { useTheme } from '@mui/material/styles'
import type { Dayjs } from 'dayjs'
import { Fragment, useMemo } from 'react'
import { TooltipTrigger } from '../../tooltip/tooltip-trigger'
import { Typography } from '../../typography/typography'

export type T_TimelineColor = 'error' | 'warning' | 'info' | 'success' | 'disabled' | undefined

export type T_TimelineEvent = {
    readonly time: Dayjs
    readonly description: string
    readonly color: T_TimelineColor
}

export type T_TimelineSegment = {
    readonly startTime: Dayjs
    readonly endTime: Dayjs
    readonly title: string
    readonly description: string
    readonly color?: T_TimelineColor
    readonly onClick: () => void
}

export type T_TimelineRowProps = {
    readonly segments: T_TimelineSegment[]
    readonly timelineEvents: T_TimelineEvent[]
    readonly date: Dayjs
}

const TIMES = Array.from({ length: 24 }, (_, i) => `${i % 12 || 12} ${i < 12 ? 'AM' : 'PM'}`)

export function TimelineRow({ segments = [], timelineEvents = [], date }: T_TimelineRowProps) {
    const theme = useTheme()

    const timelineSegments = useMemo(() => {
        if (segments.length > 0) {
            const updatedSegments = segments.reduce<
                {
                    start: number
                    title: string
                    description: string
                    end: number
                    span: number
                    color: T_TimelineSegment['color']
                    onClick: () => void
                }[]
            >((acc, segment) => {
                const start = segment.startTime.diff(date.startOf('day'), 'minutes')
                const end = segment.endTime.diff(date.startOf('day'), 'minutes')
                const span = end - start

                acc.push({
                    color: segment.color,
                    description: segment.description,
                    end,
                    onClick: () => {
                        segment.onClick()
                    },
                    span,
                    start,
                    title: segment.title,
                })
                return acc
            }, [])

            updatedSegments.sort((a, b) => a.start - b.start)
            const newItems = [] as {
                start: number
                title: string
                description: string
                end: number
                span: number
                color: T_TimelineSegment['color']
                onClick: () => void
            }[]

            for (let i = 0; i < updatedSegments.length; i++) {
                const segment = updatedSegments[i]
                const nextSegment = updatedSegments[i + 1]

                if (segment) {
                    if (i === 0 && segment.start > 0) {
                        newItems.push({
                            color: undefined,
                            description: '',
                            end: segment.start,
                            onClick: () => {},
                            span: segment.start,
                            start: 0,
                            title: '',
                        })
                    }
                    if (i === updatedSegments.length - 1 && segment.end < 1440) {
                        newItems.push({
                            color: undefined,
                            description: '',
                            end: 1440,
                            onClick: () => {},
                            span: 1440 - segment.end,
                            start: segment.end,
                            title: '',
                        })
                    }
                    if (nextSegment && segment.end !== nextSegment.start) {
                        newItems.splice(i + 1, 0, {
                            color: undefined,
                            description: '',
                            end: nextSegment.start,
                            onClick: () => {},
                            span: nextSegment.start - segment.end,
                            start: segment.end,
                            title: '',
                        })
                    }
                }
            }

            return [...updatedSegments, ...newItems].sort((a, b) => a.start - b.start)
        }

        return [
            {
                color: undefined,
                description: '',
                end: 1440,
                onClick: () => {},
                span: 1440,
                start: 0,
                title: '',
            },
        ]
    }, [date, segments])

    const timelineMarkers = useMemo(() => {
        if (timelineEvents.length > 0) {
            const updatedEvents = timelineEvents.reduce<
                {
                    start: number
                    time?: Dayjs
                    span: number
                    description: string
                    color: T_TimelineEvent['color']
                }[]
            >((acc, timelineEvent) => {
                const start = timelineEvent.time.diff(date.startOf('day'), 'minutes')

                acc.push({
                    color: timelineEvent.color,
                    description: timelineEvent.description,
                    span: 1,
                    start,
                    time: timelineEvent.time,
                })
                return acc
            }, [])

            updatedEvents.sort((a, b) => a.start - b.start)
            const newItems = [] as {
                start: number
                span: number
                time?: Dayjs
                description: string
                color: T_TimelineEvent['color']
            }[]

            for (let i = 0; i < updatedEvents.length; i++) {
                const event = updatedEvents[i]
                const nextEvent = updatedEvents[i + 1]
                if (event) {
                    if (i === 0 && event.start > 0) {
                        newItems.push({
                            color: undefined,
                            description: '',
                            span: event.start,
                            start: 0,
                        })
                    }
                    if (i === updatedEvents.length - 1 && event.start < 1440) {
                        newItems.push({
                            color: undefined,
                            description: '',
                            span: 1440 - (event.start + 1),
                            start: event.start,
                        })
                    }
                    if (nextEvent && event.start !== nextEvent.start) {
                        newItems.splice(i + 1, 0, {
                            color: undefined,
                            description: '',
                            span: nextEvent.start - (event.start + 1),
                            start: event.start,
                        })
                    }
                }
            }

            return [...updatedEvents, ...newItems].sort((a, b) => a.start - b.start)
        }

        return []
    }, [date, timelineEvents])

    return (
        <Box sx={{ position: 'relative', py: 1 }}>
            {/* grid lines */}
            <GridContainer>
                {TIMES.map((_, i) => (
                    <Divider key={i.toString()} orientation={'vertical'} sx={{ opacity: 0.5 }} variant={'middle'} />
                ))}
            </GridContainer>

            {/* timeline segments */}
            <TimelineRowWrapper>
                <TimelineRowGrid>
                    {timelineSegments.map((segment, i) => (
                        <Segment color={segment.color} key={i.toString()} onClick={segment.onClick} span={segment.span} start={segment.start}>
                            <SegmentInfo>
                                <Typography fontWeight={'bold'} variant={'body1'}>
                                    {segment.title}
                                </Typography>
                                <Typography>{segment.description}</Typography>
                            </SegmentInfo>
                        </Segment>
                    ))}
                </TimelineRowGrid>

                {/* timeline markers */}
                <TimelineRowGrid
                    sx={{
                        height: '100%',
                        pointerEvents: 'none',
                        position: 'absolute',
                        width: '100%',
                    }}
                >
                    {timelineMarkers.map((marker, i) =>
                        marker.color ? (
                            <TimelineMarker
                                color={marker.color}
                                key={i.toString()}
                                span={marker.span}
                                start={marker.start}
                                tooltipContents={
                                    <Box
                                        sx={{
                                            display: 'flex',
                                            flexDirection: 'column',
                                            py: 0.5,
                                            rowGap: 0.25,
                                        }}
                                    >
                                        <Typography color={theme.palette.common.white} fontWeight={'bold'} variant={'body1'}>
                                            {marker.description}
                                        </Typography>
                                        {!!marker.time && <Typography color={theme.palette.common.white}>{marker.time.format('h:mm A')}</Typography>}
                                    </Box>
                                }
                            >
                                <Fragment />
                            </TimelineMarker>
                        ) : (
                            // empty grid box for whitespace outside of time segments
                            <Box
                                height={'0'}
                                key={i.toString()}
                                sx={{
                                    gridColumn: `span ${marker.span} / span ${marker.span + marker.start}`,
                                }}
                            />
                        )
                    )}
                </TimelineRowGrid>
            </TimelineRowWrapper>
        </Box>
    )
}

const TimelineHeaderRow = styled(Box)`
  display: grid;
  align-items: center;
  grid-template-columns: repeat(24, 1fr); // hourly increments
`

const GridContainer = styled(TimelineHeaderRow)`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
`

const TimelineRowGrid = styled(Box)`
  display: grid;
  grid-template-columns: repeat(1440, 1fr); // 5-minute increments
`

const TimelineRowWrapper = styled(Box)`
  display: flex;
  flex-direction: column;
  position: relative;
`

const Segment = styled(Box)<{
    span: number
    start: number
    color: T_TimelineColor
    onClick: () => void
}>`
  display: grid;
  grid-template-columns: auto 1fr;
  grid-column: span ${(props) => props.span} / span
    ${(props) => props.span + props.start};
  visibility: ${(props) => (props.color ? 'visible' : 'hidden')};
  position: relative;
  padding-right: ${(props) => props.theme.spacing(0.5)};
  cursor: ${(props) => (props.color ? 'pointer' : 'unset')};

  &::before {
    content: "";
    position: absolute;
    top: 0;
    left: ${(props) => props.theme.spacing(0.5)};
    width: calc(100% - ${(props) => props.theme.spacing(1)});
    height: 100%;
    background-color: ${(props) => {
        if (!props.color) return 'transparent'
        return props.color === 'disabled' ? props.theme.palette.action.disabled : props.theme.palette[props.color as 'error' | 'warning' | 'info' | 'success'].main
    }};
    border-radius: ${(props) => props.theme.shape.borderRadius}px;
    opacity: 0.35;
  }
`

const SegmentInfo = styled(Box)`
  position: relative;
  z-index: 1;
  grid-column: 1 / span 2;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  padding-left: ${(props) => props.theme.spacing(1)};
`

const TimelineMarker = styled(TooltipTrigger)<{
    span: number
    start: number
    color: T_TimelineColor
}>`
  grid-column: span ${(props) => props.span} / span
    ${(props) => props.span + props.start};
  position: relative;
  display: flex;
  justify-content: center;
  pointer-events: auto;

  &::before {
    content: "";
    position: absolute;
    top: 0;
    height: 100%;
    width: 3px;
    background-color: ${(props) => {
        if (!props.color) return 'transparent'
        return props.color === 'disabled' ? props.theme.palette.action.disabled : props.theme.palette[props.color as 'error' | 'warning' | 'info' | 'success'].main
    }};
  }
`
