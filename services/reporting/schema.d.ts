export type paths = {
    "/Notifications": {
        parameters: {};
        get: {
            parameters: {};
        };
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateNotificationRequest"];
                    "application/json": components["schemas"]["CreateNotificationRequest"];
                    "text/json": components["schemas"]["CreateNotificationRequest"];
                    "application/*+json": components["schemas"]["CreateNotificationRequest"];
                };
            };
        };
    };
    "/Notifications/{notificationId}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description notificationId */
                    notificationId: string;
                };
            };
        };
        delete: {
            parameters: {
                path: {
                    /** @description notificationId */
                    notificationId: string;
                };
            };
        };
        patch: {
            parameters: {
                path: {
                    /** @description notificationId */
                    notificationId: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["Operation"][];
                    "application/json": components["schemas"]["Operation"][];
                    "text/json": components["schemas"]["Operation"][];
                    "application/*+json": components["schemas"]["Operation"][];
                };
            };
        };
    };
    "/Notifications/Application": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description application */
                    application?: string;
                };
            };
        };
    };
    "/Notifications/Role": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description role */
                    role?: string;
                };
            };
        };
    };
    "/Notifications/Permission": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description permission */
                    permission?: string;
                };
            };
        };
    };
    "/Notifications/User": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description user */
                    user?: string;
                };
            };
        };
    };
    "/Notifications/Expiration": {
        parameters: {};
        delete: {
            parameters: {};
        };
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        /**
         * Format: int32
         * @enum {integer}
         */
        BroadcastBehavior: 0 | 1 | 2 | 3;
        CreateNotificationRequest: {
            message?: string | null;
            type?: components["schemas"]["LevelSeverity"];
            readonly inlineData?: string | null;
            readonly inlineDetails?: string | null;
            readonly inlineActionClose?: string | null;
            readonly inlineActionOk?: string | null;
            readonly inlineActionReview?: string | null;
            readonly inlineActionX?: string | null;
            readonly inlineActionCheckmark?: string | null;
            actions?: components["schemas"]["InlineActions"];
            broadcastBehavior?: components["schemas"]["BroadcastBehavior"];
            applications?: string | null;
            roles?: string | null;
            permissions?: string | null;
            users?: string | null;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        InlineActions: 0 | 1 | 4 | 8 | 16 | 25;
        /**
         * Format: int32
         * @enum {integer}
         */
        LevelSeverity: 0 | 1 | 2 | 3;
        Operation: {
            operationType?: components["schemas"]["OperationType"];
            path?: string | null;
            op?: string | null;
            from?: string | null;
            value?: unknown;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        OperationType: 0 | 1 | 2 | 3 | 4 | 5 | 6;
    };
};
export type operations = Record<string, never>;
