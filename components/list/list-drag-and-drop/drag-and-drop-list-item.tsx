import { combine } from '@atlaskit/pragmatic-drag-and-drop/combine'
import { draggable, dropTargetForElements } from '@atlaskit/pragmatic-drag-and-drop/element/adapter'
import { pointerOutsideOfPreview } from '@atlaskit/pragmatic-drag-and-drop/element/pointer-outside-of-preview'
import { setCustomNativeDragPreview } from '@atlaskit/pragmatic-drag-and-drop/element/set-custom-native-drag-preview'
import { attachClosestEdge, type Edge, extractClosestEdge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge'
import { DropIndicator } from '@atlaskit/pragmatic-drag-and-drop-react-drop-indicator/box'
import styled from '@emotion/styled'
import { useContext, useEffect, useRef, useState } from 'react'
import invariant from 'tiny-invariant'
import type { T_DndDraggableState, T_DndItemBase } from './drag-and-drop-list-context'
import { DndListContext } from './drag-and-drop-list-context'

interface T_DndListItemProps<T extends T_DndItemBase> {
    readonly item: T
    readonly index: number
    readonly renderItem: (index: number) => React.JSX.Element
}

export function DndListItem<T extends T_DndItemBase>({ item, index, renderItem }: T_DndListItemProps<T>) {
    const { registerItem, instanceId, reorderItem } = useContext(DndListContext)

    const ref = useRef<HTMLDivElement>(null)
    const [closestEdge, setClosestEdge] = useState<Edge | null>(null)
    const [draggableState, setDraggableState] = useState<T_DndDraggableState>({ type: 'idle' })

    useEffect(() => {
        const element = ref.current
        invariant(element)

        const data = getItemData({ index, instanceId, item })
        function isItemData<T extends T_DndItemBase>(data: Record<string | symbol, unknown>): data is T_DndItemData<T> {
            return data[DND_ITEM_KEY] === true
        }

        return combine(
            registerItem({ element, itemId: item.id }),
            draggable({
                element: element,
                getInitialData: () => data,
                onDragStart() {
                    setDraggableState({ type: 'dragging' })
                },
                onDrop() {
                    setDraggableState({ type: 'idle' })
                },
                onGenerateDragPreview({ nativeSetDragImage }) {
                    setCustomNativeDragPreview({
                        getOffset: pointerOutsideOfPreview({
                            x: '16px',
                            y: '8px',
                        }),
                        nativeSetDragImage,
                        render({ container }) {
                            setDraggableState({ container, type: 'preview' })

                            return () => setDraggableState({ type: 'dragging' })
                        },
                    })
                },
            }),
            dropTargetForElements({
                canDrop({ source }) {
                    return isItemData(source.data) && source.data.instanceId === instanceId
                },
                element,
                getData({ input }) {
                    return attachClosestEdge(data, {
                        allowedEdges: ['top', 'bottom'],
                        element,
                        input,
                    })
                },
                onDrag({ self, source }) {
                    const isSource = source.element === element
                    if (isSource) {
                        setClosestEdge(null)
                        return
                    }

                    const closestEdge = extractClosestEdge(self.data)

                    const sourceIndex = source.data.index
                    invariant(typeof sourceIndex === 'number')

                    const isItemBeforeSource = index === sourceIndex - 1
                    const isItemAfterSource = index === sourceIndex + 1

                    const isDropIndicatorHidden = (isItemBeforeSource && closestEdge === 'bottom') || (isItemAfterSource && closestEdge === 'top')

                    if (isDropIndicatorHidden) {
                        setClosestEdge(null)
                        return
                    }

                    setClosestEdge(closestEdge)
                },
                onDragLeave() {
                    setClosestEdge(null)
                },
                onDrop(args) {
                    setClosestEdge(null)
                    if (closestEdge !== null) {
                        reorderItem({
                            closestEdgeOfTarget: closestEdge,
                            indexOfTarget: index,
                            startIndex: args.source.data?.index as number,
                        })
                    }
                },
            })
        )
    }, [instanceId, item, index, closestEdge, registerItem, reorderItem])

    return (
        <ListItemContainer ref={ref}>
            <ListItemWrapper isDragging={draggableState.type === 'dragging'}>{renderItem(index)}</ListItemWrapper>
            {closestEdge ? <DropIndicator edge={closestEdge} gap='1px' /> : null}
        </ListItemContainer>
    )
}

const ListItemContainer = styled.div`
    position: relative;
`
const ListItemWrapper = styled.div<{ isDragging: boolean }>`
    position: relative;
    opacity: ${(props) => (props.isDragging ? 0.4 : 1)};
`

const DND_ITEM_KEY = Symbol('dnd-item')
function getItemData<T extends T_DndItemBase>({ item, index, instanceId }: { item: T; index: number; instanceId: symbol }): T_DndItemData<T> {
    return {
        [DND_ITEM_KEY]: true,
        index,
        instanceId,
        item,
    }
}
interface T_DndItemData<T extends T_DndItemBase> extends Record<string | symbol, unknown> {
    [DND_ITEM_KEY]: true
    item: T
    index: number
    instanceId: symbol
}
