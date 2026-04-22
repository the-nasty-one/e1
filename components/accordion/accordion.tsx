import styled from '@emotion/styled'
import AccordionMui from '@mui/material/Accordion'
import AccordionDetails from '@mui/material/AccordionDetails'
import AccordionSummary from '@mui/material/AccordionSummary'
import { useTheme } from '@mui/material/styles'
import type React from 'react'
import { useEffect, useState } from 'react'
import { ChevronDownIcon } from '../icon/icons/chevron-down'
import { Typography } from '../typography/typography'

export type T_InitialAccordionState = 'collapsed' | 'expanded'
export function Accordion(
    props: React.PropsWithChildren<{
        readonly collapsedSection: string | React.JSX.Element
        readonly isDisabled?: boolean
        readonly initialState?: T_InitialAccordionState
        readonly expanded?: boolean
        readonly setExpanded?: (newState: boolean) => void
    }>
) {
    const theme = useTheme()
    const [accordionState, setAccordionState] = useState<boolean>(props.initialState === 'expanded' || !!props.expanded)

    useEffect(() => {
        if (props.expanded === undefined || props.expanded === accordionState) {
            return
        }
        setAccordionState(props.expanded)
    }, [props.expanded, accordionState])

    const handleAccordionToggle = () => {
        props.setExpanded === undefined ? setAccordionState((prev) => !prev) : props.setExpanded(!accordionState)
    }

    return (
        <AccordionMui
            disabled={props.isDisabled}
            elevation={0}
            expanded={accordionState}
            onClick={handleAccordionToggle}
            sx={{ backgroundColor: theme.palette.background.paper }}
        >
            <AccordionSummary expandIcon={<ChevronDownIcon />}>
                <AccordionHeaderWrapper>
                    {typeof props.collapsedSection === 'string' ? <Typography variant={'body1'}>{props.collapsedSection}</Typography> : props.collapsedSection}
                </AccordionHeaderWrapper>
            </AccordionSummary>
            <AccordionDetails>{typeof props.children === 'string' ? <Typography variant={'body2'}>{props.children}</Typography> : props.children}</AccordionDetails>
        </AccordionMui>
    )
}

const AccordionHeaderWrapper = styled.div`
  display: flex;
  justify-content: flex-start;
  align-items: center;
  width: 100%;
`
