import { createStore } from '@xstate/store'
import { useSelector } from '@xstate/store/react'

const consoleErrorStore = createStore({
    context: {
        errors: [] as string[],
    },
    on: {
        addError: (context, payload: { error: string }) => ({
            ...context,
            errors: [...context.errors, payload.error],
        }),
        removeErrors: (context) => ({ ...context, errors: [] }),
    },
})

export const useConsoleErrors = () => useSelector(consoleErrorStore, (state) => state.context.errors)

export const consoleStoreActions = {
    addError: (error: string) => consoleErrorStore.trigger.addError({ error }),
    removeErrors: () => consoleErrorStore.trigger.removeErrors(),
}
