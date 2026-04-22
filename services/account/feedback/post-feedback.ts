import { consoleStoreActions, useConsoleErrors } from '@auxidus/stores/console-store'
import { toastStoreActions } from '@auxidus/stores/toast-store'
import type { T_ApiData } from '@auxidus/types/deprecated/api'
import { useMutation } from '@tanstack/react-query'
import axios from 'axios'

const projectKey = import.meta.env.client_id ?? window.location.origin.split('//')[1] + window.location.search
export function usePostFeedback() {
    const consoleWarnings = useConsoleErrors()

    return useMutation({
        mutationFn: async (args: { feedback: string }) => {
            const response = await axios.post<T_ApiData<string[]>>(`${window.location.origin}/api/Feedback`, {
                feedbackText: consoleWarnings.reduce((prev, curr) => `${prev}\n${curr}`, args.feedback),
                issue: true,
                projectKey,
                route: window.location.href,
            })

            return response.status === 200 || response.status === 202
        },
        onSuccess: (_) => {
            consoleStoreActions.removeErrors()
            toastStoreActions.addToast({ message: 'Message sent successfully.', type: 'success' })
        },
    })
}
