import { useMemo } from 'react'

type T_ConditionalProps = {
    readonly if: boolean
    readonly then: React.ReactNode
}
export function Conditional({ ...props }: T_ConditionalProps) {
    return useMemo(() => (props.if ? props.then : null), [props.if, props.then])
}
