import PaginationMui, { type PaginationProps } from '@mui/material/Pagination'

type T_PaginationProps = Omit<PaginationProps, 'onChange'> & { readonly onChange: (newPage: number) => void }
export function Pagination({ color = 'secondary', page = 1, shape = 'circular', variant = 'text', onChange = () => {}, ...props }: T_PaginationProps) {
    return <PaginationMui color={color} onChange={(_, value) => onChange(value)} page={page} shape={shape} variant={variant} {...props} />
}
