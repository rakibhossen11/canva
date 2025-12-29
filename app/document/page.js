// app/page.jsx - Modern Document Writer with Font Styling
'use client';

import { useState, useEffect, useRef } from 'react';
import './document-styles.css';

export default function DocumentWriter() {
  // Document State
  const [documentContent, setDocumentContent] = useState('');
  const [title, setTitle] = useState('Untitled Document');
  const [wordCount, setWordCount] = useState(0);
  const [charCount, setCharCount] = useState(0);
  const [lastSaved, setLastSaved] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  
  // Font Styling State
  const [fontFamily, setFontFamily] = useState('Inter');
  const [fontSize, setFontSize] = useState(16);
  const [fontWeight, setFontWeight] = useState('normal');
  const [fontStyle, setFontStyle] = useState('normal');
  const [textDecoration, setTextDecoration] = useState('none');
  const [textColor, setTextColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [lineHeight, setLineHeight] = useState(1.5);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [textAlign, setTextAlign] = useState('left');
  const [textTransform, setTextTransform] = useState('none');
  
  // Editor State
  const [isFullScreen, setIsFullScreen] = useState(false);
  const [showFormatPanel, setShowFormatPanel] = useState(true);
  const [focusMode, setFocusMode] = useState(false);
  const [spellCheck, setSpellCheck] = useState(true);
  const [autoSave, setAutoSave] = useState(true);
  const [showWordCount, setShowWordCount] = useState(true);
  
  // Refs
  const editorRef = useRef(null);
  const saveTimeoutRef = useRef(null);
  
  // Font Options
  const fontFamilies = [
    { name: 'Inter', value: 'Inter', category: 'Sans-serif', preview: 'Aa' },
    { name: 'Georgia', value: 'Georgia', category: 'Serif', preview: 'Aa' },
    { name: 'Times New Roman', value: 'Times New Roman', category: 'Serif', preview: 'Aa' },
    { name: 'Arial', value: 'Arial', category: 'Sans-serif', preview: 'Aa' },
    { name: 'Courier New', value: 'Courier New', category: 'Monospace', preview: 'Aa' },
    { name: 'Verdana', value: 'Verdana', category: 'Sans-serif', preview: 'Aa' },
    { name: 'Trebuchet MS', value: 'Trebuchet MS', category: 'Sans-serif', preview: 'Aa' },
    { name: 'Garamond', value: 'Garamond', category: 'Serif', preview: 'Aa' },
    { name: 'Brush Script MT', value: 'Brush Script MT', category: 'Handwriting', preview: 'Aa' },
    { name: 'Comic Sans MS', value: 'Comic Sans MS', category: 'Casual', preview: 'Aa' },
  ];
  
  // Font Sizes
  const fontSizes = [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 32, 36, 40, 48, 56, 64, 72];
  
  // Color Palette
  const colorPalette = [
    '#000000', '#333333', '#666666', '#999999', '#CCCCCC',
    '#FF0000', '#FF6B6B', '#FFA500', '#FFD700', '#FFFF00',
    '#008000', '#00FF00', '#00CED1', '#0000FF', '#4169E1',
    '#8A2BE2', '#FF00FF', '#FF1493', '#8B4513', '#FFFFFF'
  ];
  
  // Line Heights
  const lineHeights = [1, 1.15, 1.25, 1.5, 1.75, 2, 2.5, 3];
  
  // Initialize
  useEffect(() => {
    loadDocument();
    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, []);
  
  // Update word count
  useEffect(() => {
    const words = documentContent.trim() ? documentContent.trim().split(/\s+/).length : 0;
    const chars = documentContent.length;
    setWordCount(words);
    setCharCount(chars);
  }, [documentContent]);
  
  // Auto-save
  useEffect(() => {
    if (autoSave && documentContent && isTyping) {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
      
      saveTimeoutRef.current = setTimeout(() => {
        saveDocument();
      }, 3000);
    }
    
    return () => {
      if (saveTimeoutRef.current) clearTimeout(saveTimeoutRef.current);
    };
  }, [documentContent, autoSave, isTyping]);
  
  const handleKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch(e.key.toLowerCase()) {
        case 's':
          e.preventDefault();
          saveDocument();
          break;
        case 'b':
          e.preventDefault();
          toggleBold();
          break;
        case 'i':
          e.preventDefault();
          toggleItalic();
          break;
        case 'u':
          e.preventDefault();
          toggleUnderline();
          break;
        case 'e':
          e.preventDefault();
          toggleFocusMode();
          break;
        case 'f':
          e.preventDefault();
          setIsFullScreen(!isFullScreen);
          break;
        case '1':
          e.preventDefault();
          applyHeadingStyle(1);
          break;
        case '2':
          e.preventDefault();
          applyHeadingStyle(2);
          break;
        case '3':
          e.preventDefault();
          applyHeadingStyle(3);
          break;
      }
    }
  };
  
  // Document Operations
  const loadDocument = () => {
    try {
      const saved = localStorage.getItem('current_document');
      const savedTitle = localStorage.getItem('document_title');
      const savedSettings = localStorage.getItem('document_settings');
      
      if (saved) {
        setDocumentContent(saved);
      }
      
      if (savedTitle) {
        setTitle(savedTitle);
      }
      
      if (savedSettings) {
        const settings = JSON.parse(savedSettings);
        setFontFamily(settings.fontFamily || 'Inter');
        setFontSize(settings.fontSize || 16);
        setTextColor(settings.textColor || '#000000');
        setBgColor(settings.bgColor || '#ffffff');
      }
      
      const lastSave = localStorage.getItem('last_saved');
      if (lastSave) {
        setLastSaved(`Last saved: ${new Date(lastSave).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
      }
    } catch (error) {
      console.error('Failed to load document:', error);
    }
  };
  
  const saveDocument = () => {
    try {
      localStorage.setItem('current_document', documentContent);
      localStorage.setItem('document_title', title);
      localStorage.setItem('last_saved', new Date().toISOString());
      
      const settings = {
        fontFamily,
        fontSize,
        textColor,
        bgColor,
        lineHeight,
        textAlign
      };
      localStorage.setItem('document_settings', JSON.stringify(settings));
      
      setLastSaved(`Last saved: ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`);
      setIsTyping(false);
    } catch (error) {
      console.error('Failed to save document:', error);
    }
  };
  
  const createNewDocument = () => {
    if (documentContent && !confirm('Are you sure? Unsaved changes will be lost.')) {
      return;
    }
    
    setDocumentContent('');
    setTitle('Untitled Document');
    setWordCount(0);
    setCharCount(0);
    setLastSaved('');
  };
  
  const exportDocument = (format = 'txt') => {
    let content = '';
    let mimeType = '';
    let extension = '';
    
    switch(format) {
      case 'html':
        content = `<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>${title}</title>
    <style>
        body {
            font-family: ${fontFamily}, sans-serif;
            font-size: ${fontSize}px;
            line-height: ${lineHeight};
            color: ${textColor};
            background: ${bgColor};
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
        }
    </style>
</head>
<body>
    <h1>${title}</h1>
    <div style="white-space: pre-wrap;">${documentContent}</div>
</body>
</html>`;
        mimeType = 'text/html';
        extension = 'html';
        break;
      case 'txt':
      default:
        content = `${title}\n\n${documentContent}`;
        mimeType = 'text/plain';
        extension = 'txt';
    }
    
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${title.replace(/\s+/g, '_')}.${extension}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };
  
  const printDocument = () => {
    const printWindow = window.open('', '_blank');
    printWindow.document.write(`
      <!DOCTYPE html>
      <html>
      <head>
        <title>Print - ${title}</title>
        <style>
          @page { margin: 20mm; }
          body {
            font-family: ${fontFamily}, sans-serif;
            font-size: ${fontSize}px;
            line-height: ${lineHeight};
            color: ${textColor};
            padding: 40px;
            max-width: 800px;
            margin: 0 auto;
          }
          @media print {
            body { padding: 0; }
          }
        </style>
      </head>
      <body>
        <h1>${title}</h1>
        <div style="white-space: pre-wrap;">${documentContent}</div>
        <script>
          window.onload = function() {
            window.print();
            setTimeout(() => window.close(), 1000);
          }
        </script>
      </body>
      </html>
    `);
    printWindow.document.close();
  };
  
  // Font Styling Functions
  const applyFormatting = (format, value) => {
    if (editorRef.current) {
      editorRef.current.focus();
      document.execCommand(format, false, value);
    }
  };
  
  const toggleBold = () => {
    setFontWeight(fontWeight === 'bold' ? 'normal' : 'bold');
    applyFormatting('bold', null);
  };
  
  const toggleItalic = () => {
    setFontStyle(fontStyle === 'italic' ? 'normal' : 'italic');
    applyFormatting('italic', null);
  };
  
  const toggleUnderline = () => {
    setTextDecoration(textDecoration === 'underline' ? 'none' : 'underline');
    applyFormatting('underline', null);
  };
  
  const toggleStrike = () => {
    setTextDecoration(textDecoration === 'line-through' ? 'none' : 'line-through');
    applyFormatting('strikeThrough', null);
  };
  
  const changeFontFamily = (family) => {
    setFontFamily(family);
    applyFormatting('fontName', family);
  };
  
  const changeFontSize = (size) => {
    setFontSize(size);
    applyFormatting('fontSize', size);
  };
  
  const changeTextColor = (color) => {
    setTextColor(color);
    applyFormatting('foreColor', color);
  };
  
  const changeBgColor = (color) => {
    setBgColor(color);
    if (editorRef.current) {
      editorRef.current.style.backgroundColor = color;
    }
  };
  
  const changeTextAlign = (align) => {
    setTextAlign(align);
    applyFormatting('justify' + align.charAt(0).toUpperCase() + align.slice(1), null);
  };
  
  const changeLineHeight = (height) => {
    setLineHeight(height);
    if (editorRef.current) {
      editorRef.current.style.lineHeight = height;
    }
  };
  
  const changeLetterSpacing = (spacing) => {
    setLetterSpacing(spacing);
    if (editorRef.current) {
      editorRef.current.style.letterSpacing = `${spacing}px`;
    }
  };
  
  const applyHeadingStyle = (level) => {
    const sizes = { 1: 32, 2: 24, 3: 20, 4: 18, 5: 16, 6: 14 };
    changeFontSize(sizes[level]);
    setFontWeight('bold');
    applyFormatting('bold', null);
  };
  
  const resetFormatting = () => {
    setFontFamily('Inter');
    setFontSize(16);
    setFontWeight('normal');
    setFontStyle('normal');
    setTextDecoration('none');
    setTextColor('#000000');
    setBgColor('#ffffff');
    setLineHeight(1.5);
    setLetterSpacing(0);
    setTextAlign('left');
    setTextTransform('none');
    
    if (editorRef.current) {
      editorRef.current.style.cssText = '';
      editorRef.current.focus();
    }
  };
  
  const toggleFocusMode = () => {
    setFocusMode(!focusMode);
  };
  
  const toggleFullScreen = () => {
    setIsFullScreen(!isFullScreen);
  };
  
  const handleEditorInput = (e) => {
    setDocumentContent(e.target.innerHTML);
    setIsTyping(true);
  };
  
  const handleEditorKeyDown = (e) => {
    // Handle Tab key for indentation
    if (e.key === 'Tab') {
      e.preventDefault();
      document.execCommand('insertHTML', false, '&nbsp;&nbsp;&nbsp;&nbsp;');
    }
  };
  
  const insertDateTime = () => {
    const now = new Date();
    const dateTime = now.toLocaleString();
    document.execCommand('insertText', false, dateTime);
  };
  
  const insertPlaceholderText = () => {
    const placeholder = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
    document.execCommand('insertText', false, placeholder);
  };
  
  const clearDocument = () => {
    if (window.confirm('Clear all content?')) {
      setDocumentContent('');
      if (editorRef.current) {
        editorRef.current.innerHTML = '';
      }
    }
  };
  
  // Editor style based on settings
  const editorStyle = {
    fontFamily: fontFamily,
    fontSize: `${fontSize}px`,
    fontWeight: fontWeight,
    fontStyle: fontStyle,
    textDecoration: textDecoration,
    color: textColor,
    backgroundColor: bgColor,
    lineHeight: lineHeight,
    letterSpacing: `${letterSpacing}px`,
    textAlign: textAlign,
    textTransform: textTransform,
  };
  
  return (
    <div className={`document-writer ${isFullScreen ? 'fullscreen' : ''} ${focusMode ? 'focus-mode' : ''}`}>
      {/* Top Navigation Bar */}
      <nav className="top-nav">
        <div className="nav-left">
          <button className="logo-btn" onClick={() => window.location.reload()}>
            <span className="logo-icon">✍️</span>
            <span className="logo-text">WritePad</span>
          </button>
          
          <div className="document-controls">
            <button className="nav-btn" onClick={createNewDocument} title="New Document (Ctrl+N)">
              📄 New
            </button>
            <button className="nav-btn" onClick={saveDocument} title="Save (Ctrl+S)">
              💾 Save
            </button>
            <div className="dropdown">
              <button className="nav-btn" title="Export">
                ⬇️ Export
              </button>
              <div className="dropdown-content">
                <button onClick={() => exportDocument('txt')}>Text File</button>
                <button onClick={() => exportDocument('html')}>HTML File</button>
                <button onClick={printDocument}>Print</button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="nav-center">
          <input
            type="text"
            className="document-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Document Title"
            onKeyDown={(e) => e.key === 'Enter' && e.target.blur()}
          />
        </div>
        
        <div className="nav-right">
          <button 
            className={`nav-btn ${focusMode ? 'active' : ''}`} 
            onClick={toggleFocusMode}
            title="Focus Mode (Ctrl+E)"
          >
            👁️ Focus
          </button>
          <button 
            className={`nav-btn ${isFullScreen ? 'active' : ''}`} 
            onClick={toggleFullScreen}
            title="Full Screen (Ctrl+F)"
          >
            ⛶ Full
          </button>
          <div className="auto-save">
            <label>
              <input
                type="checkbox"
                checked={autoSave}
                onChange={(e) => setAutoSave(e.target.checked)}
              />
              Auto-save
            </label>
          </div>
          <div className="user-avatar">👤</div>
        </div>
      </nav>
      
      {/* Main Formatting Toolbar */}
      <div className={`formatting-toolbar ${showFormatPanel ? 'visible' : 'hidden'}`}>
        {/* Font Family */}
        <div className="toolbar-group">
          <span className="toolbar-label">Font:</span>
          <select
            className="font-select"
            value={fontFamily}
            onChange={(e) => changeFontFamily(e.target.value)}
          >
            {fontFamilies.map(font => (
              <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                {font.name}
              </option>
            ))}
          </select>
        </div>
        
        {/* Font Size */}
        <div className="toolbar-group">
          <span className="toolbar-label">Size:</span>
          <select
            className="size-select"
            value={fontSize}
            onChange={(e) => changeFontSize(parseInt(e.target.value))}
          >
            {fontSizes.map(size => (
              <option key={size} value={size}>{size}px</option>
            ))}
          </select>
          <div className="size-controls">
            <button className="size-btn" onClick={() => changeFontSize(Math.max(8, fontSize - 1))}>-</button>
            <button className="size-btn" onClick={() => changeFontSize(Math.min(72, fontSize + 1))}>+</button>
          </div>
        </div>
        
        {/* Formatting Buttons */}
        <div className="toolbar-group">
          <button 
            className={`format-btn ${fontWeight === 'bold' ? 'active' : ''}`} 
            onClick={toggleBold}
            title="Bold (Ctrl+B)"
          >
            <strong>B</strong>
          </button>
          <button 
            className={`format-btn ${fontStyle === 'italic' ? 'active' : ''}`} 
            onClick={toggleItalic}
            title="Italic (Ctrl+I)"
          >
            <em>I</em>
          </button>
          <button 
            className={`format-btn ${textDecoration === 'underline' ? 'active' : ''}`} 
            onClick={toggleUnderline}
            title="Underline (Ctrl+U)"
          >
            <u>U</u>
          </button>
          <button 
            className={`format-btn ${textDecoration === 'line-through' ? 'active' : ''}`} 
            onClick={toggleStrike}
            title="Strikethrough"
          >
            <s>S</s>
          </button>
        </div>
        
        {/* Text Color */}
        <div className="toolbar-group">
          <div className="color-picker">
            <input
              type="color"
              value={textColor}
              onChange={(e) => changeTextColor(e.target.value)}
              title="Text Color"
            />
            <div className="color-preview" style={{ color: textColor }}>A</div>
          </div>
          <div className="color-picker">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => changeBgColor(e.target.value)}
              title="Background Color"
            />
            <div className="color-preview" style={{ backgroundColor: bgColor }}></div>
          </div>
          <div className="color-palette">
            {colorPalette.slice(0, 5).map(color => (
              <button
                key={color}
                className="color-swatch"
                style={{ backgroundColor: color }}
                onClick={() => changeTextColor(color)}
                title={color}
              />
            ))}
          </div>
        </div>
        
        {/* Alignment */}
        <div className="toolbar-group">
          <button 
            className={`format-btn ${textAlign === 'left' ? 'active' : ''}`} 
            onClick={() => changeTextAlign('left')}
            title="Align Left"
          >
            ≡
          </button>
          <button 
            className={`format-btn ${textAlign === 'center' ? 'active' : ''}`} 
            onClick={() => changeTextAlign('center')}
            title="Align Center"
          >
            ≡
          </button>
          <button 
            className={`format-btn ${textAlign === 'right' ? 'active' : ''}`} 
            onClick={() => changeTextAlign('right')}
            title="Align Right"
          >
            ≡
          </button>
          <button 
            className={`format-btn ${textAlign === 'justify' ? 'active' : ''}`} 
            onClick={() => changeTextAlign('justify')}
            title="Justify"
          >
            ≡
          </button>
        </div>
        
        {/* Spacing */}
        <div className="toolbar-group">
          <span className="toolbar-label">Line:</span>
          <select
            className="line-height-select"
            value={lineHeight}
            onChange={(e) => changeLineHeight(parseFloat(e.target.value))}
          >
            {lineHeights.map(height => (
              <option key={height} value={height}>{height}</option>
            ))}
          </select>
          
          <span className="toolbar-label">Spacing:</span>
          <div className="spacing-controls">
            <button className="spacing-btn" onClick={() => changeLetterSpacing(Math.max(-2, letterSpacing - 0.1))}>-</button>
            <span className="spacing-value">{letterSpacing.toFixed(1)}px</span>
            <button className="spacing-btn" onClick={() => changeLetterSpacing(Math.min(10, letterSpacing + 0.1))}>+</button>
          </div>
        </div>
        
        {/* Quick Actions */}
        <div className="toolbar-group">
          <button className="format-btn" onClick={resetFormatting} title="Reset Formatting">
            ↺
          </button>
          <button className="format-btn" onClick={insertDateTime} title="Insert Date/Time">
            📅
          </button>
          <button className="format-btn" onClick={() => setShowFormatPanel(!showFormatPanel)}>
            {showFormatPanel ? '▲' : '▼'}
          </button>
        </div>
      </div>
      
      {/* Main Editor Area */}
      <div className="editor-container">
        {/* Quick Format Sidebar */}
        <div className="quick-format-sidebar">
          <div className="sidebar-section">
            <h4>Headings</h4>
            <button className="heading-btn" onClick={() => applyHeadingStyle(1)}>
              <span style={{ fontSize: '20px', fontWeight: 'bold' }}>H1</span>
            </button>
            <button className="heading-btn" onClick={() => applyHeadingStyle(2)}>
              <span style={{ fontSize: '18px', fontWeight: 'bold' }}>H2</span>
            </button>
            <button className="heading-btn" onClick={() => applyHeadingStyle(3)}>
              <span style={{ fontSize: '16px', fontWeight: 'bold' }}>H3</span>
            </button>
          </div>
          
          <div className="sidebar-section">
            <h4>Fonts</h4>
            {fontFamilies.slice(0, 5).map(font => (
              <button
                key={font.value}
                className="font-preview-btn"
                style={{ fontFamily: font.value }}
                onClick={() => changeFontFamily(font.value)}
                title={font.name}
              >
                {font.preview}
              </button>
            ))}
          </div>
          
          <div className="sidebar-section">
            <h4>Colors</h4>
            <div className="color-grid">
              {colorPalette.map(color => (
                <button
                  key={color}
                  className="color-btn"
                  style={{ backgroundColor: color }}
                  onClick={() => changeTextColor(color)}
                  title={color}
                />
              ))}
            </div>
          </div>
          
          <div className="sidebar-section">
            <h4>Quick Actions</h4>
            <button className="action-btn" onClick={insertPlaceholderText}>
              📝 Lorem
            </button>
            <button className="action-btn" onClick={clearDocument}>
              🗑️ Clear
            </button>
            <button className="action-btn" onClick={() => setSpellCheck(!spellCheck)}>
              {spellCheck ? '✓ Spell' : '✗ Spell'}
            </button>
          </div>
        </div>
        
        {/* Main Editor */}
        <div className="main-editor">
          <div 
            ref={editorRef}
            className="editor-content"
            contentEditable
            suppressContentEditableWarning
            style={editorStyle}
            onInput={handleEditorInput}
            onKeyDown={handleEditorKeyDown}
            onFocus={() => setIsTyping(true)}
            onBlur={() => setIsTyping(false)}
            spellCheck={spellCheck}
            data-placeholder="Start writing here... (Tip: Use Ctrl+B for bold, Ctrl+I for italic, Ctrl+U for underline)"
          />
        </div>
        
        {/* Info Sidebar */}
        <div className="info-sidebar">
          <div className="info-section">
            <h4>Document Info</h4>
            <div className="info-item">
              <span className="info-label">Words:</span>
              <span className="info-value">{wordCount}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Characters:</span>
              <span className="info-value">{charCount}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Lines:</span>
              <span className="info-value">{documentContent.split('\n').length}</span>
            </div>
            <div className="info-item">
              <span className="info-label">Reading Time:</span>
              <span className="info-value">{Math.ceil(wordCount / 200)} min</span>
            </div>
          </div>
          
          <div className="info-section">
            <h4>Current Style</h4>
            <div className="style-preview">
              <div 
                className="preview-text"
                style={{
                  fontFamily: fontFamily,
                  fontSize: `${fontSize}px`,
                  fontWeight: fontWeight,
                  fontStyle: fontStyle,
                  color: textColor,
                  backgroundColor: bgColor,
                  padding: '8px',
                  borderRadius: '4px',
                  marginBottom: '8px'
                }}
              >
                Sample Text
              </div>
              <div className="style-details">
                <div>{fontFamily}</div>
                <div>{fontSize}px</div>
                <div>{fontWeight === 'bold' ? 'Bold' : 'Normal'}</div>
                <div>{fontStyle === 'italic' ? 'Italic' : 'Normal'}</div>
              </div>
            </div>
          </div>
          
          <div className="info-section">
            <h4>Keyboard Shortcuts</h4>
            <div className="shortcuts">
              <div className="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>S</kbd> <span>Save</span>
              </div>
              <div className="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>B</kbd> <span>Bold</span>
              </div>
              <div className="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>I</kbd> <span>Italic</span>
              </div>
              <div className="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>U</kbd> <span>Underline</span>
              </div>
              <div className="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>E</kbd> <span>Focus Mode</span>
              </div>
              <div className="shortcut-item">
                <kbd>Ctrl</kbd> + <kbd>F</kbd> <span>Full Screen</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Status Bar */}
      <footer className="status-bar">
        <div className="status-left">
          <span className="status-item">
            {lastSaved || 'Not saved yet'}
          </span>
          <span className="status-item">
            {isTyping ? '● Typing...' : '✓ Ready'}
          </span>
        </div>
        
        <div className="status-center">
          {showWordCount && (
            <>
              <span className="status-item">
                Words: {wordCount}
              </span>
              <span className="status-item">
                Characters: {charCount}
              </span>
              <span className="status-item">
                Font: {fontFamily} {fontSize}px
              </span>
            </>
          )}
          <button 
            className="toggle-word-count"
            onClick={() => setShowWordCount(!showWordCount)}
            title="Toggle word count"
          >
            {showWordCount ? '👁️' : '👁️‍🗨️'}
          </button>
        </div>
        
        <div className="status-right">
          <span className="status-item">
            {new Date().toLocaleDateString()} {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
          </span>
          <button 
            className="format-panel-toggle"
            onClick={() => setShowFormatPanel(!showFormatPanel)}
          >
            {showFormatPanel ? 'Hide Toolbar' : 'Show Toolbar'}
          </button>
        </div>
      </footer>
      
      {/* Floating Action Button */}
      <button className="fab" onClick={saveDocument} title="Save Document">
        💾
      </button>
    </div>
  );
}