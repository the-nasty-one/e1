import { css, type SerializedStyles, useTheme } from '@emotion/react'
import {
    codeBlockPlugin,
    codeMirrorPlugin,
    diffSourcePlugin,
    frontmatterPlugin,
    headingsPlugin,
    imagePlugin,
    linkDialogPlugin,
    linkPlugin,
    listsPlugin,
    type MDXEditorMethods,
    markdownShortcutPlugin,
    quotePlugin,
    MDXEditor as RenderEditor,
    sandpackPlugin,
    toolbarPlugin,
} from '@mdxeditor/editor'
import { alpha } from '@mui/material/styles'
import { useEffect, useMemo, useRef, useState } from 'react'
import { MdxToolbar, type T_CodeBlockLanguage } from './mdx-toolbar'

import '@mdxeditor/editor/style.css'

interface T_MdxEditorProps {
    readonly markdown: string
    readonly css?: SerializedStyles
    readonly defaultCodeBlockLanguage?: T_CodeBlockLanguage
    readonly onChange: (markdown: string) => void
}
export function MdxEditor(props: T_MdxEditorProps) {
    const theme = useTheme()
    const [selectedLanguage, setSelectedLanguage] = useState<T_CodeBlockLanguage>('HTML')

    const editorRef = useRef<MDXEditorMethods>(null)
    const editorCss = useMemo(
        () =>
            props.css ??
            css({
                '.mdxeditor-root-contenteditable': {
                    '[class^="cm-"]': {
                        fontFamily: '"Courier Prime", "Courier New", monospace',
                        fontSize: theme.typography.body1.fontSize,
                        fontWeight: 400,
                    },

                    '[class^="sp-c-ikJbEZ sp-layout"]': {
                        display: 'grid',
                        gridTemplateColumns: '2fr 1fr',
                    },
                    borderTop: `1px solid ${theme.palette.divider}`,
                    fontSize: theme.typography.fontSize,
                    height: '100%',
                    marginTop: theme.spacing(1),
                },

                '.mdxeditor-toolbar': {
                    backgroundColor: alpha(theme.palette.primary.main, 0.05),
                },
            }),
        [props, theme]
    )

    useEffect(() => {
        if (editorRef.current) {
            editorRef.current.setMarkdown(props.markdown)
        }
    }, [props.markdown])

    useEffect(() => {
        if (editorRef.current) {
            editorRef.current.focus()
        }

        setSelectedLanguage(props.defaultCodeBlockLanguage ?? 'HTML')
    }, [props.defaultCodeBlockLanguage])

    return (
        <RenderEditor
            css={editorCss}
            markdown={props.markdown}
            onChange={props.onChange}
            placeholder={'Start typing...'}
            plugins={[
                diffSourcePlugin({
                    diffMarkdown: 'Original',
                    readOnlyDiff: true,
                    viewMode: 'rich-text',
                }),
                codeBlockPlugin({ defaultCodeBlockLanguage: selectedLanguage }),
                headingsPlugin({ allowedHeadingLevels: [1, 2, 3, 4, 5, 6] }),
                frontmatterPlugin(),
                listsPlugin(),
                linkPlugin(),
                quotePlugin(),
                markdownShortcutPlugin(),
                toolbarPlugin({
                    toolbarContents: () => <MdxToolbar onLanguageSelect={setSelectedLanguage} />,
                }),
                imagePlugin(),
                linkDialogPlugin(),
                sandpackPlugin({
                    sandpackConfig: {
                        defaultPreset: 'html',
                        presets: [
                            {
                                initialSnippetContent,
                                label: 'HTML',
                                meta: 'live html',
                                name: 'html',
                                sandpackTemplate: 'static',
                                sandpackTheme: {
                                    colors: {
                                        accent: theme.palette.grey[800],
                                        base: theme.palette.grey[800],
                                        clickable: theme.palette.grey[800],
                                        disabled: theme.palette.grey[400],
                                        hover: theme.palette.primary.main,
                                        surface1: '#1f1f1f',
                                        surface2: theme.palette.background.paper,
                                        surface3: theme.palette.background.paper,
                                    },
                                    font: {
                                        body: theme.typography.fontFamily,
                                        mono: theme.typography.fontFamily,
                                    },
                                    syntax: {
                                        comment: {
                                            color: '#22863a',
                                        },
                                        definition: '#6e9ae4',
                                        keyword: theme.palette.secondary.light,
                                        plain: '#CCCCCD',
                                        property: '#aedafd',
                                        punctuation: theme.palette.text.secondary,
                                        static: '#c1aa6c',
                                        string: '#c1aa6c',
                                        tag: '#22863a',
                                    },
                                },
                                snippetFileName: '/index.html',
                                snippetLanguage: 'html',
                            },
                        ],
                    },
                }),
                codeMirrorPlugin({
                    codeBlockLanguages: { css: 'CSS', html: 'HTML', js: 'JavaScript' },
                }),
            ]}
            ref={editorRef}
        />
    )
}

const initialSnippetContent = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Sample HTML</title>
</head>
<body>
    <h1>Lorem Ipsum Odor Amet</h1>
    <p>
        Primis condimentum vel hendrerit augue porta ipsum vel. Rutrum nec arcu proin hac sociosqu.
        Euismod magna elementum nam lectus facilisis, ultricies litora luctus.
    </p>
</body>
</html>
`.trim()
