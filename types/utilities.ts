export type T_ExtractFunctionProps<T> = T extends (arg: infer R, ...args: unknown[]) => unknown ? R : never
