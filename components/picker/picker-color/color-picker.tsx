import { useTheme } from '@mui/material/styles'
import { SketchPicker } from 'react-color'

interface T_ColorPickerProps {
    readonly color: string
    readonly setColor: (color: string) => void
}
export function ColorPicker({ color, setColor }: T_ColorPickerProps) {
    const theme = useTheme()

    return (
        <SketchPicker
            color={color ?? theme.palette.primary.main}
            onChange={(formats) => setColor(formats.hex)}
            onChangeComplete={(formats) => setColor(formats.hex)}
            presetColors={[]}
        />
    )
}
