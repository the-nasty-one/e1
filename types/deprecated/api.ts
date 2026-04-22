import type { AxiosResponse } from 'axios'

export type T_PatchOperation = 'replace' | 'add' | 'remove'
export interface T_PatchData {
    op: T_PatchOperation
    path: string
    value?: unknown
}

export interface T_ApiResponse<T> {
    status: number
    result: T | undefined
}
export interface T_ApiData<T> {
    status: number
    result: Record<string, T | undefined>
}

export type T_ApiDataPromise<T> = Promise<AxiosResponse<T_ApiData<T>>>
export type T_ApiResponsePromise<T> = Promise<AxiosResponse<T_ApiResponse<T>>>

export interface T_ApiMessage {
    messageBody: string
    messageSeverity: API_FLAG_LEVEL
}

export interface T_ApiFlag {
    passed: boolean
    message: string
    level: API_FLAG_LEVEL
    reasonCode: string
    throwOnFail?: boolean
}

export enum API_FLAG_LEVEL {
    NO_FLAGS = -1,
    INFO = 0,
    WARNING = 1,
    ERROR = 2,
    CRITICAL = 3,
}
