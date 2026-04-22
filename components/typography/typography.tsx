import MuiTypography, { type TypographyProps } from '@mui/material/Typography'
import { type CSSProperties, memo, useCallback } from 'react'

export type T_TypographyProps = TypographyProps & {
    readonly component?: 'a' | 'span' | 'div'
    readonly ellipseText?: boolean
    readonly href?: string
}

export const Typography = memo(function Typography({ children, component, href, ellipseText = true, fontSize, onClick, sx, ...typographyProps }: T_TypographyProps) {
    const onClickHandler = useCallback(
        (event: React.MouseEvent<HTMLSpanElement>) => {
            // navigation is handled externally via Link component
            if (href) event.preventDefault()
            onClick?.(event)
        },
        [href, onClick]
    )

    const textOverflow: CSSProperties['textOverflow'] = ellipseText ? 'ellipsis' : 'clip'
    const whiteSpace: CSSProperties['whiteSpace'] = ellipseText ? 'nowrap' : 'normal'
    const overflow: CSSProperties['overflow'] = ellipseText ? 'hidden' : 'visible'
    const resolvedComponent = component ?? (href ? 'a' : undefined)

    return (
        <MuiTypography
            {...typographyProps}
            {...(resolvedComponent && { component: resolvedComponent, href })}
            onClick={onClickHandler}
            sx={{
                fontSize,
                overflow,
                textOverflow,
                whiteSpace,
                ...(sx ?? {}),
            }}
        >
            {children}
        </MuiTypography>
    )
})
