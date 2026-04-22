import styled from '@emotion/styled'
import { BlockTypeSelect, BoldItalicUnderlineToggles, CreateLink, InsertCodeBlock, InsertImage, InsertSandpack, ListsToggle, Separator, UndoRedo } from '@mdxeditor/editor'
import Box from '@mui/material/Box'
import ListItemButton from '@mui/material/ListItemButton'
import { PopoverTrigger } from '../popover/popover-trigger'
import { Typography } from '../typography/typography'

export type T_CodeBlockLanguage = 'HTML'
interface T_MdxToolbarProps {
    readonly onLanguageSelect: (selection: T_CodeBlockLanguage) => void
}

const languageOptions: T_CodeBlockLanguage[] = ['HTML']

export function MdxToolbar({ onLanguageSelect }: T_MdxToolbarProps) {
    return (
        <ToolbarContents>
            <UndoRedo />
            <Separator />
            <BlockTypeSelect />
            <Separator />
            <BoldItalicUnderlineToggles />
            <Separator />
            <CreateLink />
            <InsertImage />
            <Separator />
            <ListsToggle />
            <Separator />

            <PopoverTrigger
                on='click'
                popoverContents={(triggerState) => {
                    const handleSelection = (selection: T_CodeBlockLanguage) => {
                        const sandpackElement = document.querySelector<HTMLButtonElement>('#insert-codeblock-parent [class^="_toolbarButton"]')
                        if (sandpackElement) {
                            onLanguageSelect(selection)
                            sandpackElement.click()
                            triggerState.closeMenu()
                        }
                    }

                    return (
                        <Box>
                            {languageOptions.map((option) => (
                                <ListItemButton key={option} onClick={() => handleSelection(option)}>
                                    <Typography>{option}</Typography>
                                </ListItemButton>
                            ))}
                        </Box>
                    )
                }}
            >
                <Box sx={{ position: 'relative' }}>
                    <Box onClick={(e) => e.stopPropagation()} sx={{ position: 'absolute', visibility: 'hidden' }}>
                        <InsertSandpack />
                    </Box>

                    <StyledInsertCodeBlock>
                        <InsertCodeBlock />
                    </StyledInsertCodeBlock>
                </Box>
            </PopoverTrigger>
        </ToolbarContents>
    )
}

const ToolbarContents = styled(Box)`
    display: flex;
    column-gap: ${(props) => props.theme.spacing(1)};
    align-items: center;
`
const StyledInsertCodeBlock = styled(Box)`
    pointer-events: none;
    display: flex;
    justify-content: center;
    align-items: center;
`
