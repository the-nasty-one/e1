import { AXIOS_DEFAULTS } from '@auxidus/constants/configs/axios'
import { T_AxiosError } from '@auxidus/types/deprecated/libs'
import { OpenApiAxios } from '@web-bee-ru/openapi-axios'
import axios from 'axios'
import mitt from 'mitt'
import { paths as T_ApiSchema } from './schema'

const axiosInstance = axios.create({
    ...AXIOS_DEFAULTS,
    baseURL: `${window.location.origin}/api/attachments`,
})

export const emitter = mitt<Record<number, T_AxiosError>>()

axiosInstance.interceptors.response.use(
    (response) => response,
    (error: T_AxiosError) => {
        const status = error.response?.status
        if (status && Number.isInteger(status)) {
            switch (status) {
                case 401: {
                    window.location.replace(`${location.origin}/account/login`)
                    break
                }

                default: {
                    break
                }
            }
        }
    }
)

const openapiClient: OpenApiAxios<T_ApiSchema, 'fetch'> = new OpenApiAxios(axiosInstance, {
    validStatus: 'fetch',
})

export const attachmentsApi = {
    axiosInstance,
    openapiClient,
}
