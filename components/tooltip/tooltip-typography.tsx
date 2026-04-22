import type { T_TypographyProps } from '../typography/typography'
import { Typography } from '../typography/typography'

export function TooltipTypography({ ellipseText = false, variant = 'body2', ...props }: T_TypographyProps) {
    return <Typography color={props.color ?? 'background.paper'} ellipseText={ellipseText} variant={variant} {...props} />
}
