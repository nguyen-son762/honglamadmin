import { FC, useEffect, useRef, useState } from 'react'
import { IconPhoto } from '@tabler/icons-react'
import {
  AdmonitionDirectiveDescriptor,
  BlockTypeSelect,
  BoldItalicUnderlineToggles,
  ChangeAdmonitionType,
  ChangeCodeMirrorLanguage,
  CodeToggle,
  ConditionalContents,
  CreateLink,
  DirectiveNode,
  EditorInFocus,
  InsertAdmonition,
  InsertTable,
  InsertThematicBreak,
  ListsToggle,
  MDXEditor,
  MDXEditorMethods,
  Separator,
  StrikeThroughSupSubToggles,
  UndoRedo,
  codeBlockPlugin,
  codeMirrorPlugin,
  diffSourcePlugin,
  directivesPlugin,
  frontmatterPlugin,
  headingsPlugin,
  imagePlugin,
  linkDialogPlugin,
  linkPlugin,
  listsPlugin,
  markdownShortcutPlugin,
  quotePlugin,
  tablePlugin,
  thematicBreakPlugin,
  toolbarPlugin,
} from '@mdxeditor/editor'
import '@mdxeditor/editor/style.css'
import { marked } from 'marked'
import { getFileCategoryFromMimeType, getFilePath } from '@/utils/file'
import { FileDef } from '@/features/media-library/types/file.type'
import { Button } from '../ui/button'
import { Sheet, SheetContent } from '../ui/sheet'
import { Tooltip, TooltipContent, TooltipTrigger } from '../ui/tooltip'
import ChooseFileDialog from './choose-file-dialog'

function whenInAdmonition(editorInFocus: EditorInFocus | null) {
  const node = editorInFocus?.rootNode
  if (!node || node.getType() !== 'directive') {
    return false
  }

  return ['note', 'tip', 'danger', 'info', 'caution'].includes(
    (node as DirectiveNode).getMdastNode().name as any
  )
}

type Props = {
  value: string
  onChange: (value: string) => void
}

const TextEditor: FC<Props> = ({ value, onChange }) => {
  const [openFileDialog, setOpenFileDialog] = useState(false)
  const [firstTime, setFirstTime] = useState(true)
  const [previewMode, setPreviewMode] = useState(false)
  const editorRef = useRef<MDXEditorMethods>(null)
  const handleInsertImages = (files: FileDef[]) => {
    const imageMarkdown = files
      .map((file) => {
        if (getFileCategoryFromMimeType(file.mime) === 'image') {
          return `![](${getFilePath(file)})`
        } else {
          return `[${file.name}](${getFilePath(file)})`
        }
      })
      .join('\n')
    editorRef.current?.insertMarkdown?.(imageMarkdown)
  }
  const sanitizeMarkdown = (content: string) =>
    content.replace(/<br(?!\s*\/)>/g, '')
  useEffect(() => {
    if (value && firstTime) {
      editorRef.current?.setMarkdown?.(sanitizeMarkdown(value))
      setFirstTime(false)
    }
    if (!value.trim()) {
      editorRef.current?.setMarkdown?.('')
    }
  }, [value, firstTime])
  const handleWrapperClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const target = e.target as HTMLElement
    if (target.className === 'mdxeditor-diff-source-wrapper') {
      // ✅ Nếu click vùng trống ngoài editor → focus lại
      editorRef.current?.focus()
    }
  }

  return (
    <div>
      <Sheet open={previewMode} onOpenChange={() => setPreviewMode(false)}>
        <SheetContent className='max-w-[1200px] min-w-[50%] px-3'>
          <div
            className='max-h-screen overflow-auto pt-6'
            dangerouslySetInnerHTML={{ __html: marked.parse(value || '') }}
          />
        </SheetContent>
      </Sheet>
      <ChooseFileDialog
        open={openFileDialog}
        onClose={() => setOpenFileDialog(false)}
        onOk={handleInsertImages}
      />
      <div className='text-editor-container' onClick={handleWrapperClick}>
        <MDXEditor
          ref={editorRef}
          className='text-editor max-w-full overflow-auto rounded shadow'
          placeholder='Nhập nội dung...'
          markdown=''
          plugins={[
            imagePlugin(),
            toolbarPlugin({
              toolbarContents: () => (
                <>
                  <ConditionalContents
                    options={[
                      {
                        when: (editor) => editor?.editorType === 'codeblock',
                        contents: () => <ChangeCodeMirrorLanguage />,
                      },
                      {
                        fallback: () => (
                          <>
                            <UndoRedo />
                            <Separator />
                            <BoldItalicUnderlineToggles />
                            <CodeToggle />
                            <Separator />
                            <StrikeThroughSupSubToggles />
                            <Separator />
                            <ListsToggle />
                            <Separator />
                            <CreateLink />
                            <Separator />

                            <ConditionalContents
                              options={[
                                {
                                  when: whenInAdmonition,
                                  contents: () => <ChangeAdmonitionType />,
                                },
                                { fallback: () => <BlockTypeSelect /> },
                              ]}
                            />

                            <Separator />
                            <Tooltip>
                              <TooltipTrigger asChild>
                                <div
                                  className='flex h-8 cursor-pointer items-center justify-center rounded px-1 hover:bg-gray-200'
                                  onClick={(e) => {
                                    e.preventDefault()
                                    e.stopPropagation()
                                    setOpenFileDialog(true)
                                  }}
                                >
                                  <IconPhoto size={20} />
                                </div>
                              </TooltipTrigger>
                              <TooltipContent side='top' align='center'>
                                Insert image
                              </TooltipContent>
                            </Tooltip>

                            <Separator />

                            <InsertTable />
                            <InsertThematicBreak />

                            <ConditionalContents
                              options={[
                                {
                                  when: (editorInFocus) =>
                                    !whenInAdmonition(editorInFocus),
                                  contents: () => (
                                    <>
                                      <Separator />
                                      <InsertAdmonition />
                                    </>
                                  ),
                                },
                              ]}
                            />

                            <Button
                              type='button'
                              className='h-7.5'
                              variant='outline'
                              onClick={() => setPreviewMode(!previewMode)}
                            >
                              Preview
                            </Button>
                          </>
                        ),
                      },
                    ]}
                  />
                </>
              ),
            }),
            listsPlugin(),
            quotePlugin(),
            headingsPlugin(),
            linkPlugin(),
            linkDialogPlugin(),
            tablePlugin(),
            thematicBreakPlugin(),
            frontmatterPlugin(),
            listsPlugin(),
            codeBlockPlugin({ defaultCodeBlockLanguage: 'txt' }),
            codeMirrorPlugin({
              codeBlockLanguages: { js: 'JavaScript', css: 'CSS', txt: 'text' },
            }),
            directivesPlugin({
              directiveDescriptors: [AdmonitionDirectiveDescriptor],
            }),
            diffSourcePlugin({ viewMode: 'rich-text', diffMarkdown: 'boo' }),
            markdownShortcutPlugin(),
          ]}
          onBlur={() => {
            onChange(editorRef.current?.getMarkdown() || '')
          }}
          autoFocus
        />
      </div>
    </div>
  )
}

export default TextEditor
