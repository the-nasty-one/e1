export type paths = {
    "/Vista/OpenPhase": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["OpenPhaseRequest"];
                    "application/json": components["schemas"]["OpenPhaseRequest"];
                    "text/json": components["schemas"]["OpenPhaseRequest"];
                    "application/*+json": components["schemas"]["OpenPhaseRequest"];
                };
            };
        };
    };
    "/Vista/DefaultAreaAndSubArea": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["OpenDefaultAreaAndSubAreaRequest"];
                    "application/json": components["schemas"]["OpenDefaultAreaAndSubAreaRequest"];
                    "text/json": components["schemas"]["OpenDefaultAreaAndSubAreaRequest"];
                    "application/*+json": components["schemas"]["OpenDefaultAreaAndSubAreaRequest"];
                };
            };
        };
    };
    "/Vista/InjectShiftSchedules": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["InjectVistaSchedulesRequest"];
                    "application/json": components["schemas"]["InjectVistaSchedulesRequest"];
                    "text/json": components["schemas"]["InjectVistaSchedulesRequest"];
                    "application/*+json": components["schemas"]["InjectVistaSchedulesRequest"];
                };
            };
        };
    };
    "/Vista/ModifyJobAddresses": {
        parameters: {};
        post: {
            parameters: {};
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
    "/Vista/ImportPayroll": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["VistaPayrollBatchRequest"];
                    "application/json": components["schemas"]["VistaPayrollBatchRequest"];
                    "text/json": components["schemas"]["VistaPayrollBatchRequest"];
                    "application/*+json": components["schemas"]["VistaPayrollBatchRequest"];
                };
            };
        };
    };
    "/Vista/ReleasePayrollBatch": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ReleasePayrollBatchRequest"];
                    "application/json": components["schemas"]["ReleasePayrollBatchRequest"];
                    "text/json": components["schemas"]["ReleasePayrollBatchRequest"];
                    "application/*+json": components["schemas"]["ReleasePayrollBatchRequest"];
                };
            };
        };
    };
    "/Vista/InjectDefaultTKShiftRateLimit": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["InjectDefaultTKShiftRateLimitRequest"];
                    "application/json": components["schemas"]["InjectDefaultTKShiftRateLimitRequest"];
                    "text/json": components["schemas"]["InjectDefaultTKShiftRateLimitRequest"];
                    "application/*+json": components["schemas"]["InjectDefaultTKShiftRateLimitRequest"];
                };
            };
        };
    };
    "/Vista/ImportCraftClassification": {
        parameters: {};
        post: {
            parameters: {
                query?: {
                    /** @description companyId */
                    companyId?: number;
                };
            };
        };
    };
    "/Vista/PayrollGroups": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description companyId */
                    companyId?: number;
                };
            };
        };
    };
    "/Vista/ImportContractBudget": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["ImportContractBudgetRequest"];
                    "application/json": components["schemas"]["ImportContractBudgetRequest"];
                    "text/json": components["schemas"]["ImportContractBudgetRequest"];
                    "application/*+json": components["schemas"]["ImportContractBudgetRequest"];
                };
            };
        };
    };
    "/Vista/ProjectInfo/{jobNumber}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description jobNumber */
                    jobNumber: string;
                };
            };
        };
    };
    "/Vista/ProjectBudgetPhases/{jobNumber}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description jobNumber */
                    jobNumber: string;
                };
            };
        };
    };
    "/Vista/ProjectCostCodes/{jobNumber}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description jobNumber */
                    jobNumber: string;
                };
            };
        };
    };
    "/Vista/ProjectPCOs/{jobNumber}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description jobNumber */
                    jobNumber: string;
                };
            };
        };
    };
    "/Vista/SyncProjectPCO": {
        parameters: {};
        post: {
            parameters: {};
            requestBody?: {
                content: {
                    "application/json-patch+json": components["schemas"]["VistaPCO"];
                    "application/json": components["schemas"]["VistaPCO"];
                    "text/json": components["schemas"]["VistaPCO"];
                    "application/*+json": components["schemas"]["VistaPCO"];
                };
            };
        };
    };
    "/Vista/ProjectWBS/{jobNumber}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description jobNumber */
                    jobNumber: string;
                };
            };
        };
    };
    "/Vista/Invoices": {
        parameters: {};
        get: {
            parameters: {
                query?: {
                    /** @description search */
                    search?: string;
                };
            };
        };
    };
    "/Vista/Jobs": {
        parameters: {};
        get: {
            parameters: {};
        };
    };
    "/Vista/ContractACOs/{contractNumber}": {
        parameters: {};
        get: {
            parameters: {
                path: {
                    /** @description contractNumber */
                    contractNumber: string;
                };
            };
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
        AddressType: 0 | 1 | 2 | 3;
        ContractBudgetData: {
            contract: string;
            description: string;
            department: string;
            /** Format: int32 */
            customer: number;
            /** Format: double */
            contractAmount: number;
            /** Format: double */
            originalContractAmount?: number;
            /** Format: date-time */
            startDate?: string | null;
            /** Format: date-time */
            projectedCloseDate?: string | null;
            payTerms?: string | null;
            /** Format: double */
            retainagePercent?: number;
            taxCode?: string | null;
            jobData: components["schemas"]["JobBudgetData"];
        };
        CostTypeBudgetData: {
            /** Format: int32 */
            costType: number;
            um: string;
            /** Format: double */
            originalUnits: number;
            /** Format: double */
            originalCost: number;
            /** Format: double */
            originalHours?: number;
            /** Format: double */
            unitCost?: number;
            billFlag?: string | null;
            itemUnitFlag?: string | null;
            phaseUnitFlag?: string | null;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        CostTypeCode: 1 | 2 | 3 | 4 | 5 | 6;
        ImportContractBudgetRequest: {
            /** Format: int32 */
            companyId: number;
            contractData: components["schemas"]["ContractBudgetData"];
        };
        InjectDefaultTKShiftRateLimitRequest: {
            accountKeyString?: string | null;
            shift?: components["schemas"]["Shift"];
        };
        InjectVistaSchedulesRequest: {
            accountKeyString?: string | null;
        };
        JobBudgetData: {
            job: string;
            description: string;
            shipAddress?: string | null;
            shipAddress2?: string | null;
            shipCity?: string | null;
            shipState?: string | null;
            shipZip?: string | null;
            shipCountry?: string | null;
            jobPhone?: string | null;
            jobFax?: string | null;
            taxCode?: string | null;
            phases: components["schemas"]["PhaseBudgetData"][];
        };
        ModifyJobAddressesRequest: {
            accountKeyString?: string | null;
            addresss?: string | null;
            addressType?: components["schemas"]["AddressType"];
        };
        OpenDefaultAreaAndSubAreaRequest: {
            accountKeyString?: string | null;
            changedBy?: string | null;
            areaCode?: string | null;
            areaDescription?: string | null;
            subArea?: string | null;
            subAreaDescription?: string | null;
        };
        OpenPhaseRequest: {
            accountKeyString?: string | null;
            taskCode?: string | null;
            phaseArea?: string | null;
            phaseSubArea?: string | null;
            description?: string | null;
            costTypeCode?: components["schemas"]["CostTypeCode"];
            uom?: string | null;
        };
        PayrollBatchingParameters: {
            /** Format: int32 */
            employee?: number;
            earnChar?: string | null;
            /** Format: double */
            hours?: number;
            /** Format: date-time */
            postDate?: string;
            job?: string | null;
            phase?: string | null;
            /** Format: int32 */
            shift?: number;
            prGroup?: string | null;
            /** Format: date-time */
            prEndDate?: string;
        };
        PhaseBudgetData: {
            phase: string;
            description?: string | null;
            /** Format: int32 */
            phaseGroup: number;
            contractItem?: string | null;
            costTypes: components["schemas"]["CostTypeBudgetData"][];
        };
        ReleasePayrollBatchRequest: {
            prGroup?: string | null;
            /** Format: date-time */
            prEndDate?: string;
        };
        /**
         * Format: int32
         * @enum {integer}
         */
        Shift: 0 | 1 | 2 | 3;
        VistaPCO: {
            /** Format: int64 */
            keyID?: number | null;
            /** Format: int32 */
            pmCo?: number | null;
            jobNumber?: string | null;
            pcoType?: string | null;
            pco?: string | null;
            description?: string | null;
            issue?: string | null;
            contract?: string | null;
            /** Format: int32 */
            pendingStatus?: number | null;
            /** Format: date-time */
            date1?: string | null;
            /** Format: date-time */
            date2?: string | null;
            /** Format: date-time */
            date3?: string | null;
            /** Format: date-time */
            approvalDate?: string | null;
            notes?: string | null;
            /** Format: uuid */
            uniqueAttchID?: string | null;
            intExt?: string | null;
            /** Format: double */
            romAmount?: number | null;
            details?: string | null;
            reference?: string | null;
            initiatedBy?: string | null;
            /** Format: int32 */
            priority?: number | null;
            reasonCode?: string | null;
            budgetType?: string | null;
            subType?: string | null;
            contractType?: string | null;
            status?: string | null;
            poType?: string | null;
            /** Format: int32 */
            responsiblePerson?: number | null;
            /** Format: date-time */
            dateCreated?: string | null;
            /** Format: int32 */
            vendorGroup?: number | null;
            /** Format: int32 */
            responsibleFirm?: number | null;
            pricingMethod?: string | null;
            udTimeMaterial?: string | null;
            udTMPhase?: string | null;
            /** Format: double */
            udExpectedSettlement?: number | null;
            udAuthorized?: string | null;
            /** Format: double */
            udProfit?: number | null;
            /** Format: double */
            udTotalEstHours?: number | null;
            lineItems?: components["schemas"]["VistaPCOLineItem"][] | null;
        };
        VistaPCOEstimateLine: {
            /** Format: int64 */
            keyID?: number | null;
            pcoItem?: string | null;
            aco?: string | null;
            acoItem?: string | null;
            /** Format: int32 */
            phaseGroup?: number | null;
            phase?: string | null;
            /** Format: int32 */
            costType?: number | null;
            /** Format: double */
            estUnits?: number | null;
            um?: string | null;
            /** Format: double */
            unitHours?: number | null;
            /** Format: double */
            estHours?: number | null;
            /** Format: double */
            hourCost?: number | null;
            /** Format: double */
            unitCost?: number | null;
            ecm?: string | null;
            /** Format: double */
            estCost?: number | null;
            sendYN?: string | null;
            /** Format: date-time */
            interfacedDate?: string | null;
            notes?: string | null;
            /** Format: uuid */
            uniqueAttchID?: string | null;
            createdFromAddOn?: string | null;
            /** Format: double */
            distributedAmt?: number | null;
            po?: string | null;
            subcontract?: string | null;
            /** Format: double */
            purchaseAmt?: number | null;
            /** Format: int32 */
            vendorGroup?: number | null;
            /** Format: int32 */
            vendor?: number | null;
            /** Format: int32 */
            poslItem?: number | null;
            /** Format: int32 */
            subCO?: number | null;
            /** Format: int32 */
            subCOSeq?: number | null;
            /** Format: int32 */
            pocoNum?: number | null;
            /** Format: int32 */
            pocoNumSeq?: number | null;
            materialCode?: string | null;
            /** Format: double */
            purchaseUnits?: number | null;
            purchaseUM?: string | null;
            /** Format: double */
            purchaseUnitCost?: number | null;
            fromImport?: string | null;
            createSL?: string | null;
            /** Format: date-time */
            udDateAdded?: string | null;
        };
        VistaPCOLineItem: {
            /** Format: int64 */
            keyID?: number | null;
            pcoItem?: string | null;
            aco?: string | null;
            acoItem?: string | null;
            description?: string | null;
            status?: string | null;
            /** Format: date-time */
            approvedDate?: string | null;
            um?: string | null;
            /** Format: double */
            units?: number | null;
            /** Format: double */
            unitPrice?: number | null;
            /** Format: double */
            pendingAmount?: number | null;
            /** Format: double */
            approvedAmt?: number | null;
            issue?: string | null;
            /** Format: date-time */
            date1?: string | null;
            /** Format: date-time */
            date2?: string | null;
            /** Format: date-time */
            date3?: string | null;
            contract?: string | null;
            contractItem?: string | null;
            approved?: string | null;
            approvedBy?: string | null;
            forcePhaseYN?: string | null;
            fixedAmountYN?: string | null;
            /** Format: double */
            fixedAmount?: number | null;
            notes?: string | null;
            billGroup?: string | null;
            /** Format: int32 */
            changeDays?: number | null;
            /** Format: uuid */
            uniqueAttchID?: string | null;
            /** Format: date-time */
            interfacedDate?: string | null;
            projectCopy?: string | null;
            budgetNo?: string | null;
            rfiType?: string | null;
            rfi?: string | null;
            interfacedBy?: string | null;
            /** Format: date-time */
            udDateAdded?: string | null;
            estimateLines?: components["schemas"]["VistaPCOEstimateLine"][] | null;
        };
        VistaPayrollBatchRequest: {
            payrollBatchingParameters?: components["schemas"]["PayrollBatchingParameters"][] | null;
        };
    };
};
export type operations = Record<string, never>;
