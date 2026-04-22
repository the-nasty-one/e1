export type paths = {
    "/Account": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description Name */
                    Name?: string;
                    /** @description PeriodStart */
                    PeriodStart?: string;
                    /** @description PeriodEnd */
                    PeriodEnd?: string;
                    /** @description AccountKeyString */
                    AccountKeyString?: string[];
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
        patch: {
            parameters: {
                query?: {
                    /** @description date */
                    date?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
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
    "/Account/WhereIn": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AccountsRequest"];
                    "application/json": components["schemas"]["AccountsRequest"];
                    "text/json": components["schemas"]["AccountsRequest"];
                    "application/*+json": components["schemas"]["AccountsRequest"];
                };
            };
        };
    };
    "/Account/{accountKeyString}/Areas": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/Shifts": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/DetermineShift": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description employeeNumber */
                    employeeNumber?: number;
                    /** @description clockIn */
                    clockIn?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/BudgetedPhaseCodes": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/Notes": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/Crew": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AddCrewRequest"];
                    "application/json": components["schemas"]["AddCrewRequest"];
                    "text/json": components["schemas"]["AddCrewRequest"];
                    "application/*+json": components["schemas"]["AddCrewRequest"];
                };
            };
        };
    };
    "/Account/{accountKeyString}/Foreman": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AddForemanRequest"];
                    "application/json": components["schemas"]["AddForemanRequest"];
                    "text/json": components["schemas"]["AddForemanRequest"];
                    "application/*+json": components["schemas"]["AddForemanRequest"];
                };
            };
        };
    };
    "/Account/{accountKeyString}/DefaultCrew": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/Cache/Clear": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/Settings/CopyFrom": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description accountKeyStringToCopy */
                    accountKeyStringToCopy?: string;
                    /** @description copyCrewSettings */
                    copyCrewSettings?: boolean;
                    /** @description copyShiftSettings */
                    copyShiftSettings?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/OpenPhaseCodes": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateOpenPhaseCodeRequest"];
                    "application/json": components["schemas"]["CreateOpenPhaseCodeRequest"];
                    "text/json": components["schemas"]["CreateOpenPhaseCodeRequest"];
                    "application/*+json": components["schemas"]["CreateOpenPhaseCodeRequest"];
                };
            };
        };
    };
    "/Account/{accountKeyString}/OpenPhaseCodes/PhaseCodeActivity": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description taskCode */
                    taskCode?: string;
                    /** @description areaCode */
                    areaCode?: string;
                    /** @description subAreaCode */
                    subAreaCode?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/DefaultCrew/AddMember": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AddCrewMemberRequest"];
                    "application/json": components["schemas"]["AddCrewMemberRequest"];
                    "text/json": components["schemas"]["AddCrewMemberRequest"];
                    "application/*+json": components["schemas"]["AddCrewMemberRequest"];
                };
            };
        };
    };
    "/Account/{accountKeyString}/Crew/{crewId}": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description crewId */
                    crewId: string;
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description crewId */
                    crewId: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/Crew/{crewId}/Member": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description crewId */
                    crewId: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AddCrewMemberRequest"];
                    "application/json": components["schemas"]["AddCrewMemberRequest"];
                    "text/json": components["schemas"]["AddCrewMemberRequest"];
                    "application/*+json": components["schemas"]["AddCrewMemberRequest"];
                };
            };
        };
    };
    "/Account/Crew/Members/{employeeNumber}/ScheduledDays": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Account/Crew/Members/{employeeNumber}/UnscheduledDays": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Account/{accountKeyString}/Crew/{crewId}/Member/{employeeNumber}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description crewId */
                    crewId: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Account/{accountKeyString}/ShiftSchedule": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ShiftSchedule"];
                    "application/json": components["schemas"]["ShiftSchedule"];
                    "text/json": components["schemas"]["ShiftSchedule"];
                    "application/*+json": components["schemas"]["ShiftSchedule"];
                };
            };
        };
    };
    "/Account/{accountKeyString}/ShiftSchedule/{shift}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description shift */
                    shift: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/Addresses": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ModifyJobAddressesRequest"];
                    "application/json": components["schemas"]["ModifyJobAddressesRequest"];
                    "text/json": components["schemas"]["ModifyJobAddressesRequest"];
                    "application/*+json": components["schemas"]["ModifyJobAddressesRequest"];
                };
            };
        };
    };
    "/Account/{accountKeyString}/Foreman/{foremanId}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description foremanId */
                    foremanId: number;
                };
            };
        };
    };
    "/Account/{accountKeyString}/PhasePercentComplete": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodDate */
                    periodDate?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Account/{accountKeyString}/PhasePercentComplete/{id}": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description percentComplete */
                    percentComplete?: number;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description id */
                    id: number;
                };
            };
        };
    };
    "/Company/Configuration": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description companyId */
                    companyId?: number;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateCompanyConfigurationRequest"];
                    "application/json": components["schemas"]["CreateCompanyConfigurationRequest"];
                    "text/json": components["schemas"]["CreateCompanyConfigurationRequest"];
                    "application/*+json": components["schemas"]["CreateCompanyConfigurationRequest"];
                };
            };
        };
    };
    "/Company/Configuration/Cache/Clear": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description companyId */
                    companyId?: number;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Configuration/{id}": {
        parameters: {};
        patch: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: string;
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
    "/Company/Configuration/{id}/DatabaseConnection": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateDatabaseConnectionRequest"];
                    "application/json": components["schemas"]["CreateDatabaseConnectionRequest"];
                    "text/json": components["schemas"]["CreateDatabaseConnectionRequest"];
                    "application/*+json": components["schemas"]["CreateDatabaseConnectionRequest"];
                };
            };
        };
    };
    "/Company/Tasks": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Tasks/ResetCache": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Foremen": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Foremen/ResetCache": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Employee": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Employee/{employeeNumber}/Replace": {
        parameters: {};
        post: {
            parameters: {
                query?: {
                    /** @description newEmployeeNumber */
                    newEmployeeNumber?: number;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Company/Employee/{employeeNumber}/Crews": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Company/Employee/AverageRatings": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Job/ExportProblemJobNotes": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Holiday": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description accountKeyString */
                    accountKeyString?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateNewHolidayRequest"];
                    "application/json": components["schemas"]["CreateNewHolidayRequest"];
                    "text/json": components["schemas"]["CreateNewHolidayRequest"];
                    "application/*+json": components["schemas"]["CreateNewHolidayRequest"];
                };
            };
        };
    };
    "/Company/Holiday/DateApplicable": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/Holiday/{holidayId}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description holidayId */
                    holidayId: number;
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description holidayId */
                    holidayId: number;
                };
            };
        };
        patch: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description holidayId */
                    holidayId: number;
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
    "/Company/Configuration/EarnCode": {
        parameters: {};
        /** @deprecated */
        get: {
            parameters: {
                query?: {
                    /** @description companyId */
                    companyId?: number;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Company/EarnCode": {
        parameters: {};
        /** @deprecated */
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
        /** @deprecated */
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateNewEarnCodeRequest"];
                    "application/json": components["schemas"]["CreateNewEarnCodeRequest"];
                    "text/json": components["schemas"]["CreateNewEarnCodeRequest"];
                    "application/*+json": components["schemas"]["CreateNewEarnCodeRequest"];
                };
            };
        };
    };
    "/Company/EarnCode/{earnCodeId}": {
        parameters: {};
        /** @deprecated */
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description earnCodeId */
                    earnCodeId: number;
                };
            };
        };
        /** @deprecated */
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description earnCodeId */
                    earnCodeId: number;
                };
            };
        };
        /** @deprecated */
        patch: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description earnCodeId */
                    earnCodeId: number;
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
    "/Configuration/Template": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description configType */
                    configType?: string;
                    /** @description name */
                    name?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Configuration/Template/{configurationTemplateId}": {
        parameters: {};
        patch: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description configurationTemplateId */
                    configurationTemplateId: string;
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
    "/Configuration/Authority/RoleClaims": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Departments": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Docusign": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateSignatureRequest"];
                    "application/json": components["schemas"]["CreateSignatureRequest"];
                    "text/json": components["schemas"]["CreateSignatureRequest"];
                    "application/*+json": components["schemas"]["CreateSignatureRequest"];
                };
            };
        };
    };
    "/Employee": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description name */
                    name?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Employee/ExtendedAbscence": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description startDate */
                    startDate?: string;
                    /** @description endDate */
                    endDate?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Employee/Condensed": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description name */
                    name?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Employee/WhereIn": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["EmployeesRequest"];
                    "application/json": components["schemas"]["EmployeesRequest"];
                    "text/json": components["schemas"]["EmployeesRequest"];
                    "application/*+json": components["schemas"]["EmployeesRequest"];
                };
            };
        };
    };
    "/Employee/WhereIn/NewHire": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["EmployeesRequest"];
                    "application/json": components["schemas"]["EmployeesRequest"];
                    "text/json": components["schemas"]["EmployeesRequest"];
                    "application/*+json": components["schemas"]["EmployeesRequest"];
                };
            };
        };
    };
    "/Employee/WhereIn/Condensed": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["EmployeesRequest"];
                    "application/json": components["schemas"]["EmployeesRequest"];
                    "text/json": components["schemas"]["EmployeesRequest"];
                    "application/*+json": components["schemas"]["EmployeesRequest"];
                };
            };
        };
    };
    "/Employee/{id}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: number;
                };
            };
        };
        patch: {
            parameters: {
                query?: {
                    /** @description pin */
                    pin?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: number;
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
    "/Employee/{newHireEmployeeNumber}/Link": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description vistaEmployeeNumber */
                    vistaEmployeeNumber?: number;
                    /** @description allowMergeWithInactive */
                    allowMergeWithInactive?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description newHireEmployeeNumber */
                    newHireEmployeeNumber: number;
                };
            };
        };
    };
    "/Employee/NewHire": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateNewHireRequest"];
                    "application/json": components["schemas"]["CreateNewHireRequest"];
                    "text/json": components["schemas"]["CreateNewHireRequest"];
                    "application/*+json": components["schemas"]["CreateNewHireRequest"];
                };
            };
        };
    };
    "/Employee/NewHire/{id}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: number;
                };
            };
        };
    };
    "/Employee/NewHire/MemberExtendedAbsence": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateNewHireMemberExtendedAbsenceRequest"];
                    "application/json": components["schemas"]["CreateNewHireMemberExtendedAbsenceRequest"];
                    "text/json": components["schemas"]["CreateNewHireMemberExtendedAbsenceRequest"];
                    "application/*+json": components["schemas"]["CreateNewHireMemberExtendedAbsenceRequest"];
                };
            };
        };
    };
    "/Employee/{employeeNumber}/IdentityVerification": {
        parameters: {};
        post: {
            parameters: {
                query?: {
                    /** @description pin */
                    pin?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Employee/{employeeNumber}/IdentityVerification/Cache/Clear": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Employee/{employeeNumber}/EmployeePreferences": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Employee/{employeeNumber}/LastLedgerEntry": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description CompanyId */
                    CompanyId?: number;
                    /** @description TypeDetail */
                    TypeDetail?: string;
                    /** @description AccountId */
                    AccountId?: string;
                    /** @description SubAccountId */
                    SubAccountId?: number;
                    /** @description Date */
                    Date?: string;
                    /** @description AssignedShift */
                    AssignedShift?: components["schemas"]["Shift"];
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Employee/WhereIn/LastLedgerEntry": {
        parameters: {};
        post: {
            parameters: {
                query?: {
                    /** @description CompanyId */
                    CompanyId?: number;
                    /** @description TypeDetail */
                    TypeDetail?: string;
                    /** @description AccountId */
                    AccountId?: string;
                    /** @description SubAccountId */
                    SubAccountId?: number;
                    /** @description Date */
                    Date?: string;
                    /** @description AssignedShift */
                    AssignedShift?: components["schemas"]["Shift"];
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": number[];
                    "application/json": number[];
                    "text/json": number[];
                    "application/*+json": number[];
                };
            };
        };
    };
    "/Employee/{employeeNumber}/EmployeeRating": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateEmployeeRatingRequest"];
                    "application/json": components["schemas"]["CreateEmployeeRatingRequest"];
                    "text/json": components["schemas"]["CreateEmployeeRatingRequest"];
                    "application/*+json": components["schemas"]["CreateEmployeeRatingRequest"];
                };
            };
        };
    };
    "/Employee/{employeeNumber}/EmployeeRating/{employeeRatingId}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                    /** @description employeeRatingId */
                    employeeRatingId: number;
                };
            };
        };
    };
    "/Employee/{employeeNumber}/EmployeeRating/{employeeRatingId}/Approve": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                    /** @description employeeRatingId */
                    employeeRatingId: number;
                };
            };
        };
    };
    "/Employee/{employeeNumber}/EmployeeRating/LastEmployeeRating": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Employee/LaborAllocation/PhaseActivity": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["UpdateLaborAllocationActivityRequest"];
                    "application/json": components["schemas"]["UpdateLaborAllocationActivityRequest"];
                    "text/json": components["schemas"]["UpdateLaborAllocationActivityRequest"];
                    "application/*+json": components["schemas"]["UpdateLaborAllocationActivityRequest"];
                };
            };
        };
    };
    "/Employee/CraftClassification/Import": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Employee/CraftClassification": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Employee/CraftClassification/{id}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: string;
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: string;
                };
            };
        };
        patch: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: string;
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
    "/EmployeePeriod": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                    /** @description AccountId */
                    AccountId?: string;
                    /** @description TypeDetail */
                    TypeDetail?: string;
                    /** @description SubAccountId */
                    SubAccountId?: number;
                    /** @description CompanyId */
                    CompanyId?: number;
                    /** @description AccountKeyString */
                    AccountKeyString?: string;
                    /** @description employeeNumber */
                    employeeNumber?: number[];
                    /** @description excludeEmployeeNumber */
                    excludeEmployeeNumber?: number[];
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["GetEmployeePeriodRequest"];
                    "application/json": components["schemas"]["GetEmployeePeriodRequest"];
                    "text/json": components["schemas"]["GetEmployeePeriodRequest"];
                    "application/*+json": components["schemas"]["GetEmployeePeriodRequest"];
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["DeleteEmployeePeriodsRequest"];
                    "application/json": components["schemas"]["DeleteEmployeePeriodsRequest"];
                    "text/json": components["schemas"]["DeleteEmployeePeriodsRequest"];
                    "application/*+json": components["schemas"]["DeleteEmployeePeriodsRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/PendingCertifications": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/EmployeePeriod/PendingApprovals": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/EmployeePeriod/{date}": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                    /** @description AccountId */
                    AccountId?: string;
                    /** @description TypeDetail */
                    TypeDetail?: string;
                    /** @description SubAccountId */
                    SubAccountId?: number;
                    /** @description CompanyId */
                    CompanyId?: number;
                    /** @description AccountKeyString */
                    AccountKeyString?: string;
                    /** @description employeeNumber */
                    employeeNumber?: number[];
                    /** @description excludeEmployeeNumber */
                    excludeEmployeeNumber?: number[];
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
        };
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["GetEmployeePeriodRequest"];
                    "application/json": components["schemas"]["GetEmployeePeriodRequest"];
                    "text/json": components["schemas"]["GetEmployeePeriodRequest"];
                    "application/*+json": components["schemas"]["GetEmployeePeriodRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/ApplyPay": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["EmployeesRequestWithAccount"];
                    "application/json": components["schemas"]["EmployeesRequestWithAccount"];
                    "text/json": components["schemas"]["EmployeesRequestWithAccount"];
                    "application/*+json": components["schemas"]["EmployeesRequestWithAccount"];
                };
            };
        };
    };
    "/EmployeePeriod/Export": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ExportEmployeePeriodsRequest"];
                    "application/json": components["schemas"]["ExportEmployeePeriodsRequest"];
                    "text/json": components["schemas"]["ExportEmployeePeriodsRequest"];
                    "application/*+json": components["schemas"]["ExportEmployeePeriodsRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/{periodDate}/ManualTimesheet": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description periodDate */
                    periodDate: string;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Audit/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/ManualTimesheet/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateNewManualTimesheetRequest"];
                    "application/json": components["schemas"]["CreateNewManualTimesheetRequest"];
                    "text/json": components["schemas"]["CreateNewManualTimesheetRequest"];
                    "application/*+json": components["schemas"]["CreateNewManualTimesheetRequest"];
                };
            };
        };
        delete: {
            parameters: {
                query?: {
                    /** @description timesheetId */
                    timesheetId?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Timesheet/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/ManualTimesheet/{employeeNumber}/Approve": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description manualTimesheetId */
                    manualTimesheetId?: string[];
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Ledger": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description AccountId */
                    AccountId?: string;
                    /** @description TypeDetail */
                    TypeDetail?: string;
                    /** @description SubAccountId */
                    SubAccountId?: number;
                    /** @description CompanyId */
                    CompanyId?: number;
                    /** @description AccountKeyString */
                    AccountKeyString?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Ledger/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateEmployeeLedgersRequest"];
                    "application/json": components["schemas"]["CreateEmployeeLedgersRequest"];
                    "text/json": components["schemas"]["CreateEmployeeLedgersRequest"];
                    "application/*+json": components["schemas"]["CreateEmployeeLedgersRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Ledger/{employeeNumber}/NoTime": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["RecordEmployeeNoTimeRequest"];
                    "application/json": components["schemas"]["RecordEmployeeNoTimeRequest"];
                    "text/json": components["schemas"]["RecordEmployeeNoTimeRequest"];
                    "application/*+json": components["schemas"]["RecordEmployeeNoTimeRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Ledger/{employeeNumber}/Certify": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description versionToCertify */
                    versionToCertify?: string;
                    /** @description AccountId */
                    AccountId?: string;
                    /** @description TypeDetail */
                    TypeDetail?: string;
                    /** @description SubAccountId */
                    SubAccountId?: number;
                    /** @description CompanyId */
                    CompanyId?: number;
                    /** @description AccountKeyString */
                    AccountKeyString?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Ledger/{employeeNumber}/Billable/{accountKeyString}": {
        parameters: {};
        delete: {
            parameters: {
                query?: {
                    /** @description ReasonRemoving */
                    ReasonRemoving?: string;
                    /** @description AssignedShift */
                    AssignedShift?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Certify": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description AccountId */
                    AccountId?: string;
                    /** @description TypeDetail */
                    TypeDetail?: string;
                    /** @description SubAccountId */
                    SubAccountId?: number;
                    /** @description CompanyId */
                    CompanyId?: number;
                    /** @description AccountKeyString */
                    AccountKeyString?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CertifyEmployeeDayRequest"];
                    "application/json": components["schemas"]["CertifyEmployeeDayRequest"];
                    "text/json": components["schemas"]["CertifyEmployeeDayRequest"];
                    "application/*+json": components["schemas"]["CertifyEmployeeDayRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/{date}/CertifyBillablePeriod": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description AccountId */
                    AccountId?: string;
                    /** @description TypeDetail */
                    TypeDetail?: string;
                    /** @description SubAccountId */
                    SubAccountId?: number;
                    /** @description CompanyId */
                    CompanyId?: number;
                    /** @description AccountKeyString */
                    AccountKeyString?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CertifyEmployeeDayRequest"];
                    "application/json": components["schemas"]["CertifyEmployeeDayRequest"];
                    "text/json": components["schemas"]["CertifyEmployeeDayRequest"];
                    "application/*+json": components["schemas"]["CertifyEmployeeDayRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Timecard": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
        };
    };
    "/EmployeePeriod/Timecard/UnsignedReportPdf": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodEnd */
                    periodEnd?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/EmployeePeriod/{periodStart}/Summary/Timecard": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description periodStart */
                    periodStart: string;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Timecard/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
        delete: {
            parameters: {
                query?: {
                    /** @description reason */
                    reason?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
        patch: {
            parameters: {
                query?: {
                    /** @description overridePay */
                    overridePay?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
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
    "/EmployeePeriod/{date}/Period/{employeeNumber}/Status": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}/Certify": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description versionToCertify */
                    versionToCertify?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}/Lock": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}/Unlock": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}/Approve": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ApproveEmployeePeriodRequest"];
                    "application/json": components["schemas"]["ApproveEmployeePeriodRequest"];
                    "text/json": components["schemas"]["ApproveEmployeePeriodRequest"];
                    "application/*+json": components["schemas"]["ApproveEmployeePeriodRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}/Timecard": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["SubmitSignatureRequest"];
                    "application/json": components["schemas"]["SubmitSignatureRequest"];
                    "text/json": components["schemas"]["SubmitSignatureRequest"];
                    "application/*+json": components["schemas"]["SubmitSignatureRequest"];
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}/NoTime": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}/Timecard/Pdf": {
        parameters: {};
        post: {
            parameters: {
                query?: {
                    /** @description periodEnd */
                    periodEnd?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Period/{employeeNumber}/LaborAllocation/{laborAllocationId}/Receipt": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                    /** @description laborAllocationId */
                    laborAllocationId: number;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": string[];
                    "application/json": string[];
                    "text/json": string[];
                    "application/*+json": string[];
                };
            };
        };
        post: {
            parameters: {
                query?: {
                    /** @description description */
                    description?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                    /** @description laborAllocationId */
                    laborAllocationId: number;
                };
            };
            requestBody?: {
                content: {
                    "multipart/form-data": {
                        files?: string[];
                    };
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Receipt": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
        };
    };
    "/EmployeePeriod/{date}/Receipt/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/HealthCheck": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/HealthCheck/ImGoingToFail": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/HealthCheck/ImGoingToFailRabbitMQ": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Import/Employees": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Import/Accounts": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Import/CostCodes": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Job": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description Name */
                    Name?: string;
                    /** @description PeriodStart */
                    PeriodStart?: string;
                    /** @description PeriodEnd */
                    PeriodEnd?: string;
                    /** @description AccountKeyString */
                    AccountKeyString?: string[];
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
        patch: {
            parameters: {
                query?: {
                    /** @description date */
                    date?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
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
    "/Job/WhereIn": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["JobsRequest"];
                    "application/json": components["schemas"]["JobsRequest"];
                    "text/json": components["schemas"]["JobsRequest"];
                    "application/*+json": components["schemas"]["JobsRequest"];
                };
            };
        };
    };
    "/Job/{accountKeyString}/Areas": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/Shifts": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/DetermineShift": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description employeeNumber */
                    employeeNumber?: number;
                    /** @description clockIn */
                    clockIn?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/BudgetedPhaseCodes": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/Notes": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/Crew": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AddCrewRequest"];
                    "application/json": components["schemas"]["AddCrewRequest"];
                    "text/json": components["schemas"]["AddCrewRequest"];
                    "application/*+json": components["schemas"]["AddCrewRequest"];
                };
            };
        };
    };
    "/Job/{accountKeyString}/Foreman": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AddForemanRequest"];
                    "application/json": components["schemas"]["AddForemanRequest"];
                    "text/json": components["schemas"]["AddForemanRequest"];
                    "application/*+json": components["schemas"]["AddForemanRequest"];
                };
            };
        };
    };
    "/Job/{accountKeyString}/DefaultCrew": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/Cache/Clear": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/Settings/CopyFrom": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description accountKeyStringToCopy */
                    accountKeyStringToCopy?: string;
                    /** @description copyCrewSettings */
                    copyCrewSettings?: boolean;
                    /** @description copyShiftSettings */
                    copyShiftSettings?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/OpenPhaseCodes": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["CreateOpenPhaseCodeRequest"];
                    "application/json": components["schemas"]["CreateOpenPhaseCodeRequest"];
                    "text/json": components["schemas"]["CreateOpenPhaseCodeRequest"];
                    "application/*+json": components["schemas"]["CreateOpenPhaseCodeRequest"];
                };
            };
        };
    };
    "/Job/{accountKeyString}/OpenPhaseCodes/PhaseCodeActivity": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["PhaseCodeActivityRequest"];
                    "application/json": components["schemas"]["PhaseCodeActivityRequest"];
                    "text/json": components["schemas"]["PhaseCodeActivityRequest"];
                    "application/*+json": components["schemas"]["PhaseCodeActivityRequest"];
                };
            };
        };
    };
    "/Job/{accountKeyString}/DefaultCrew/AddMember": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AddCrewMemberRequest"];
                    "application/json": components["schemas"]["AddCrewMemberRequest"];
                    "text/json": components["schemas"]["AddCrewMemberRequest"];
                    "application/*+json": components["schemas"]["AddCrewMemberRequest"];
                };
            };
        };
    };
    "/Job/{accountKeyString}/Crew/{crewId}": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description crewId */
                    crewId: string;
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description crewId */
                    crewId: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/Crew/{crewId}/Member": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description crewId */
                    crewId: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["AddCrewMemberRequest"];
                    "application/json": components["schemas"]["AddCrewMemberRequest"];
                    "text/json": components["schemas"]["AddCrewMemberRequest"];
                    "application/*+json": components["schemas"]["AddCrewMemberRequest"];
                };
            };
        };
    };
    "/Job/Crew/Members/{employeeNumber}/ScheduledDays": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Job/Crew/Members/{employeeNumber}/UnscheduledDays": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Job/{accountKeyString}/Crew/{crewId}/Member/{employeeNumber}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description crewId */
                    crewId: string;
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Job/{accountKeyString}/ShiftSchedule": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ShiftSchedule"];
                    "application/json": components["schemas"]["ShiftSchedule"];
                    "text/json": components["schemas"]["ShiftSchedule"];
                    "application/*+json": components["schemas"]["ShiftSchedule"];
                };
            };
        };
    };
    "/Job/{accountKeyString}/ShiftSchedule/{shift}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description shift */
                    shift: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/Addresses": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ModifyJobAddressesRequest"];
                    "application/json": components["schemas"]["ModifyJobAddressesRequest"];
                    "text/json": components["schemas"]["ModifyJobAddressesRequest"];
                    "application/*+json": components["schemas"]["ModifyJobAddressesRequest"];
                };
            };
        };
    };
    "/Job/{accountKeyString}/Foreman/{foremanId}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description foremanId */
                    foremanId: number;
                };
            };
        };
    };
    "/Job/{accountKeyString}/PhasePercentComplete": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodDate */
                    periodDate?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                };
            };
        };
    };
    "/Job/{accountKeyString}/PhasePercentComplete/{id}": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description percentComplete */
                    percentComplete?: number;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description accountKeyString */
                    accountKeyString: string;
                    /** @description id */
                    id: number;
                };
            };
        };
    };
    "/Jobs/Crews/Members/All": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Jobs/Cache/Clear": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Jobs/CrewAndJobInfo": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description employeeNumber */
                    employeeNumber?: number;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Local": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Local/{craft}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description craft */
                    craft: string;
                };
            };
        };
    };
    "/PayrollDepartments": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Period": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description forDate */
                    forDate?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Period/Accounts": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description start */
                    start?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Period/ManualTimesheets/{date}": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodDate */
                    periodDate?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
        };
    };
    "/Period/Pay/Employee/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                    /** @description forceRecalculation */
                    forceRecalculation?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Period/Pay/Employees": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["GetEmployeesPeriodPayRequest"];
                    "application/json": components["schemas"]["GetEmployeesPeriodPayRequest"];
                    "text/json": components["schemas"]["GetEmployeesPeriodPayRequest"];
                    "application/*+json": components["schemas"]["GetEmployeesPeriodPayRequest"];
                };
            };
        };
    };
    "/Period/LaborPay/Employee/{employeeNumber}": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                    /** @description forceRecalculation */
                    forceRecalculation?: boolean;
                    /** @description isPreview */
                    isPreview?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                };
            };
        };
    };
    "/Period/LaborPay/Group": {
        parameters: {};
        post: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                    /** @description isPreview */
                    isPreview?: boolean;
                    /** @description forceRecalculation */
                    forceRecalculation?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": number[];
                    "application/json": number[];
                    "text/json": number[];
                    "application/*+json": number[];
                };
            };
        };
    };
    "/Period/Pay/Employee/{employeeNumber}/{date}": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description forceRecalculation */
                    forceRecalculation?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                    /** @description date */
                    date: string;
                };
            };
        };
    };
    "/Period/Pay/Employee/{employeeNumber}/{date}/CacheReset": {
        parameters: {};
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description employeeNumber */
                    employeeNumber: number;
                    /** @description date */
                    date: string;
                };
            };
        };
    };
    "/Period/Pay/Group": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description dateStart */
                    dateStart?: string;
                    /** @description employeeNumbers */
                    employeeNumbers?: number[];
                    /** @description forceRecalculation */
                    forceRecalculation?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Period/Pay/Group/{date}": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description employeeNumbers */
                    employeeNumbers?: number[];
                    /** @description forceRecalculation */
                    forceRecalculation?: boolean;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description date */
                    date: string;
                };
            };
        };
    };
    "/Period/Pay/ManualExport": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ExportEmployeePayRequest"];
                    "application/json": components["schemas"]["ExportEmployeePayRequest"];
                    "text/json": components["schemas"]["ExportEmployeePayRequest"];
                    "application/*+json": components["schemas"]["ExportEmployeePayRequest"];
                };
            };
        };
    };
    "/Period/Pay/GenerateExportCsv": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ExportEmployeePayRequest"];
                    "application/json": components["schemas"]["ExportEmployeePayRequest"];
                    "text/json": components["schemas"]["ExportEmployeePayRequest"];
                    "application/*+json": components["schemas"]["ExportEmployeePayRequest"];
                };
            };
        };
    };
    "/Period/Pay/Export": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ExportEmployeePayRequest"];
                    "application/json": components["schemas"]["ExportEmployeePayRequest"];
                    "text/json": components["schemas"]["ExportEmployeePayRequest"];
                    "application/*+json": components["schemas"]["ExportEmployeePayRequest"];
                };
            };
        };
    };
    "/Period/Pay/Export/Release": {
        parameters: {};
        post: {
            parameters: {
                query?: {
                    /** @description prGroup */
                    prGroup?: string;
                    /** @description prEndDate */
                    prEndDate?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Period/Signatures/Pending/Employees": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Period/Signatures/Pending/Employees/Cache/Clear": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Period/Signatures/Completed": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description periodStart */
                    periodStart?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Period/Receipt/{id}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description id */
                    id: string;
                };
            };
        };
    };
    "/Reporting": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Reporting/ExportError": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Training": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Training/PageGroup": {
        parameters: {};
        post: {
            parameters: {
                query?: {
                    /** @description category */
                    category?: string;
                    /** @description parentGroupId */
                    parentGroupId?: number;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/Training/PageGroup/{pageGroupId}": {
        parameters: {};
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description pageGroupId */
                    pageGroupId: number;
                };
            };
        };
        patch: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description pageGroupId */
                    pageGroupId: number;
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
    "/Training/PageGroup/{pageGroupId}/Page": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description pageGroupId */
                    pageGroupId: number;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["PageRequest"];
                    "application/json": components["schemas"]["PageRequest"];
                    "text/json": components["schemas"]["PageRequest"];
                    "application/*+json": components["schemas"]["PageRequest"];
                };
            };
        };
    };
    "/Training/Page/{pageId}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description pageId */
                    pageId: number;
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description pageId */
                    pageId: number;
                };
            };
        };
    };
    "/User/Preferences": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": string;
                    "application/json": string;
                    "text/json": string;
                    "application/*+json": string;
                };
            };
        };
    };
    "/User/ToggleBeta": {
        parameters: {};
        put: {
            parameters: {
                query?: {
                    /** @description betaParams */
                    betaParams?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/User/Search": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description usernamePartial */
                    usernamePartial?: string;
                    /** @description role */
                    role?: string;
                };
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/User/Search/{username}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description username */
                    username: string;
                };
            };
        };
    };
    "/User/DepartmentalAccess/{username}": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description username */
                    username: string;
                };
            };
        };
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description username */
                    username: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": string[];
                    "application/json": string[];
                    "text/json": string[];
                    "application/*+json": string[];
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description username */
                    username: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": string[];
                    "application/json": string[];
                    "text/json": string[];
                    "application/*+json": string[];
                };
            };
        };
    };
    "/User/Client/{username}/Roles": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description username */
                    username: string;
                };
            };
        };
    };
    "/User/Client/{username}/Claims": {
        parameters: {};
        get: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description username */
                    username: string;
                };
            };
        };
        put: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description username */
                    username: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["UserClaimsRequest"];
                    "application/json": components["schemas"]["UserClaimsRequest"];
                    "text/json": components["schemas"]["UserClaimsRequest"];
                    "application/*+json": components["schemas"]["UserClaimsRequest"];
                };
            };
        };
        delete: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
                path: {
                    /** @description username */
                    username: string;
                };
            };
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["UserClaimsRequest"];
                    "application/json": components["schemas"]["UserClaimsRequest"];
                    "text/json": components["schemas"]["UserClaimsRequest"];
                    "application/*+json": components["schemas"]["UserClaimsRequest"];
                };
            };
        };
    };
    "/User/HttpClientFailureTest": {
        parameters: {};
        post: {
            parameters: {
                header?: {
                    /** @description The requested API version */
                    "X-Api-Version"?: string;
                };
            };
        };
    };
    "/.well-known/Version": {
        parameters: {};
        get: {
            parameters: {};
        };
    };
    "/.well-known/Company": {
        parameters: {};
        get: {
            parameters: {};
        };
    };
    "/.well-known/RefreshCache": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description key */
                    key?: string;
                };
            };
        };
    };
    "/.well-known/GetCache": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description key */
                    key?: string;
                };
            };
        };
    };
    "/.well-known/UnattainablePermission": {
        parameters: {};
        get: {
            parameters: {};
        };
    };
    "/.well-known/Client/Claims": {
        parameters: {};
        get: {
            parameters: {};
        };
    };
};
export type webhooks = Record<string, never>;
export type components = {
    schemas: {
        AccountsRequest: {
            accountKeyStrings?: string[] | null;
        };
        AddCrewMemberRequest: {
            /** Format: int32 */
            employeeNumber?: number;
            class?: string | null;
            /** Format: date */
            dateJoinedCrew?: string | null;
            workDays?: string[] | null;
        };
        AddCrewRequest: {
            name?: string | null;
            /** Format: date-span */
            startTime?: string | null;
            /** Format: date-span */
            endTime?: string | null;
            /** Format: date-span */
            breakStart?: string | null;
            /** Format: date-span */
            breakDuration?: string | null;
            foremanUsername?: string | null;
            foremanName?: string | null;
            workDays?: string[] | null;
            members?: components["schemas"]["CrewMember"][] | null;
        };
        AddForemanRequest: {
            name?: string | null;
            username?: string | null;
            isGeneralForeman?: boolean;
            modifyShiftSettings?: boolean;
            modifyNonBudgetTasks?: boolean;
            addOtherForemanToJob?: boolean;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        AddressType: 0 | 1 | 2 | 3;
        AllocationTag: {
            /** Format: int32 */
            id?: number;
            /** Format: int32 */
            costAllocationId?: number;
            name?: string | null;
            description?: string | null;
            hexColor?: string | null;
            /** Format: date-time */
            created?: string;
            createdBy?: string | null;
        };
        ApproveEmployeePeriodRequest: {
            version?: string | null;
        };
        CertifyEmployeeDayRequest: {
            employeeLedgerVersions?: components["schemas"]["EmployeeDayVerification"][] | null;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        ConnectionType: 0 | 1 | 2 | 3;
        /**
         * Format: int32
         * @enum {integer}
         */
        CostMetric: 0 | 1 | 2 | 3;
        CreateCompanyConfigurationRequest: {
            /** Format: int32 */
            companyId?: number;
            recordExportHours?: string | null;
            shiftSchedule?: string | null;
            exportRules?: string | null;
            exportDestination?: string | null;
            defaultSubAccount?: string | null;
            customAccount?: string | null;
            areaSubArea?: boolean;
            employeeInformationIntegration?: boolean;
            jobInformationIntegration?: boolean;
            driverSelection?: string | null;
            databaseAccess?: string | null;
            hosted?: boolean;
            reportingServer?: string | null;
            reportingDatabase?: string | null;
            reportingUser?: string | null;
            reportingPassword?: string | null;
            emailServiceEnabled?: boolean;
            docusignEnabled?: boolean;
            ftpEnabled?: boolean;
            egnyteEnabled?: boolean;
            dropboxEnabled?: boolean;
            attachmentsServer?: string | null;
            attachmentsDatabase?: string | null;
            attachmentsUser?: string | null;
            attachmentsPassword?: string | null;
            /** Format: byte */
            companyLogo?: string | null;
            periodStart?: components["schemas"]["DayOfWeek"];
            /** Format: int32 */
            periodLength?: number;
            phaseCodeFormat?: string | null;
            notificationSettings?: boolean;
        };
        CreateDatabaseConnectionRequest: {
            server?: string | null;
            database?: string | null;
            type?: components["schemas"]["ConnectionType"];
            user?: string | null;
            password?: string | null;
        };
        CreateEmployeeLedgerRequest: {
            /** Format: int32 */
            employeeNumber?: number;
            /** Format: date-time */
            clockIn?: string;
            /** Format: date-time */
            clockOut?: string;
            class?: string | null;
            assignedShift?: string | null;
            shortDay?: boolean;
            notes?: string | null;
            crewName?: string | null;
            accountKeyString?: string | null;
            breaks?: components["schemas"]["EmployeeBreak"][] | null;
            laborAllocations?: components["schemas"]["LaborAllocation"][] | null;
            accountId?: string | null;
            /** Format: int32 */
            subAccountId?: number;
            typeDetail?: string | null;
        };
        CreateEmployeeLedgersRequest: {
            createEmployeeLedgerRequests?: components["schemas"]["CreateEmployeeLedgerRequest"][] | null;
        };
        CreateEmployeeRatingRequest: {
            overallTradeKnowledge?: components["schemas"]["Rating"];
            workEthic?: components["schemas"]["Rating"];
            attendanceAndPunctuality?: components["schemas"]["Rating"];
            productivity?: components["schemas"]["Rating"];
            strengths?: string | null;
            areasToImprove?: string | null;
            reviewer?: string | null;
            reviewType?: components["schemas"]["ReviewType"];
            notes?: string | null;
            reasonForTermination?: string | null;
            /** Format: int32 */
            id?: number;
            createdBy?: string | null;
            lastModifiedBy?: string | null;
            /** Format: date-time */
            dateCreated?: string | null;
            /** Format: double */
            overallScore?: number;
            letterGrade?: string | null;
            approved?: string | null;
            /** Format: int32 */
            employeeNumber?: number | null;
            accountKeyString?: string | null;
            /** Format: date */
            termDate?: string | null;
            accountId?: string | null;
            typeDetail?: string | null;
            /** Format: int32 */
            subAccountId?: number;
            /** Format: int32 */
            companyId?: number;
        };
        CreateNewEarnCodeRequest: {
            label?: string | null;
            description?: string | null;
            exportAs?: string | null;
            enabledByDefault?: boolean;
            /** Format: int32 */
            displayOrder?: number;
            costMetric?: components["schemas"]["CostMetric"];
            requireLinkedTimeEntry?: boolean;
            allowedAccountTypes?: string[] | null;
        };
        CreateNewHireMemberExtendedAbsenceRequest: {
            extendedAbsence?: components["schemas"]["EmployeeExtendedAbsence"];
        };
        CreateNewHireRequest: {
            firstName?: string | null;
            lastName?: string | null;
            suffix?: string | null;
            zipCode?: string | null;
        };
        CreateNewHolidayRequest: {
            accountKeyString?: string | null;
            description?: string | null;
            /** Format: date */
            dateApplicable?: string;
            /** Format: float */
            overtimeLimit?: number;
            /** Format: float */
            doubleTimeLimit?: number;
            recurringDateCronConfig?: string | null;
        };
        CreateNewManualTimesheetRequest: {
            timesheetRows?: components["schemas"]["TimesheetRow"][] | null;
            timesheetTimeEntries?: components["schemas"]["TimesheetTimeEntry"][] | null;
            timesheetBreakEntries?: components["schemas"]["TimesheetBreakEntry"][] | null;
        };
        CreateOpenPhaseCodeRequest: {
            taskCode?: string | null;
            phaseArea?: string | null;
            phaseSubArea?: string | null;
        };
        CreateSignatureRequest: {
            signerEmail?: string | null;
            signerName?: string | null;
            base64Pdf?: string | null;
        };
        CrewMember: {
            /** Format: uuid */
            id?: string;
            /** Format: int32 */
            employeeNumber?: number;
            /** Format: date-span */
            startTime?: string | null;
            /** Format: date-span */
            endTime?: string | null;
            /** Format: date-span */
            breakStart?: string | null;
            /** Format: date-span */
            breakDuration?: string | null;
            class?: string | null;
            /** Format: date */
            dateJoinedCrew?: string | null;
            workDays?: string[] | null;
            flags?: components["schemas"]["ValidationResult"][] | null;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        DayOfWeek: 0 | 1 | 2 | 3 | 4 | 5 | 6;
        DeleteEmployeePeriodsRequest: {
            employeePeriodIds?: string[] | null;
        };
        EmployeeBreak: {
            /** Format: int32 */
            id?: number;
            /** Format: date-time */
            breakStart?: string | null;
            /** Format: date-span */
            breakDuration?: string | null;
            assignedShift?: components["schemas"]["Shift"];
            accountKeyString?: string | null;
            /** Format: int32 */
            companyId?: number;
            typeDetail?: string | null;
            accountId?: string | null;
            /** Format: int32 */
            subAccountId?: number;
        };
        EmployeeDayVerification: {
            /** Format: int32 */
            employeeNumber?: number;
            version?: string | null;
        };
        EmployeeExtendedAbsence: {
            /** Format: int32 */
            id?: number;
            /** Format: int32 */
            employeeNumber?: number | null;
            /** Format: date */
            extendedAbsenceStart?: string;
            /** Format: date */
            extendedAbsenceEnd?: string;
            reason?: string | null;
            accountKeyString?: string | null;
        };
        EmployeesRequest: {
            employeeNumbers?: number[] | null;
            prGroup?: string | null;
            prDept?: string | null;
        };
        EmployeesRequestWithAccount: {
            employeeNumbers?: number[] | null;
            accountKeyString?: string | null;
        };
        EmployeesToExport: {
            /** Format: int32 */
            employeeNumber?: number;
            version?: string | null;
        };
        ExportEmployeePayRequest: {
            exportedEmployees?: components["schemas"]["EmployeesToExport"][] | null;
            /** Format: int32 */
            payrollDepartment?: number | null;
            /** Format: int32 */
            payrollGroup?: number | null;
            /** Format: date */
            periodStart?: string;
            exportedBy?: string | null;
            exportOnlyChanged?: boolean;
            exportData?: boolean;
            /** Format: date-time */
            changedFrom?: string | null;
            /** Format: date-time */
            changedTo?: string | null;
        };
        ExportEmployeePeriodsRequest: {
            employeePeriodIds?: string[] | null;
            exportOnlyChanged?: boolean;
        };
        GetEmployeePeriodRequest: {
            /** Format: date */
            periodStart?: string | null;
            accountKeyString?: string | null;
            employeeNumber?: number[] | null;
            excludeEmployeeNumber?: number[] | null;
        };
        GetEmployeesPeriodPayRequest: {
            employeeNumbers?: number[] | null;
            /** Format: date */
            periodStart?: string;
            /** Format: date */
            periodEnd?: string;
            forceRecalculation?: boolean;
        };
        JobsRequest: {
            accountKeyStrings?: string[] | null;
        };
        LaborAllocation: {
            /** Format: int32 */
            id?: number;
            /** Format: uuid */
            employeeLedgerId?: string;
            taskCode?: string | null;
            areaCode?: string | null;
            subAreaCode?: string | null;
            phaseCode?: components["schemas"]["PhaseCode"];
            /** Format: float */
            amount?: number;
            earnCode?: string | null;
            /** Format: int32 */
            order?: number;
            assignedShift?: components["schemas"]["Shift"];
            /** Format: int32 */
            costType?: number;
            isLaborRecord?: boolean;
            accountKeyString?: string | null;
            /** Format: int32 */
            companyId?: number;
            typeDetail?: string | null;
            accountId?: string | null;
            /** Format: int32 */
            subAccountId?: number;
            isOverrideRecord?: boolean;
            isActive?: boolean | null;
            receipts?: components["schemas"]["Receipt"][] | null;
            tags?: components["schemas"]["AllocationTag"][] | null;
            flags?: components["schemas"]["ValidationResult"][] | null;
        };
        LedgerVerification: {
            ledgerId?: string | null;
            version?: string | null;
        };
        ModifyJobAddressesRequest: {
            address?: string | null;
            addressType?: components["schemas"]["AddressType"];
        };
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
        PageRequest: {
            header?: string | null;
            content?: string | null;
        };
        PhaseCode: {
            readonly taskCode?: string | null;
            readonly areaCode?: string | null;
            readonly subAreaCode?: string | null;
            readonly isMiscTaskCode?: boolean;
        };
        PhaseCodeActivityRequest: {
            taskCode?: string | null;
            areaCode?: string | null;
            subAreaCode?: string | null;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        Rating: 0 | 1 | 2 | 3 | 4 | 5;
        Receipt: {
            /** Format: uuid */
            id?: string;
            /** Format: uuid */
            employeePeriodId?: string;
            /** Format: int32 */
            laborAllocationId?: number | null;
            /** Format: int32 */
            employeeNumber?: number;
            description?: string | null;
            /** Format: date-time */
            dateOfSubmittal?: string;
        };
        RecordEmployeeNoTimeRequest: {
            /** Format: int32 */
            employeeNumber?: number;
            assignedShift?: string | null;
            reason?: string | null;
            crewName?: string | null;
            accountKeyString?: string | null;
            class?: string | null;
            /** Format: int32 */
            companyId?: number;
            accountId?: string | null;
            /** Format: int32 */
            subAccountId?: number;
            typeDetail?: string | null;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        ReviewType: 0 | 1 | 2 | 3;
        /**
         * Format: int32
         * @enum {integer}
         */
        Severity: 0 | 1 | 2 | 3;
        /**
         * Format: int32
         * @enum {integer}
         */
        Shift: 0 | 1 | 2 | 3;
        ShiftRateLimit: {
            dayOfWeek?: string | null;
            /** Format: float */
            overtimeLimit?: number;
            /** Format: float */
            doubleTimeLimit?: number;
            shift?: components["schemas"]["Shift"];
        };
        ShiftSchedule: {
            shift?: string | null;
            /** Format: date-span */
            startTime?: string | null;
            /** Format: date-span */
            endTime?: string | null;
            payBeforeShiftStart?: string | null;
            lastModifiedBy?: string | null;
            shiftPay?: components["schemas"]["ShiftRateLimit"][] | null;
            accountKeyString?: string | null;
            /** Format: int32 */
            companyId?: number;
            typeDetail?: string | null;
            accountId?: string | null;
            /** Format: int32 */
            subAccountId?: number;
        };
        SubmitSignatureRequest: {
            signedLedgers?: components["schemas"]["LedgerVerification"][] | null;
            signatureBASE64?: string | null;
            /** Format: date-time */
            timestamp?: string;
            /** Format: double */
            totalHours?: number;
            /** Format: double */
            totalStandardTime?: number;
            /** Format: double */
            totalOvertime?: number;
            /** Format: double */
            totalDoubleTime?: number;
            pin?: string | null;
        };
        TimesheetBreakEntry: {
            /** Format: int32 */
            id?: number | null;
            /** Format: date-time */
            breakStart?: string | null;
            /** Format: date-span */
            breakDuration?: string | null;
            accountKeyString?: string | null;
            accountName?: string | null;
            assignedShift?: string | null;
            issuedFlags?: components["schemas"]["ValidationResult"][] | null;
        };
        TimesheetRow: {
            /** Format: int32 */
            id?: number | null;
            /** Format: uuid */
            manualTimesheetId?: string | null;
            accountName?: string | null;
            phaseCode?: string | null;
            local?: string | null;
            union?: string | null;
            shift?: string | null;
            dayOfWeek?: string | null;
            earnCode?: string | null;
            /** Format: double */
            deltaHours?: number | null;
            exported?: string | null;
            exportedBy?: string | null;
            exportMethod?: string | null;
            accountKeyString?: string | null;
            issuedFlags?: components["schemas"]["ValidationResult"][] | null;
        };
        TimesheetTimeEntry: {
            /** Format: int32 */
            id?: number | null;
            /** Format: int32 */
            employeeNumber?: number | null;
            shortDay?: boolean | null;
            /** Format: date-time */
            clockIn?: string | null;
            /** Format: date-time */
            clockOut?: string | null;
            accountKeyString?: string | null;
            accountName?: string | null;
            assignedShift?: string | null;
            notes?: string | null;
            createdBy?: string | null;
            /** Format: date-time */
            created?: string | null;
            /** Format: date */
            effectiveDate?: string | null;
            class?: string | null;
            issuedFlags?: components["schemas"]["ValidationResult"][] | null;
        };
        UpdateLaborAllocationActivityRequest: {
            laborAllocationIds?: number[] | null;
        };
        UserClaimsRequest: {
            claims?: string[] | null;
        };
        ValidationResult: {
            passed?: boolean;
            message?: string | null;
            throwOnFail?: boolean;
            level?: components["schemas"]["Severity"];
        };
    };
};
export type operations = Record<string, never>;
