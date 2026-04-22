import { alpha, styled } from '@mui/material/styles'
import { type DateCalendarProps, DateCalendar as MuiDateCalendar } from '@mui/x-date-pickers/DateCalendar'
import { PickersDay, type PickersDayProps } from '@mui/x-date-pickers/PickersDay'
import type { Dayjs } from 'dayjs'
import type React from 'react'
import { type ReactElement, use, useCallback, useMemo, useState } from 'react'
import { AppContext } from '../../app/app-context'
import { TooltipTrigger } from '../tooltip/tooltip-trigger'
import { TooltipTypography } from '../tooltip/tooltip-typography'
import TooltipWrapper from '../tooltip/tooltip-wrapper'

type T_DateCalendarProps = Omit<DateCalendarProps<Date>, 'onChange'> & {
    readonly holidays?: { date: Dayjs; tooltipContents: React.ReactNode }[]
    readonly highlightFullWeek?: boolean
    readonly onChange: (newDate: Date | null) => void
}

interface T_CustomPickerDayProps extends PickersDayProps<Date> {
    readonly isSelected: boolean
    readonly isHovered: boolean
    readonly isInSameWeek: boolean
    readonly dayMoment: Dayjs
    readonly isHoliday: boolean
    readonly day: Date
}
const CustomPickersDay = styled(PickersDay, {
    shouldForwardProp: (prop) => prop !== 'isSelected' && prop !== 'isHovered' && prop !== 'isInSameWeek' && prop !== 'dayMoment' && prop !== 'isHoliday',
})<T_CustomPickerDayProps>(({ theme, isSelected, isHovered, isInSameWeek, dayMoment, isHoliday }) => {
    const dayOfWeek = dayMoment.format('dddd')
    const isSunday = dayOfWeek === 'Sunday'
    const isMonday = dayOfWeek === 'Monday'

    return {
        borderRadius: 0,
        ...(isHoliday
            ? {
                  '&:hover, &:focus': {
                      backgroundColor: alpha(theme.palette.success.main, isSelected ? 0.75 : 0.25),
                      color: isSelected ? theme.palette.success.contrastText : theme.palette.text.primary,
                  },
                  backgroundColor: alpha(theme.palette.success.main, isSelected ? 0.75 : 0.15),
                  color: isSelected ? theme.palette.success.contrastText : theme.palette.text.primary,
              }
            : isSelected
              ? {
                    '&:hover, &:focus': {
                        backgroundColor: theme.palette.primary.main,
                        color: theme.palette.primary.contrastText,
                        fontWeight: 500,
                    },
                    backgroundColor: theme.palette.primary.main,
                    color: theme.palette.primary.contrastText,
                    fontWeight: 500,
                }
              : isInSameWeek
                ? {
                      '&:hover, &:focus': {
                          backgroundColor: alpha(theme.palette.primary.light, 0.35),
                          color: theme.palette.text.primary,
                          fontWeight: 500,
                      },
                      backgroundColor: alpha(theme.palette.primary.main, 0.35),
                      color: theme.palette.text.primary,
                      fontWeight: 500,
                  }
                : isHovered
                  ? {
                        '&:hover, &:focus': {
                            backgroundColor: alpha(theme.palette.secondary.light, 0.75),
                            color: theme.palette.secondary.contrastText,
                        },
                        backgroundColor: theme.palette.divider,
                    }
                  : {}),

        ...(isHoliday && {}),

        ...(isSunday && {
            borderBottomRightRadius: theme.shape.borderRadius,
            borderTopRightRadius: theme.shape.borderRadius,
        }),
        ...(isMonday && {
            borderBottomLeftRadius: theme.shape.borderRadius,
            borderTopLeftRadius: theme.shape.borderRadius,
        }),
    }
}) as React.ComponentType<T_CustomPickerDayProps>

interface T_WeekHighlightDayProps extends PickersDayProps<Date> {
    readonly holidays?: { date: Dayjs; tooltipContents: React.ReactNode }[]
    readonly selectedDayjs?: Dayjs | null
    readonly hoveredDayjs?: Dayjs | null
    readonly day: Date
}

function WeekHighlightDay(props: T_WeekHighlightDayProps) {
    const { moment } = use(AppContext)
    const { holidays, day, selectedDayjs, hoveredDayjs, ...other } = props

    // Create the moment object for this day once
    const dayMoment = useMemo(() => moment(day), [moment, day])

    // Calculate properties based on memoized values
    const isSelected = useMemo(() => {
        if (!selectedDayjs) return false
        return dayMoment.isSame(selectedDayjs, 'day')
    }, [dayMoment, selectedDayjs])

    const isInSameWeek = useMemo(() => {
        if (!selectedDayjs) return false
        const weekStart = selectedDayjs.clone().startOf('week')
        const weekEnd = selectedDayjs.clone().endOf('week')
        return dayMoment.isSame(weekStart) || (dayMoment.isAfter(weekStart) && dayMoment.isBefore(weekEnd))
    }, [dayMoment, selectedDayjs])

    const isHovered = useMemo(() => {
        if (!hoveredDayjs) return false
        const weekStart = dayMoment.clone().startOf('week')
        const weekEnd = dayMoment.clone().endOf('week')
        return hoveredDayjs.isSame(weekStart) || (hoveredDayjs.isAfter(weekStart) && hoveredDayjs.isBefore(weekEnd))
    }, [dayMoment, hoveredDayjs])

    const isHoliday = useMemo(() => {
        return holidays?.some((holiday) => holiday.date.isSame(dayMoment, 'day')) ?? false
    }, [dayMoment, holidays])

    const Wrapper = useCallback(
        ({ children }: { readonly children: ReactElement }) =>
            isHoliday ? (
                <TooltipTrigger
                    tooltipContents={
                        <TooltipWrapper>
                            <TooltipTypography>{holidays?.find((holiday) => holiday.date.isSame(dayMoment, 'day'))?.tooltipContents}</TooltipTypography>
                        </TooltipWrapper>
                    }
                >
                    {children}
                </TooltipTrigger>
            ) : (
                children
            ),
        [isHoliday, holidays, dayMoment]
    )

    return (
        <Wrapper>
            <CustomPickersDay
                {...other}
                day={day}
                dayMoment={dayMoment}
                disableMargin
                isHoliday={isHoliday}
                isHovered={isHovered}
                isInSameWeek={isInSameWeek}
                isSelected={isSelected}
                selected={false}
                sx={{ px: 2.5 }}
            />
        </Wrapper>
    )
}

export function DateCalendar({ holidays = [], highlightFullWeek = false, onChange, value, ...dateCalendarProps }: T_DateCalendarProps) {
    const { moment } = use(AppContext)
    const valueDayjs = useMemo(() => (value ? moment(value) : null), [moment, value])
    const [hoveredDay, setHoveredDay] = useState<Date | null>(null)
    const hoveredDayjs = useMemo(() => (hoveredDay ? moment(hoveredDay) : null), [moment, hoveredDay])

    const showDaysOutsideCurrentMonth = useMemo(() => !valueDayjs?.isSame(valueDayjs?.startOf('week'), 'month'), [valueDayjs])

    // Only apply week highlighting if the prop is true
    if (highlightFullWeek) {
        return (
            <MuiDateCalendar
                onChange={onChange}
                showDaysOutsideCurrentMonth={showDaysOutsideCurrentMonth}
                value={value}
                {...dateCalendarProps}
                slotProps={{
                    day: (ownerState) => ({
                        holidays,
                        hoveredDayjs: hoveredDayjs,
                        onPointerEnter: () => setHoveredDay(ownerState.day),
                        onPointerLeave: () => setHoveredDay(null),
                        selectedDayjs: valueDayjs,
                    }),
                }}
                slots={{ day: WeekHighlightDay }}
            />
        )
    }

    // Default behavior without week highlighting
    return (
        <MuiDateCalendar
            onChange={onChange}
            showDaysOutsideCurrentMonth={showDaysOutsideCurrentMonth}
            value={value}
            {...dateCalendarProps}
            slotProps={{
                day: (ownerState) => ({
                    holidays,
                    hoveredDayjs: hoveredDayjs,
                    onPointerEnter: () => setHoveredDay(ownerState.day),
                    onPointerLeave: () => setHoveredDay(null),
                    selectedDayjs: valueDayjs,
                }),
            }}
            slots={{ day: WeekHighlightDay }}
        />
    )
}
