import type { ToastContainerProps } from 'react-toastify'
import { Bounce } from 'react-toastify'

export const DEFAULT_TOAST_CONFIG = {
    autoClose: 5000,
    closeOnClick: true,
    draggable: false,
    hideProgressBar: false,
    newestOnTop: false,
    pauseOnFocusLoss: true,
    pauseOnHover: false,
    position: 'bottom-right',
    rtl: false,
    transition: Bounce,
} as ToastContainerProps
