import type { Edge } from '@atlaskit/pragmatic-drag-and-drop-hitbox/closest-edge'
import { createContext } from 'react'

export interface T_DndListContext {
    getListLength: () => number
    registerItem: (entry: T_DndItemEntry) => () => void
    reorderItem: (args: { startIndex: number; indexOfTarget: number; closestEdgeOfTarget: Edge }) => void
    instanceId: symbol
}
export const DndListContext = createContext<T_DndListContext>({
    getListLength() {
        return 0
    },
    instanceId: Symbol('instance-id'),
    registerItem() {
        return () => {}
    },
    reorderItem() {
        return
    },
})

// support types
export type T_DndItemPosition = 'first' | 'last' | 'middle' | 'only'
export type T_DndDraggableState = { type: 'idle' } | { type: 'preview'; container: HTMLElement } | { type: 'dragging' }
export interface T_DndItemEntry {
    itemId: string
    element: HTMLElement
}
export interface T_DndItemBase {
    id: string
}
