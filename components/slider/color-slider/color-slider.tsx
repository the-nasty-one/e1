import { useTheme } from '@mui/material/styles'
import { HuePicker } from 'react-color'

interface T_ColorSliderProps {
    readonly color: string
    readonly setColor: (color: string) => void
}
export function ColorSlider({ color, setColor }: T_ColorSliderProps) {
    const theme = useTheme()

    return <HuePicker color={color ?? theme.palette.primary.main} onChange={(formats) => setColor(formats.hex)} onChangeComplete={(formats) => setColor(formats.hex)} />
}
