import { useViewport } from '@auxidus/hooks/use-viewport'
import { useTheme } from '@emotion/react'

interface T_SidenavLogoProps {
    readonly src: string
}
export const SidenavLogo = ({ src }: T_SidenavLogoProps) => {
    const { isMobile } = useViewport()
    const theme = useTheme()
    const h = isMobile ? theme.spacing(3) : 32
    const w = isMobile ? theme.spacing(3) : 32
    return <img alt='logo' height={h} src={src} width={w} />
}
