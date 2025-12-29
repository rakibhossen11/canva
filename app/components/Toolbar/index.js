'use client'

import {
  Bold,
  Italic,
  Underline,
  Strikethrough,
  AlignLeft,
  AlignCenter,
  AlignRight,
  AlignJustify,
  List,
  ListOrdered,
  Heading1,
  Heading2,
  Heading3,
  Type,
  Image as ImageIcon,
  Table,
  Link,
  Link2Off,
  PaintBucket,
  Highlighter,
  Superscript,
  Subscript,
  Quote,
  Code,
  Pilcrow,
  Minus,
  Palette,
  TextCursor,
  ChevronDown,
  Undo,
  Redo,
  CaseSensitive,
  Type as FontIcon,
  Zap,
  Layout,
  Columns,
  SeparatorHorizontal
} from 'lucide-react'
import { useState, useRef } from 'react'

const Toolbar = ({ editor }) => {
  if (!editor) {
    return null
  }

  // Font families
  const fontFamilies = [
    { name: 'Arial', value: 'Arial, sans-serif' },
    { name: 'Times New Roman', value: 'Times New Roman, serif' },
    { name: 'Georgia', value: 'Georgia, serif' },
    { name: 'Verdana', value: 'Verdana, sans-serif' },
    { name: 'Courier New', value: 'Courier New, monospace' },
    { name: 'Comic Sans', value: 'Comic Sans MS, cursive' },
    { name: 'Trebuchet MS', value: 'Trebuchet MS, sans-serif' },
  ]

  // Font sizes
  const fontSizes = [
    '8px', '9px', '10px', '11px', '12px', '14px', '16px', '18px', '20px', 
    '22px', '24px', '26px', '28px', '32px', '36px', '40px', '48px', '56px', '64px'
  ]

  const [showFontMenu, setShowFontMenu] = useState(false)
  const [showSizeMenu, setShowSizeMenu] = useState(false)
  const [showColorMenu, setShowColorMenu] = useState(false)
  const [showBgColorMenu, setShowBgColorMenu] = useState(false)
  const colorPickerRef = useRef(null)
  const bgColorPickerRef = useRef(null)

  const addImage = () => {
    const url = window.prompt('Enter image URL or upload (enter URL)')
    if (url) {
      editor.chain().focus().setImage({ src: url }).run()
    }
  }

  const addTable = () => {
    const rows = parseInt(prompt('Number of rows (max 10):', '3')) || 3
    const cols = parseInt(prompt('Number of columns (max 10):', '3')) || 3
    editor.chain().focus().insertTable({ 
      rows: Math.min(rows, 10), 
      cols: Math.min(cols, 10), 
      withHeaderRow: true 
    }).run()
  }

  const addLink = () => {
    const url = window.prompt('Enter URL', 'https://')
    if (url) {
      editor.chain().focus().setLink({ href: url }).run()
    }
  }

  const removeLink = () => {
    editor.chain().focus().unsetLink().run()
  }

  const addHorizontalRule = () => {
    editor.chain().focus().setHorizontalRule().run()
  }

  const addBlockquote = () => {
    editor.chain().focus().toggleBlockquote().run()
  }

  const addCodeBlock = () => {
    editor.chain().focus().toggleCodeBlock().run()
  }

  const clearFormatting = () => {
    editor.chain().focus().clearNodes().unsetAllMarks().run()
  }

  const changeFontFamily = (fontFamily) => {
    // console.log(fontFamily);
    editor.chain().focus().setFontFamily(fontFamily).run()
    setShowFontMenu(false)
  }

  const changeFontSize = (size) => {
    console.log(size);
    editor.chain().focus().setMark('textStyle', { fontSize: size }).run()
    setShowSizeMenu(false)
  }

  const changeTextColor = (color) => {
    editor.chain().focus().setColor(color).run()
    setShowColorMenu(false)
  }

  const changeHighlightColor = (color) => {
    editor.chain().focus().setHighlight({ color }).run()
    setShowBgColorMenu(false)
  }

  // Predefined color palette
  const colorPalette = [
    '#000000', '#434343', '#666666', '#999999', '#B7B7B7', '#CCCCCC', '#D9D9D9', '#EFEFEF', '#F3F3F3', '#FFFFFF',
    '#980000', '#FF0000', '#FF9900', '#FFFF00', '#00FF00', '#00FFFF', '#4A86E8', '#0000FF', '#9900FF', '#FF00FF',
    '#E6B8AF', '#F4CCCC', '#FCE5CD', '#FFF2CC', '#D9EAD3', '#D0E0E3', '#C9DAF8', '#CFE2F3', '#D9D2E9', '#EAD1DC',
    '#DD7E6B', '#EA9999', '#F9CB9C', '#FFE599', '#B6D7A8', '#A2C4C9', '#A4C2F4', '#9FC5E8', '#B4A7D6', '#D5A6BD'
  ]

  return (
    <div className="flex flex-wrap items-center gap-1 p-2 bg-white border-b">
      
      {/* Undo/Redo */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={() => editor.chain().focus().undo().run()}
          className="p-2 rounded hover:bg-gray-100"
          title="Undo"
          disabled={!editor.can().undo()}
        >
          <Undo className="w-4 h-4" />
        </button>
        <button
          onClick={() => editor.chain().focus().redo().run()}
          className="p-2 rounded hover:bg-gray-100"
          title="Redo"
          disabled={!editor.can().redo()}
        >
          <Redo className="w-4 h-4" />
        </button>
      </div>

      {/* Font Family */}
      <div className="relative border-r pr-2">
        <button
          onClick={() => setShowFontMenu(!showFontMenu)}
          className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 min-w-[120px]"
          title="Font Family"
        >
          <FontIcon className="w-4 h-4" />
          <span className="text-sm">Font</span>
          <ChevronDown className="w-3 h-3" />
        </button>
        
        {showFontMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg z-50 w-48 max-h-60 overflow-y-auto">
            {fontFamilies.map((font) => (
              <button
                key={font.value}
                onClick={() => changeFontFamily(font.value)}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
                style={{ fontFamily: font.value }}
              >
                {font.name}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Font Size */}
      <div className="relative border-r pr-2">
        <button
          onClick={() => setShowSizeMenu(!showSizeMenu)}
          className="flex items-center gap-1 p-2 rounded hover:bg-gray-100 min-w-[100px]"
          title="Font Size"
        >
          <Type className="w-4 h-4" />
          <span className="text-sm">Size</span>
          <ChevronDown className="w-3 h-3" />
        </button>
        
        {showSizeMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg z-50 w-32 max-h-60 overflow-y-auto">
            {fontSizes.map((size) => (
              <button
                key={size}
                onClick={() => changeFontSize(size)}
                className="w-full text-left px-3 py-2 hover:bg-gray-100 text-sm"
              >
                {size}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Text Color */}
      <div className="relative border-r pr-2">
        <button
          onClick={() => setShowColorMenu(!showColorMenu)}
          className="flex items-center gap-1 p-2 rounded hover:bg-gray-100"
          title="Text Color"
        >
          <Palette className="w-4 h-4" />
          <div className="w-4 h-4 border rounded" style={{ 
            backgroundColor: editor.getAttributes('textStyle').color || '#000000' 
          }} />
        </button>
        
        {showColorMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg z-50 p-3 w-56">
            <div className="grid grid-cols-10 gap-1 mb-3">
              {colorPalette.map((color) => (
                <button
                  key={color}
                  onClick={() => changeTextColor(color)}
                  className="w-6 h-6 border rounded hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <input
              type="color"
              ref={colorPickerRef}
              onChange={(e) => changeTextColor(e.target.value)}
              className="w-full h-8 cursor-pointer"
            />
            <button
              onClick={() => {
                editor.chain().focus().unsetColor().run()
                setShowColorMenu(false)
              }}
              className="w-full mt-2 px-3 py-1 text-sm border rounded hover:bg-gray-100"
            >
              Clear Color
            </button>
          </div>
        )}
      </div>

      {/* Background Color / Highlight */}
      <div className="relative border-r pr-2">
        <button
          onClick={() => setShowBgColorMenu(!showBgColorMenu)}
          className="flex items-center gap-1 p-2 rounded hover:bg-gray-100"
          title="Background Color"
        >
          <Highlighter className="w-4 h-4" />
          <div className="w-4 h-4 border rounded bg-yellow-200" />
        </button>
        
        {showBgColorMenu && (
          <div className="absolute top-full left-0 mt-1 bg-white border rounded-lg shadow-lg z-50 p-3 w-56">
            <div className="grid grid-cols-10 gap-1 mb-3">
              {colorPalette.map((color) => (
                <button
                  key={color}
                  onClick={() => changeHighlightColor(color)}
                  className="w-6 h-6 border rounded hover:scale-110 transition-transform"
                  style={{ backgroundColor: color }}
                  title={color}
                />
              ))}
            </div>
            <input
              type="color"
              ref={bgColorPickerRef}
              onChange={(e) => changeHighlightColor(e.target.value)}
              className="w-full h-8 cursor-pointer"
            />
            <button
              onClick={() => {
                editor.chain().focus().unsetHighlight().run()
                setShowBgColorMenu(false)
              }}
              className="w-full mt-2 px-3 py-1 text-sm border rounded hover:bg-gray-100"
            >
              Clear Highlight
            </button>
          </div>
        )}
      </div>

      {/* Text Formatting */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={() => editor.chain().focus().toggleBold().run()}
          className={`p-2 rounded ${editor.isActive('bold') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Bold (Ctrl+B)"
        >
          <Bold className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleItalic().run()}
          className={`p-2 rounded ${editor.isActive('italic') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Italic (Ctrl+I)"
        >
          <Italic className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleUnderline().run()}
          className={`p-2 rounded ${editor.isActive('underline') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Underline (Ctrl+U)"
        >
          <Underline className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleStrike().run()}
          className={`p-2 rounded ${editor.isActive('strike') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Strikethrough"
        >
          <Strikethrough className="w-4 h-4" />
        </button>
      </div>

      {/* Text Case & Script */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={() => {
            const text = editor.getText()
            editor.chain().focus().insertContent(text.toUpperCase()).run()
          }}
          className="p-2 rounded hover:bg-gray-100"
          title="Uppercase"
        >
          <CaseSensitive className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleSuperscript().run()}
          className={`p-2 rounded ${editor.isActive('superscript') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Superscript"
        >
          <Superscript className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleSubscript().run()}
          className={`p-2 rounded ${editor.isActive('subscript') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Subscript"
        >
          <Subscript className="w-4 h-4" />
        </button>
      </div>

      {/* Headings & Paragraph */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={() => editor.chain().focus().setParagraph().run()}
          className={`p-2 rounded ${editor.isActive('paragraph') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Normal Text"
        >
          <Pilcrow className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 1 }).run()}
          className={`p-2 rounded ${editor.isActive('heading', { level: 1 }) ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Heading 1"
        >
          <Heading1 className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}
          className={`p-2 rounded ${editor.isActive('heading', { level: 2 }) ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Heading 2"
        >
          <Heading2 className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleHeading({ level: 3 }).run()}
          className={`p-2 rounded ${editor.isActive('heading', { level: 3 }) ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Heading 3"
        >
          <Heading3 className="w-4 h-4" />
        </button>
      </div>

      {/* Alignment */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={() => editor.chain().focus().setTextAlign('left').run()}
          className={`p-2 rounded ${editor.isActive({ textAlign: 'left' }) ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Align Left"
        >
          <AlignLeft className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().setTextAlign('center').run()}
          className={`p-2 rounded ${editor.isActive({ textAlign: 'center' }) ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Align Center"
        >
          <AlignCenter className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().setTextAlign('right').run()}
          className={`p-2 rounded ${editor.isActive({ textAlign: 'right' }) ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Align Right"
        >
          <AlignRight className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().setTextAlign('justify').run()}
          className={`p-2 rounded ${editor.isActive({ textAlign: 'justify' }) ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Justify"
        >
          <AlignJustify className="w-4 h-4" />
        </button>
      </div>

      {/* Lists */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={() => editor.chain().focus().toggleBulletList().run()}
          className={`p-2 rounded ${editor.isActive('bulletList') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Bullet List"
        >
          <List className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().toggleOrderedList().run()}
          className={`p-2 rounded ${editor.isActive('orderedList') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Numbered List"
        >
          <ListOrdered className="w-4 h-4" />
        </button>
      </div>

      {/* Special Elements */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={addBlockquote}
          className={`p-2 rounded ${editor.isActive('blockquote') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Blockquote"
        >
          <Quote className="w-4 h-4" />
        </button>
        
        <button
          onClick={addCodeBlock}
          className={`p-2 rounded ${editor.isActive('codeBlock') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Code Block"
        >
          <Code className="w-4 h-4" />
        </button>
        
        <button
          onClick={addHorizontalRule}
          className="p-2 rounded hover:bg-gray-100"
          title="Horizontal Line"
        >
          <Minus className="w-4 h-4" />
        </button>
      </div>

      {/* Media & Links */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={addImage}
          className="p-2 rounded hover:bg-gray-100"
          title="Insert Image"
        >
          <ImageIcon className="w-4 h-4" />
        </button>
        
        <button
          onClick={addTable}
          className="p-2 rounded hover:bg-gray-100"
          title="Insert Table"
        >
          <Table className="w-4 h-4" />
        </button>
        
        <button
          onClick={addLink}
          className={`p-2 rounded ${editor.isActive('link') ? 'bg-blue-100 text-blue-600' : 'hover:bg-gray-100'}`}
          title="Insert Link"
        >
          <Link className="w-4 h-4" />
        </button>
        
        <button
          onClick={removeLink}
          className="p-2 rounded hover:bg-gray-100"
          title="Remove Link"
          disabled={!editor.isActive('link')}
        >
          <Link2Off className="w-4 h-4" />
        </button>
      </div>

      {/* Layout Tools */}
      <div className="flex items-center border-r pr-2">
        <button
          onClick={clearFormatting}
          className="p-2 rounded hover:bg-gray-100"
          title="Clear Formatting"
        >
          <Zap className="w-4 h-4" />
        </button>
        
        <button
          onClick={() => editor.chain().focus().setHardBreak().run()}
          className="p-2 rounded hover:bg-gray-100"
          title="Line Break"
        >
          <TextCursor className="w-4 h-4" />
        </button>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center">
        <button
          onClick={() => {
            const wordCount = editor.storage.characterCount?.words() || 0
            alert(`Word Count: ${wordCount}`)
          }}
          className="px-3 py-1 text-sm border rounded hover:bg-gray-100"
          title="Word Count"
        >
          WC
        </button>
        
        <button
          onClick={() => {
            const html = editor.getHTML()
            navigator.clipboard.writeText(html)
            alert('HTML copied to clipboard!')
          }}
          className="px-3 py-1 text-sm border rounded hover:bg-gray-100 ml-2"
          title="Copy HTML"
        >
          HTML
        </button>
      </div>
    </div>
  )
}

export default Toolbar