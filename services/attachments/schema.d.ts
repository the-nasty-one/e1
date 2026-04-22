export type paths = {
    "/Attachment": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description name */
                    name?: string;
                };
            };
        };
    };
    "/Attachment/DocumentGroup": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["NewDocumentGroupRequest"];
                    "application/json": components["schemas"]["NewDocumentGroupRequest"];
                    "text/json": components["schemas"]["NewDocumentGroupRequest"];
                    "application/*+json": components["schemas"]["NewDocumentGroupRequest"];
                };
            };
        };
    };
    "/Attachment/DocumentGroup/Summary": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description name */
                    name?: string;
                };
            };
        };
    };
    "/Attachment/DocumentGroup/{id}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description id */
                    id: string;
                };
            };
        };
        put: {
            parameters: {
                query?: {
                    /** @description attachmentId */
                    attachmentId?: number;
                };
                path: {
                    /** @description id */
                    id: string;
                };
            };
        };
        delete: {
            parameters: {
                path: {
                    /** @description id */
                    id: string;
                };
            };
        };
    };
    "/Attachment/Download/{attachmentId}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description attachmentId */
                    attachmentId: number;
                };
            };
        };
    };
    "/Attachment/Document/{id}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description id */
                    id: number;
                };
            };
        };
        delete: {
            parameters: {
                path: {
                    /** @description id */
                    id: number;
                };
            };
        };
    };
    "/Attachment/Document": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description searchTerm */
                    searchTerm?: string;
                };
            };
        };
    };
    "/Attachment/Reference/{referenceId}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description referenceId */
                    referenceId: string;
                };
            };
        };
    };
    "/Attachment/Document/Upload": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["DocumentUploadRequest"];
                    "application/json": components["schemas"]["DocumentUploadRequest"];
                    "text/json": components["schemas"]["DocumentUploadRequest"];
                    "application/*+json": components["schemas"]["DocumentUploadRequest"];
                };
            };
        };
    };
    "/Feedback": {
        parameters: {};
        get: {
            parameters: {};
        };
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["GenericFeedback"];
                    "application/json": components["schemas"]["GenericFeedback"];
                    "text/json": components["schemas"]["GenericFeedback"];
                    "application/*+json": components["schemas"]["GenericFeedback"];
                };
            };
        };
        delete: {
            parameters: {};
        };
    };
    "/Feedback/{feedbackId}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description feedbackId */
                    feedbackId: number;
                };
            };
        };
        delete: {
            parameters: {
                path: {
                    /** @description feedbackId */
                    feedbackId: number;
                };
            };
        };
    };
    "/Feedback/RequestId/{requestId}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description requestId */
                    requestId: string;
                };
            };
        };
    };
    "/Feedback/AssignedCardId/{assignedCardId}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description assignedCardId */
                    assignedCardId: string;
                };
            };
        };
    };
    "/Feedback/{feedbackId}/AssignedCardId": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description assignedCardId */
                    assignedCardId?: string;
                };
                path: {
                    /** @description feedbackId */
                    feedbackId: number;
                };
            };
        };
    };
    "/Feedback/{feedbackId}/Resolved": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description resolved */
                    resolved?: boolean;
                };
                path: {
                    /** @description feedbackId */
                    feedbackId: number;
                };
            };
        };
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        DocumentUploadRequest: {
            fileContent?: string | null;
            mimeType?: string | null;
            fileName?: string | null;
            description?: string | null;
            documentGroupName?: string | null;
            targetTable?: string | null;
            keyField?: string | null;
            /** Format: uuid */
            uniqueAttchID?: string;
        };
        GenericFeedback: {
            issue?: boolean;
            feedback?: string | null;
            endPoint?: string | null;
            /** Format: uuid */
            requestId?: string | null;
            /** Format: date-time */
            timestamp?: string | null;
            projectKey?: string | null;
            assignedCardId?: string | null;
            consoleErrors?: string[] | null;
        };
        NewDocumentGroupRequest: {
            name?: string | null;
            attachments?: number[] | null;
        };
    };
};
export type operations = Record<string, never>;
