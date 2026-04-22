import { useMemo } from 'react'
import { useViewport } from '../../../hooks/use-viewport'

export function Responsive({ mobile, desktop }: { readonly mobile: React.ReactNode; readonly desktop: React.ReactNode }) {
    const { isMobile } = useViewport()
    return useMemo(() => (isMobile ? mobile : desktop), [isMobile, mobile, desktop])
}
