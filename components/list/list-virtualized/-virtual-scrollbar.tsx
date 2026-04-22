import Box, { type BoxProps } from '@mui/material/Box'
import Divider from '@mui/material/Divider'
import { type JSX, memo, useCallback, useEffect, useLayoutEffect, useRef } from 'react'
import Scrollbars from 'react-custom-scrollbars-2'
import { useVirtual } from 'react-virtual'

interface T_VirtualListProps<T extends string | number> {
    readonly ids: T[]
    readonly hasDivider?: boolean
    readonly overscan?: number
    readonly renderRow: (args: { id: T extends string ? string : number }) => JSX.Element
}

type T_ItemMeasurerProps = BoxProps & {
    readonly measure: (el: HTMLElement) => void
}

const ItemMeasurer = ({ children, measure, ...restProps }: T_ItemMeasurerProps) => {
    const roRef = useRef<ResizeObserver | null>(null)
    const elRef = useRef<HTMLElement | null>(null)

    const measureRef = useRef(measure)
    measureRef.current = measure

    const refSetter = useCallback((el: HTMLElement) => {
        const ro = roRef.current

        if (ro !== null && elRef.current !== null) {
            ro.unobserve(elRef.current)
        }

        elRef.current = el

        if (ro !== null && elRef.current !== null) {
            ro.observe(elRef.current)
        }
    }, [])

    useLayoutEffect(() => {
        const update = () => {
            if (elRef.current) {
                measureRef.current(elRef.current)
            }
        }

        // sync measure for initial render ?
        update()

        const ro = roRef.current ? roRef.current : new ResizeObserver(update)

        const el = elRef.current
        if (el !== null) {
            ro.observe(el)
        }
        roRef.current = ro

        return () => {
            ro.disconnect()
        }
    }, [])

    return (
        <Box ref={refSetter} {...restProps}>
            {children}
        </Box>
    )
}

function RenderVirtualList<T extends string | number>({ ids, hasDivider = false, renderRow: RowComponent, overscan = 10 }: T_VirtualListProps<T>) {
    const scrollbarsRef = useRef<(Scrollbars & { view: HTMLDivElement }) | null>(null)
    const parentRef = useRef<HTMLDivElement | null>(null)

    // Update parentRef when scrollbarsRef changes
    useEffect(() => {
        if (scrollbarsRef.current) {
            parentRef.current = scrollbarsRef.current.view as HTMLDivElement
        }
    }, [])

    const rowVirtualizer = useVirtual({
        overscan,
        parentRef,
        size: ids.length,
    })

    return (
        <Scrollbars ref={scrollbarsRef}>
            <div
                style={{
                    height: `${rowVirtualizer.totalSize}px`,
                    position: 'relative',
                }}
            >
                {rowVirtualizer.virtualItems.map((virtualRow) => {
                    const isLast = virtualRow.index === rowVirtualizer.virtualItems.length - 1

                    return (
                        <ItemMeasurer
                            key={virtualRow.index}
                            measure={(el) => {
                                virtualRow.measureRef(el)
                            }}
                            style={{
                                left: 0,
                                position: 'absolute',
                                top: 0,
                                transform: `translateY(${virtualRow.start}px)`, //translateX(${virtualColumn.start}px)
                                width: `100%`,
                            }}
                        >
                            <div
                                style={{
                                    height: `${rowVirtualizer.virtualItems[virtualRow.index]?.size}`,
                                    width: `100%`, //${columns[virtualColumn.index]}px
                                }}
                            >
                                {!!hasDivider && <Divider />}
                                <RowComponent id={ids[virtualRow.index] as unknown as T extends string ? string : number} />
                                {!!hasDivider && !!isLast && <Divider />}
                            </div>
                        </ItemMeasurer>
                    )
                })}
            </div>
        </Scrollbars>
    )
}

export const VirtualList = memo(RenderVirtualList) as typeof RenderVirtualList
