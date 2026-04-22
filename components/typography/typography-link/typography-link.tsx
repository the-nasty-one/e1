import { type FileRoutesByPath, Link, useLinkProps } from '@tanstack/react-router'
import { memo } from 'react'

type T_TypographyLinkProps = React.PropsWithChildren<{ readonly from: keyof FileRoutesByPath; readonly to: keyof FileRoutesByPath }>
export const TypographyLink = memo(function RenderTypographyLink({ from, to, children }: T_TypographyLinkProps) {
    const linkProps = useLinkProps({ from, to }) // determines the full url path

    return (
        <Link from={from} to={to} {...linkProps}>
            {children}
        </Link>
    )
})
