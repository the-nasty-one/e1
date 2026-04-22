import { monitorForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter'
import { reorder } from '@atlaskit/pragmatic-drag-and-drop/reorder'
import { triggerPostMoveFlash } from '@atlaskit/pragmatic-drag-and-drop-flourish/trigger-post-move-flash'
import { type Edge, extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge'
import { getReorderDestinationIndex } from '@atlaskit/pragmatic-drag-and-drop-hitbox/util/get-reorder-destination-index'
import * as liveRegion from '@atlaskit/pragmatic-drag-and-drop-live-region'
import type React from 'react'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { T_DndItemBase, T_DndItemEntry } from './drag-and-drop-list-context'
import { DndListContext, type T_DndListContext } from './drag-and-drop-list-context'
import { DndListItem } from './drag-and-drop-list-item'

export function DndList<T extends T_DndItemBase>({
    items,
    renderItem,
    onReorder,
}: {
    readonly items: T[]
    readonly renderItem: (index: number) => React.JSX.Element
    readonly onReorder: (newItems: T[]) => void
}) {
    const [listState, setListState] = useState<T_DndListState<T>>({
        items,
        lastCardMoved: null,
    })
    const [registry] = useState(getItemRegistry)
    const [instanceId] = useState(() => Symbol('instance-id'))

    const reorderItem = useCallback(
        ({ startIndex, indexOfTarget, closestEdgeOfTarget }: { startIndex: number; indexOfTarget: number; closestEdgeOfTarget: Edge }) => {
            const finishIndex = getReorderDestinationIndex({
                axis: 'vertical',
                closestEdgeOfTarget,
                indexOfTarget,
                startIndex,
            })

            if (finishIndex === startIndex) {
                return
            }

            const newItems = reorder({
                finishIndex,
                list: listState.items,
                startIndex,
            })

            onReorder(newItems)
        },
        [listState, onReorder]
    )

    useEffect(() => {
        return monitorForElements({
            canMonitor({ source }) {
                return isItemData(source.data) && source.data.instanceId === instanceId
            },
            onDrop({ location, source }) {
                const target = location.current.dropTargets[0]
                if (!target) {
                    return
                }

                const sourceData = source.data
                const targetData = target.data
                if (!isItemData(sourceData) || !isItemData(targetData)) {
                    return
                }

                const indexOfTarget = listState.items.findIndex((item) => item.id === targetData.item.id)
                if (indexOfTarget < 0) {
                    return
                }

                const closestEdgeOfTarget = extractClosestEdge(targetData)

                if (!closestEdgeOfTarget) {
                    return
                }

                reorderItem({
                    closestEdgeOfTarget,
                    indexOfTarget,
                    startIndex: sourceData.index,
                })
            },
        })
    }, [instanceId, listState.items, reorderItem])

    useEffect(() => {
        if (listState.lastCardMoved === null) {
            return
        }

        const { item } = listState.lastCardMoved
        const element = registry.getElement(item.id)
        if (element) {
            triggerPostMoveFlash(element)
        }
    }, [listState.lastCardMoved, registry])

    useEffect(() => {
        setListState((currentState) => ({
            ...currentState,
            items,
        }))
    }, [items])

    useEffect(() => {
        return function cleanup() {
            liveRegion.cleanup()
        }
    }, [])

    const getListLength = useCallback(() => listState.items.length, [listState.items.length])

    const contextValue: T_DndListContext = useMemo(() => {
        return {
            getListLength,
            instanceId,
            registerItem: registry.register,
            reorderItem,
        }
    }, [registry.register, reorderItem, instanceId, getListLength])

    return (
        <DndListContext.Provider value={contextValue}>
            {listState.items.map((item, index) => (
                <DndListItem index={index} item={item} key={item.id} renderItem={renderItem} />
            ))}
        </DndListContext.Provider>
    )
}

const DND_LIST_KEY = Symbol('dnd-list')
interface T_DndListState<T extends T_DndItemBase> {
    items: T[]
    lastCardMoved: {
        item: T
        previousIndex: number
        currentIndex: number
        numberOfItems: number
    } | null
}
interface T_DndItemData<T extends T_DndItemBase> extends Record<string | symbol, unknown> {
    [DND_LIST_KEY]: true
    item: T
    index: number
    instanceId: symbol
}

function getItemRegistry() {
    const registry = new Map<string, HTMLElement>()

    function register({ itemId, element }: T_DndItemEntry) {
        registry.set(itemId, element)

        return function unregister() {
            registry.delete(itemId)
        }
    }

    function getElement(itemId: string): HTMLElement | null {
        return registry.get(itemId) ?? null
    }

    return { getElement, register }
}

function isItemData<T extends T_DndItemBase>(data: Record<string | symbol, unknown>): data is T_DndItemData<T> {
    return data[DND_LIST_KEY] === true
}
