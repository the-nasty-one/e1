import { useViewport } from '@auxidus/hooks/use-viewport'
import { css } from '@emotion/react'
import styled from '@emotion/styled'
import KeyboardTabRoundedIcon from '@mui/icons-material/KeyboardTabRounded'
import StartRoundedIcon from '@mui/icons-material/StartRounded'
import Box from '@mui/material/Box'
import Collapse from '@mui/material/Collapse'
import Divider from '@mui/material/Divider'
import ListItemButton from '@mui/material/ListItemButton'
import { memo, useCallback, useEffect, useMemo, useState } from 'react'
import { TooltipTrigger } from '../tooltip/tooltip-trigger'

interface T_PageSidebarWrapperProps {
    readonly children: React.ReactNode
    readonly fullHeight?: boolean
}

export default memo(function PageSidebarWrapper({ children, fullHeight = true }: T_PageSidebarWrapperProps) {
    const { isMobile } = useViewport()

    const [isExpanded, setIsExpanded] = useState(true)

    const toggleExpanded = useCallback(() => setIsExpanded((prev) => !prev), [])
    const ToggleIcon = useMemo(() => (isExpanded ? KeyboardTabRoundedIcon : StartRoundedIcon), [isExpanded])

    const expandedContent = useMemo(() => {
        return (
            <ExpandedContent isMobile={isMobile} onClick={!isExpanded ? toggleExpanded : undefined}>
                {children}
            </ExpandedContent>
        )
    }, [children, isExpanded, isMobile, toggleExpanded])

    // reset sizing on view change
    useEffect(() => {
        setIsExpanded(!isMobile)
    }, [isMobile])

    return isMobile ? (
        expandedContent
    ) : (
        <Box
            sx={{
                backgroundColor: 'background.paper',
                display: 'flex',
                flexDirection: 'row',
                height: fullHeight ? (isMobile ? '100%' : '100vh') : 'inherit ',
                overflow: 'hidden',
                width: isMobile ? '100%' : 'auto',
            }}
        >
            <CollapsibleContainer>
                <Collapse
                    collapsedSize={'50px'}
                    in={isMobile ? true : isExpanded}
                    orientation='horizontal'
                    sx={{
                        '& .MuiCollapse-wrapperInner': {
                            contain: 'content',
                            willChange: 'transform',
                        },
                        height: '100%',
                        overflow: 'hidden',
                        width: isMobile ? '100%' : 'auto',
                    }}
                    timeout={150} // Reduce animation duration for better performance
                >
                    {expandedContent}
                </Collapse>

                {!isMobile && (
                    <>
                        <Divider flexItem />
                        <TooltipTrigger enterDelay={500} tooltipContents={isExpanded ? 'Collapse' : 'Expand'}>
                            <ListItemButton
                                onClick={toggleExpanded}
                                sx={{
                                    justifyContent: 'center',
                                    py: 3,
                                    width: 'inherit',
                                }}
                            >
                                <ToggleIcon css={isExpanded ? rotatedIconStyle : {}} htmlColor={'text.secondary'} />
                            </ListItemButton>
                        </TooltipTrigger>
                    </>
                )}
            </CollapsibleContainer>
            {!isMobile && <Divider flexItem orientation={'vertical'} />}
        </Box>
    )
})

const CollapsibleContainer = styled(Box)`
  position: relative;
  display: grid;
  grid-template-rows: 1fr auto auto;
  height: 100%;
  overflow: hidden;
  will-change: transform;
  contain: content;
  width: 100%;
`
const ExpandedContent = styled(Box)<{ isMobile: boolean }>`
  padding-top: ${(props) => props.theme.spacing(2)};
  width: ${(props) => (props.isMobile ? '100%' : '350px')};
  height: 100%;
  overflow: visible;
  will-change: transform;
  contain: content;
`
const rotatedIconStyle = css`
  transform: rotate(180deg);
`
