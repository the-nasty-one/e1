import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import TextField from '@mui/material/TextField'
import { useEffect, useState } from 'react'
import { MenuWrapper } from '../../menu/menu-wrapper'
import { ModalFooter } from '../../modal/modal-footer'
import { ColorPicker } from '../../picker/picker-color/color-picker'
import { PopoverTrigger } from '../../popover/popover-trigger'

interface T_ColorSelectProps {
    readonly color: string
    readonly onChange: (value: string) => void
    readonly label?: string
}

export const ColorSelect = ({ color, onChange, label }: T_ColorSelectProps) => {
    const [updatedColor, setUpdatedColor] = useState(color)

    useEffect(() => {
        setUpdatedColor(color)
    }, [color])

    const handleOnConfirm = () => {
        onChange(updatedColor)
    }

    return (
        <PopoverTrigger
            popoverContents={({ closeMenu }) => (
                <MenuWrapper>
                    <ColorPicker color={updatedColor} setColor={setUpdatedColor} />

                    <ModalFooter>
                        <Button onClick={closeMenu}>Cancel</Button>
                        <Button
                            onClick={() => {
                                handleOnConfirm()
                                closeMenu()
                            }}
                        >
                            Save Changes
                        </Button>
                    </ModalFooter>
                </MenuWrapper>
            )}
        >
            <TextField
                fullWidth
                size={'small'}
                label={label}
                value={color}
                slotProps={{
                    input: {
                        readOnly: true,
                        endAdornment: (
                            <Box
                                sx={{
                                    width: 20,
                                    height: 20,
                                    bgcolor: color,
                                    border: 1,
                                    borderColor: 'divider',
                                    borderRadius: '4px',
                                    ml: 1,
                                }}
                            />
                        ),
                    },
                }}
            />
        </PopoverTrigger>
    )
}
