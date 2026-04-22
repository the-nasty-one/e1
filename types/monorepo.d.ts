import '@emotion/react'
import type { Theme as MuiTheme } from '@mui/material/styles'
import type { z } from 'zod'
import type { envSchema } from './env'

// env
// -------------------------------------------
declare global {
    interface ImportMetaEnv extends z.infer<typeof envSchema> {}
    interface ImportMeta {
        readonly env: ImportMetaEnv
    }
}
declare namespace NodeJS {
    interface ProcessEnv extends z.infer<typeof envSchema> {}
}
declare module 'vite/client' {
    interface ImportMetaEnv extends z.infer<typeof envSchema> {}
    interface ImportMeta {
        readonly env: ImportMetaEnv
    }
}

// theme
// -------------------------------------------
declare module '@emotion/react' {
    export interface Theme extends MuiTheme {}
}

// file formats
// -------------------------------------------
declare module '*.png' {
    const value: string
    export default value
}
declare module '*.jpg' {
    const value: string
    export default value
}
declare module '*.jpeg' {
    const value: string
    export default value
}
declare module '*.gif' {
    const value: string
    export default value
}
declare module '*.svg' {
    const value: React.FunctionComponent<React.SVGAttributes<SVGElement>>
    export default value
}
