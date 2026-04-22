import { createStore } from '@xstate/store'
import { useSelector } from '@xstate/store/react'
import { nanoid } from 'nanoid'
import { toast } from 'react-toastify'

const toastStore = createStore({
    context: {
        toasts: [] as T_ToastNotification[],
    },
    emits: {
        addedToast: (payload: { toast: T_ToastNotification }) => {
            toast[payload.toast.type](payload.toast.message)
        },
    },
    on: {
        addToast: (context, payload: { toast: Omit<T_ToastNotification, 'id'> }, enqueue) => {
            const addedToast: T_ToastNotification = { ...payload.toast, id: nanoid() }
            enqueue.emit.addedToast({ toast: addedToast })

            return {
                ...context,
                toasts: [...context.toasts, addedToast],
            }
        },
        clearToasts: (context) => ({ ...context, toasts: [] }),
        removeToast: (context, payload: { toastId: string }) => ({
            ...context,
            toasts: context.toasts.filter((toast) => toast.id !== payload.toastId),
        }),
    },
})

export const useToasts = () => useSelector(toastStore, (state) => state.context.toasts)

export const toastStoreActions = {
    addToast: (toast: Omit<T_ToastNotification, 'id'>) => toastStore.send({ toast, type: 'addToast' }),
    clearToasts: () => toastStore.send({ type: 'clearToasts' }),
    removeToast: (toastId: string) => toastStore.send({ toastId, type: 'removeToast' }),
}

export type T_ToastNotification = {
    type: 'error' | 'success' | 'info' | 'warning'
    message: string
    id: string
}
