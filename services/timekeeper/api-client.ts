import { AXIOS_DEFAULTS } from '@auxidus/constants/configs/axios'
import { T_AxiosError } from '@auxidus/types/deprecated/libs'
import { OpenApiAxios } from '@web-bee-ru/openapi-axios'
import axios from 'axios'
import mitt from 'mitt'
import { paths as T_ApiSchema } from './schema'

export const axiosInstance = axios.create({
    ...AXIOS_DEFAULTS,
    baseURL: `${window.location.origin}/api/timekeeper`,
})
export const emitter = mitt<Record<number | 'genericError', T_AxiosError>>()

axiosInstance.interceptors.response.use(
    (response) => response,
    (error: T_AxiosError) => {
        const status = error.response?.status

        if (status && Number.isInteger(status)) {
            if (status === 401) {
                window.location.replace(`${location.origin}/account/login`)
                return
            }
            // timekeeper error codes
            if ([441, 442, 443].includes(status)) emitter.emit(status, error)
            // generic error codes
            else if ([400, 402].includes(status) || (status > 404 && status < 441) || (status > 443 && status < 500)) emitter.emit('genericError', error)
        }
    }
)
const openapiClient: OpenApiAxios<T_ApiSchema, 'fetch'> = new OpenApiAxios(axiosInstance, {
    validStatus: 'fetch',
})

export const timekeeperApi = {
    axiosInstance,
    emitter,
    openapiClient,
}
