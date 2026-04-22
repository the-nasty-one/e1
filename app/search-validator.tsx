import { z } from 'zod'

// Utility type to extract the default value from a zod schema
type T_ExtractDefault<T extends z.ZodTypeAny> = T extends z.ZodDefault<infer U> ? z.infer<U> : T extends z.ZodOptional<z.ZodTypeAny> ? undefined : z.infer<T>

// Configuration type where each field is a zod schema with .default()
type T_SchemaWithDefaults = Record<string, z.ZodDefault<z.ZodTypeAny>>

// Infer the full schema type
type T_InferFullSchema<T extends T_SchemaWithDefaults> = z.ZodObject<T>

// Infer the defaults object type
type T_InferDefaults<T extends T_SchemaWithDefaults> = {
    [K in keyof T]: T_ExtractDefault<T[K]>
}

// Validation config type
type T_ValidationConfig<T> = {
    [K in keyof T]?: { required?: boolean; defaultValue?: T[K] }
}

export function configureSearchValidator<T extends T_SchemaWithDefaults>(schemaConfig: T) {
    const schema: T_InferFullSchema<T> = z.object(schemaConfig)
    const defaults: T_InferDefaults<T> = Object.entries(schemaConfig).reduce<T_InferDefaults<T>>(
        (acc, [key, fieldSchema]) => {
            const zodSchema = fieldSchema as z.ZodDefault<z.ZodTypeAny>
            const defaultValue = zodSchema.def.defaultValue
            acc[key as keyof T] = defaultValue as T_ExtractDefault<T[keyof T]>
            return acc
        },
        {} as T_InferDefaults<T>
    )

    function validate<TSearch extends z.infer<typeof schema>>(search: Partial<TSearch>, config: T_ValidationConfig<TSearch> = {}): Partial<z.infer<typeof schema>> {
        const configKeys = Object.keys(config) as (keyof typeof config)[]
        const configSchema = z
            .object(
                configKeys.reduce(
                    (acc, key) => {
                        const fieldSchema = schemaConfig[key as keyof T]
                        if (fieldSchema) {
                            acc[key as string] = fieldSchema
                        }
                        return acc
                    },
                    {} as Record<string, z.ZodTypeAny>
                )
            )
            .partial()

        const refinedSchema = configSchema.superRefine((data, ctx) => {
            for (const key of configKeys) {
                const settings = config[key]
                if (settings?.required && data[key as keyof typeof data] === undefined) {
                    ctx.addIssue({
                        code: z.ZodIssueCode.custom,
                        message: `${String(key)} is required.`,
                        path: [key as string],
                    })
                }
            }
        })

        // Only include keys that are in the config
        const validatedSearch: Partial<TSearch> = {}
        for (const key of configKeys) {
            const settings = config[key]
            const value = search[key as keyof TSearch]
            const defaultValue = settings?.defaultValue ?? defaults[key as keyof T_InferDefaults<T>]

            if (value !== undefined) {
                // Only include the value if it's different from the default
                if (value !== defaultValue) {
                    validatedSearch[key as keyof TSearch] = value
                } else if (settings?.required) {
                    // Include required fields even if they have default values
                    validatedSearch[key as keyof TSearch] = value
                }
            } else if (settings?.required) {
                // Apply defaults for required fields
                validatedSearch[key as keyof TSearch] = defaultValue as TSearch[keyof TSearch]
            }
        }

        return refinedSchema.parse(validatedSearch) as Partial<TSearch>
    }

    return { defaults, validate }
}
