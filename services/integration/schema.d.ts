export type paths = {
    '/customers/search': {
        parameters: {}
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    'X-Api-Version'?: string
                }
            }
            requestBody?: {
                content: {
                    'application/json-patch+json': components['schemas']['SearchCustomerRequest']
                    'application/json': components['schemas']['SearchCustomerRequest']
                    'text/json': components['schemas']['SearchCustomerRequest']
                    'application/*+json': components['schemas']['SearchCustomerRequest']
                }
            }
        }
    }

    '/customers/import': {
        parameters: {}
        post: {
            parameters: {}
            requestBody?: {
                content: {
                    'application/json-patch+json': components['schemas']['ImportCustomerRequest']
                    'application/json': components['schemas']['ImportCustomerRequest']
                    'text/json': components['schemas']['ImportCustomerRequest']
                    'application/*+json': components['schemas']['ImportCustomerRequest']
                }
            }
        }
    }
}

export type components = {
    schemas: {
        ImportCustomerRequest: { id: string; name: string }[]
        SearchCustomerRequest: { partialName: string }
    }
}
