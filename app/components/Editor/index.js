'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { useEditor, EditorContent, FloatingMenu } from '@tiptap/react'
import BubbleMenu from '@tiptap/extension-bubble-menu'
import StarterKit from '@tiptap/starter-kit'
import { TextStyle } from '@tiptap/extension-text-style'
import Color from '@tiptap/extension-color'
import FontFamily from '@tiptap/extension-font-family'
import Highlight from '@tiptap/extension-highlight'
import TextAlign from '@tiptap/extension-text-align'
import Underline from '@tiptap/extension-underline'
import Link from '@tiptap/extension-link'
import Image from '@tiptap/extension-image'
import { Table } from '@tiptap/extension-table'
import TableRow from '@tiptap/extension-table-row'
import TableCell from '@tiptap/extension-table-cell'
import TableHeader from '@tiptap/extension-table-header'
import Placeholder from '@tiptap/extension-placeholder'
import CharacterCount from '@tiptap/extension-character-count'
import Superscript from '@tiptap/extension-superscript'
import Subscript from '@tiptap/extension-subscript'
import Typography from '@tiptap/extension-typography'
import TaskList from '@tiptap/extension-task-list'
import TaskItem from '@tiptap/extension-task-item'
import Dropcursor from '@tiptap/extension-dropcursor'
import Gapcursor from '@tiptap/extension-gapcursor'
import HorizontalRule from '@tiptap/extension-horizontal-rule'
import CodeBlock from '@tiptap/extension-code-block'

// Custom Font Size Extension
const CustomFontSize = TextStyle.extend({
  addCommands() {
    return {
      setFontSize: (fontSize) => ({ commands }) => {
        return commands.setMark('textStyle', { fontSize: `${fontSize}px` })
      },
      unsetFontSize: () => ({ commands }) => {
        return commands.unsetMark('textStyle', 'fontSize')
      },
    }
  },
  
  addAttributes() {
    return {
      ...this.parent?.(),
      fontSize: {
        default: null,
        parseHTML: element => {
          const fontSize = element.style.fontSize
          return fontSize ? fontSize.replace('px', '') : null
        },
        renderHTML: attributes => {
          if (!attributes.fontSize) {
            return {}
          }
          return {
            style: `font-size: ${attributes.fontSize}px`,
          }
        },
      },
    }
  },
})

// Custom Background Color Extension
const BackgroundColor = TextStyle.extend({
  addAttributes() {
    return {
      ...this.parent?.(),
      backgroundColor: {
        default: null,
        parseHTML: element => element.style.backgroundColor,
        renderHTML: attributes => {
          if (!attributes.backgroundColor) {
            return {}
          }
          return {
            style: `background-color: ${attributes.backgroundColor}`,
          }
        },
      },
    }
  },
  
  addCommands() {
    return {
      setBackgroundColor: backgroundColor => ({ commands }) => {
        return commands.setMark('textStyle', { backgroundColor })
      },
      unsetBackgroundColor: () => ({ commands }) => {
        return commands.unsetMark('textStyle', 'backgroundColor')
      },
    }
  },
})

// Page Break Extension
const PageBreak = HorizontalRule.extend({
  name: 'pageBreak',
  
  addAttributes() {
    return {
      class: {
        default: 'page-break',
      },
    }
  },
  
  parseHTML() {
    return [
      {
        tag: 'hr.page-break',
      },
    ]
  },
  
  renderHTML() {
    return ['hr', { class: 'page-break' }]
  },
})

export default function DocumentEditor({ 
  documentId = 'untitled', 
  initialPaperSize = { name: 'A4', width: 210, height: 297, unit: 'mm' },
  initialContent = '',
  autoSave = true,
}) {
  // State management
  const [mounted, setMounted] = useState(false)
  const [paperSize, setPaperSize] = useState(initialPaperSize)
  const [zoomLevel, setZoomLevel] = useState(100)
  const [gridEnabled, setGridEnabled] = useState(true)
  const [rulerEnabled, setRulerEnabled] = useState(true)
  const [fontSize, setFontSize] = useState('14')
  const [fontFamily, setFontFamily] = useState('Arial')
  const [textColor, setTextColor] = useState('#000000')
  const [bgColor, setBgColor] = useState('#ffffff')
  const [showComments, setShowComments] = useState(false)
  const [trackChanges, setTrackChanges] = useState(false)
  const [darkMode, setDarkMode] = useState(false)
  const [documentName, setDocumentName] = useState('Untitled Document')
  const [saving, setSaving] = useState(false)
  
  const editorRef = useRef(null)
  const fileInputRef = useRef(null)
  const imageInputRef = useRef(null)
  const editorContainerRef = useRef(null)

  // Editor initialization
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: {
          levels: [1, 2, 3, 4, 5, 6],
        },
      }),
      Placeholder.configure({
        placeholder: 'Start typing here...',
      }),
      TextStyle,
      CustomFontSize,
      Color,
      FontFamily,
      BackgroundColor,
      Highlight.configure({ multicolor: true }),
      Underline,
      TextAlign.configure({
        types: ['heading', 'paragraph', 'image'],
        alignments: ['left', 'center', 'right', 'justify'],
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          class: 'text-blue-600 underline hover:text-blue-800',
        },
      }),
      Image.configure({
        inline: true,
        allowBase64: true,
        HTMLAttributes: {
          class: 'rounded-lg max-w-full h-auto',
        },
      }),
      Table.configure({
        resizable: true,
        HTMLAttributes: {
          class: 'border-collapse border border-gray-300 min-w-full',
        },
      }),
      TableRow,
      TableHeader,
      TableCell,
      CharacterCount.configure({
        limit: 1000000,
      }),
      Superscript,
      Subscript,
      Typography,
      TaskList,
      TaskItem.configure({
        nested: true,
      }),
      Dropcursor,
      Gapcursor,
      PageBreak,
      CodeBlock.configure({
        languageClassPrefix: 'language-',
      }),
      HorizontalRule,
    ],
    content: initialContent || `
      <h1 style="text-align: center; font-size: 36px; color: #1a202c; margin-bottom: 30px; font-family: 'Georgia', serif;">
        Welcome to Your Document
      </h1>
      <p style="font-size: 16px; line-height: 1.8; color: #2d3748; margin-bottom: 20px; font-family: 'Arial', sans-serif;">
        This is a professional document editor. You can format text, add images, create tables, and much more.
        Click anywhere to start editing or use the toolbar above to format your content.
      </p>
      <p style="font-size: 14px; color: #718096; font-style: italic; border-left: 3px solid #4299e1; padding-left: 15px; margin: 25px 0;">
        Tip: Use the sidebar on the left to access additional tools and settings for your document.
      </p>
    `,
    editorProps: {
      attributes: {
        class: 'prose prose-lg max-w-none focus:outline-none min-h-full p-4',
        style: 'min-height: 500px;',
      },
      handleKeyDown: (view, event) => {
        // Ctrl+S for save
        if ((event.ctrlKey || event.metaKey) && event.key === 's') {
          event.preventDefault()
          handleSave()
          return true
        }
        // Ctrl+Z for undo
        if ((event.ctrlKey || event.metaKey) && event.key === 'z') {
          if (event.shiftKey) {
            editor?.commands.redo()
          } else {
            editor?.commands.undo()
          }
          return true
        }
        return false
      },
    },
    onUpdate: ({ editor }) => {
      // Update font size from editor content
      const currentFontSize = editor.getAttributes('textStyle').fontSize
      if (currentFontSize) {
        setFontSize(currentFontSize.replace('px', ''))
      }
    },
  }, [mounted])

  // Font families and sizes
  const fontFamilies = [
    { name: 'Arial', value: 'Arial, sans-serif' },
    { name: 'Times New Roman', value: 'Times New Roman, serif' },
    { name: 'Georgia', value: 'Georgia, serif' },
    { name: 'Verdana', value: 'Verdana, sans-serif' },
    { name: 'Courier New', value: 'Courier New, monospace' },
  ]

  const fontSizes = ['12', '14', '16', '18', '20', '24', '28', '32', '36', '48']

  // Save function
  const handleSave = useCallback(() => {
    if (!editor) return
    
    setSaving(true)
    setTimeout(() => {
      const content = editor.getHTML()
      localStorage.setItem(`document_${documentId}`, content)
      console.log('Document saved!')
      setSaving(false)
    }, 500)
  }, [editor, documentId])

  // Insert functions
  const insertImage = () => {
    if (imageInputRef.current) {
      imageInputRef.current.click()
    }
  }

  const handleImageUpload = (event) => {
    const file = event.target.files[0]
    if (file && editor) {
      const reader = new FileReader()
      reader.onload = (e) => {
        editor.chain().focus().setImage({ src: e.target.result }).run()
      }
      reader.readAsDataURL(file)
    }
    event.target.value = ''
  }

  const insertTable = () => {
    if (editor) {
      editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()
    }
  }

  const insertLink = () => {
    const url = window.prompt('Enter URL:', 'https://')
    if (url && editor) {
      editor.chain().focus().setLink({ href: url }).run()
    }
  }

  // Font functions
  const changeFontFamily = (value) => {
    if (editor) {
      editor.chain().focus().setFontFamily(value).run()
      setFontFamily(value.split(',')[0].replace(/'/g, ''))
    }
  }

  const changeFontSize = (size) => {
    if (editor) {
      editor.chain().focus().setFontSize(size).run()
      setFontSize(size)
    }
  }

  const changeTextColor = (color) => {
    if (editor) {
      editor.chain().focus().setColor(color).run()
      setTextColor(color)
    }
  }

  const changeBackgroundColor = (color) => {
    if (editor) {
      editor.chain().focus().setBackgroundColor(color).run()
      setBgColor(color)
    }
  }

  // Paper sizes
  const paperSizes = [
    { name: 'A4', width: 210, height: 297, unit: 'mm' },
    { name: 'Letter', width: 216, height: 279, unit: 'mm' },
    { name: 'Legal', width: 216, height: 356, unit: 'mm' },
    { name: 'A3', width: 297, height: 420, unit: 'mm' },
  ]

  // Sidebar sections
  const sidebarSections = [
    {
      id: 'file',
      name: 'File',
      icon: ({ className }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      items: [
        { id: 'save', name: 'Save', icon: '💾', action: handleSave },
        { id: 'image', name: 'Insert Image', icon: '🖼️', action: insertImage },
      ]
    },
    {
      id: 'format',
      name: 'Format',
      icon: ({ className }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
        </svg>
      ),
      items: [
        { id: 'bold', name: 'Bold', icon: '𝐁', action: () => editor?.chain().focus().toggleBold().run() },
        { id: 'italic', name: 'Italic', icon: '𝐼', action: () => editor?.chain().focus().toggleItalic().run() },
        { id: 'underline', name: 'Underline', icon: 'U̲', action: () => editor?.chain().focus().toggleUnderline().run() },
      ]
    },
    {
      id: 'insert',
      name: 'Insert',
      icon: ({ className }) => (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      ),
      items: [
        { id: 'table', name: 'Table', icon: '📊', action: insertTable },
        { id: 'link', name: 'Link', icon: '🔗', action: insertLink },
      ]
    },
  ]

  // Initialize component
  useEffect(() => {
    setMounted(true)
    
    // Load saved document
    const saved = localStorage.getItem(`document_${documentId}`)
    if (saved && editor) {
      editor.commands.setContent(saved)
    }
  }, [editor, documentId])

  // Loading state
  if (!mounted || !editor) {
    return (
      <div className="flex h-screen items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin mb-4"></div>
          <h2 className="text-xl font-semibold text-gray-700">Loading Editor...</h2>
        </div>
      </div>
    )
  }

  const [expandedSection, setExpandedSection] = useState(null)

  return (
    <div className={`flex h-screen bg-gray-50 ${darkMode ? 'dark' : ''}`}>
      {/* Hidden file inputs */}
      <input
        type="file"
        ref={imageInputRef}
        onChange={handleImageUpload}
        accept="image/*"
        className="hidden"
      />

      {/* Sidebar */}
      <div className="w-16 bg-gray-900 border-r border-gray-800 flex flex-col py-4">
        {sidebarSections.map((section) => {
          const Icon = section.icon
          const isActive = expandedSection === section.id
          
          return (
            <button
              key={section.id}
              onClick={() => setExpandedSection(isActive ? null : section.id)}
              className={`w-12 h-12 mx-auto my-2 flex items-center justify-center rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-600 text-white'
                  : 'hover:bg-gray-800 text-gray-300'
              }`}
              title={section.name}
            >
              <Icon className="w-5 h-5" />
            </button>
          )
        })}

        {/* Zoom controls */}
        <div className="mt-auto px-2">
          <div className="text-center mb-2">
            <div className="text-xs text-gray-400">Zoom</div>
            <div className="text-sm font-semibold text-white">{zoomLevel}%</div>
          </div>
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => setZoomLevel(Math.min(zoomLevel + 25, 400))}
              className="p-1 text-gray-300 hover:text-white hover:bg-gray-800 rounded"
            >
              +
            </button>
            <button
              onClick={() => setZoomLevel(Math.max(zoomLevel - 25, 25))}
              className="p-1 text-gray-300 hover:text-white hover:bg-gray-800 rounded"
            >
              −
            </button>
          </div>
        </div>
      </div>

      {/* Expanded panel */}
      {expandedSection && (
        <div className="w-64 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-lg">
          <div className="p-4">
            <h3 className="font-bold text-gray-800 dark:text-white mb-4">
              {sidebarSections.find(s => s.id === expandedSection)?.name}
            </h3>
            <div className="space-y-1">
              {sidebarSections.find(s => s.id === expandedSection)?.items.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    if (item.action) item.action()
                  }}
                  className="w-full text-left px-3 py-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </button>
              ))}
            </div>

            {/* Additional options for format section */}
            {expandedSection === 'format' && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">Font</h4>
                <select
                  value={fontFamily}
                  onChange={(e) => changeFontFamily(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded mb-3 bg-white dark:bg-gray-700"
                >
                  {fontFamilies.map((font) => (
                    <option key={font.value} value={font.value}>
                      {font.name}
                    </option>
                  ))}
                </select>
                <select
                  value={fontSize}
                  onChange={(e) => changeFontSize(e.target.value)}
                  className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700"
                >
                  {fontSizes.map((size) => (
                    <option key={size} value={size}>
                      {size}px
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* Paper size for layout */}
            {expandedSection === 'file' && (
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700">
                <h4 className="font-semibold text-gray-700 dark:text-gray-300 mb-3">Paper Size</h4>
                <div className="space-y-2">
                  {paperSizes.map((size) => (
                    <button
                      key={size.name}
                      onClick={() => setPaperSize(size)}
                      className={`w-full text-left px-3 py-2 rounded ${
                        paperSize.name === size.name
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                          : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      <div className="font-medium">{size.name}</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">
                        {size.width} × {size.height} {size.unit}
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top toolbar */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
          <div className="flex items-center justify-between">
            <input
              type="text"
              value={documentName}
              onChange={(e) => setDocumentName(e.target.value)}
              className="text-lg font-semibold bg-transparent border-none focus:outline-none text-gray-800 dark:text-white"
            />
            <div className="flex items-center space-x-3">
              <button
                onClick={handleSave}
                disabled={saving}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50"
              >
                {saving ? 'Saving...' : 'Save'}
              </button>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>

          {/* Formatting toolbar */}
          <div className="flex items-center space-x-2 mt-3 overflow-x-auto">
            <select
              value={fontFamily}
              onChange={(e) => changeFontFamily(e.target.value)}
              className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700"
            >
              {fontFamilies.map((font) => (
                <option key={font.value} value={font.value}>
                  {font.name}
                </option>
              ))}
            </select>

            <select
              value={fontSize}
              onChange={(e) => changeFontSize(e.target.value)}
              className="p-2 border border-gray-300 dark:border-gray-600 rounded bg-white dark:bg-gray-700"
            >
              {fontSizes.map((size) => (
                <option key={size} value={size}>
                  {size}px
                </option>
              ))}
            </select>

            <div className="flex items-center border border-gray-300 dark:border-gray-600 rounded overflow-hidden">
              <button
                onClick={() => changeTextColor(textColor)}
                className="p-2 border-r border-gray-300 dark:border-gray-600"
                title="Text Color"
              >
                <div className="w-5 h-5 rounded" style={{ backgroundColor: textColor }} />
              </button>
              <input
                type="color"
                value={textColor}
                onChange={(e) => changeTextColor(e.target.value)}
                className="w-0 h-0 opacity-0"
              />
              <button
                onClick={() => changeBackgroundColor(bgColor)}
                className="p-2"
                title="Background Color"
              >
                <div className="w-5 h-5 rounded border" style={{ backgroundColor: bgColor }} />
              </button>
            </div>

            <button
              onClick={() => editor.chain().focus().toggleBold().run()}
              className={`p-2 rounded ${editor.isActive('bold') ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
            >
              <strong>B</strong>
            </button>
            <button
              onClick={() => editor.chain().focus().toggleItalic().run()}
              className={`p-2 rounded ${editor.isActive('italic') ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
            >
              <em>I</em>
            </button>
            <button
              onClick={() => editor.chain().focus().toggleUnderline().run()}
              className={`p-2 rounded ${editor.isActive('underline') ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
            >
              <u>U</u>
            </button>

            <button
              onClick={() => editor.chain().focus().setTextAlign('left').run()}
              className="p-2 rounded"
            >
              ↖
            </button>
            <button
              onClick={() => editor.chain().focus().setTextAlign('center').run()}
              className="p-2 rounded"
            >
              ↔
            </button>
            <button
              onClick={() => editor.chain().focus().setTextAlign('right').run()}
              className="p-2 rounded"
            >
              ↗
            </button>
          </div>
        </div>

        {/* Bubble menu for selected text */}
        {editor && (
          <BubbleMenu editor={editor} tippyOptions={{ duration: 100 }}>
            <div className="bg-white dark:bg-gray-800 shadow-lg rounded-lg border border-gray-200 dark:border-gray-700 p-2 flex space-x-2">
              <button
                onClick={() => editor.chain().focus().toggleBold().run()}
                className={`p-2 rounded ${editor.isActive('bold') ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
              >
                B
              </button>
              <button
                onClick={() => editor.chain().focus().toggleItalic().run()}
                className={`p-2 rounded ${editor.isActive('italic') ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
              >
                I
              </button>
              <button
                onClick={() => editor.chain().focus().toggleUnderline().run()}
                className={`p-2 rounded ${editor.isActive('underline') ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
              >
                U
              </button>
            </div>
          </BubbleMenu>
        )}

        {/* Editor area */}
        <div 
          className="flex-1 overflow-auto p-4" 
          ref={editorContainerRef}
          style={{ zoom: `${zoomLevel}%` }}
        >
          <div className="max-w-4xl mx-auto">
            {/* Page simulation */}
            <div 
              className="bg-white dark:bg-gray-800 shadow-xl rounded-lg border border-gray-200 dark:border-gray-700 p-8"
              style={{
                width: `${(paperSize.width / 210) * 794}px`,
                minHeight: `${(paperSize.height / 297) * 1123}px`,
              }}
            >
              {/* Ruler */}
              {rulerEnabled && (
                <div className="absolute left-0 right-0 top-0 h-6 border-b border-gray-300 dark:border-gray-600">
                  <div className="flex">
                    {[...Array(20)].map((_, i) => (
                      <div key={i} className="w-10 border-r border-gray-300 dark:border-gray-600 text-xs text-gray-500">
                        {i * 100}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Editor content */}
              <EditorContent 
                editor={editor} 
                className="min-h-[500px] prose prose-lg max-w-none dark:prose-invert"
              />
            </div>
          </div>
        </div>

        {/* Status bar */}
        <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2">
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Words: {editor.storage.characterCount?.words() || 0} | 
              Characters: {editor.storage.characterCount?.characters() || 0}
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                {paperSize.name} | {zoomLevel}%
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => setGridEnabled(!gridEnabled)}
                  className={`p-1 rounded ${gridEnabled ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
                  title="Toggle Grid"
                >
                  ▦
                </button>
                <button
                  onClick={() => setRulerEnabled(!rulerEnabled)}
                  className={`p-1 rounded ${rulerEnabled ? 'bg-blue-100 dark:bg-blue-900' : ''}`}
                  title="Toggle Ruler"
                >
                  📏
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}