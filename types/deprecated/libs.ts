import type { AxiosError } from 'axios'

export type T_AxiosErrorMessage = { messageBody?: string }
export type T_AxiosError = AxiosError & {
    code: AxiosError['code']
    config: AxiosError['config']
    message: AxiosError['message']
    name: AxiosError['name']
    request: AxiosError['request']
    isAxiosError?: boolean
    response?: {
        status: number
        data: unknown & {
            messages?: T_AxiosErrorMessage[]
        }
    }
}

export type T_DndItemPosition = 'first' | 'last' | 'middle' | 'only'
export type T_DndDraggableState = { type: 'idle' } | { type: 'preview'; container: HTMLElement } | { type: 'dragging' }
export interface T_DndItemEntry {
    itemId: string
    element: HTMLElement
}
export interface T_DndItemBase {
    id: string
}

export interface T_Toast {
    message: string
    type: 'success' | 'error' | 'warning' | 'info'
}
