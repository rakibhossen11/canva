// app/page.jsx - Canva-Inspired Editor with AI Features
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import './editor-styles.css';
import CustomPDFGenerator from './components/pdf/pdf';
import PDFManager from './components/pdf/pdf';

export default function CanvaEditor() {
  // State Management
  const [documents, setDocuments] = useState([]);
  const [currentDoc, setCurrentDoc] = useState(null);
  const [content, setContent] = useState('');
  const [title, setTitle] = useState('Untitled Design');
  const [isSaved, setIsSaved] = useState(true);
  const [activeTab, setActiveTab] = useState('templates');
  const [showAI, setShowAI] = useState(false);
  const [aiQuery, setAiQuery] = useState('');
  const [aiResponse, setAiResponse] = useState('');
  const [isAILoading, setIsAILoading] = useState(false);
  
  // Font & Style States
  const [fontFamily, setFontFamily] = useState('Inter');
  const [fontSize, setFontSize] = useState(26);
  const [fontWeight, setFontWeight] = useState('normal');
  const [fontStyle, setFontStyle] = useState('normal');
  const [textDecoration, setTextDecoration] = useState('none');
  const [textColor, setTextColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [textAlign, setTextAlign] = useState('left');
  const [lineHeight, setLineHeight] = useState(1.5);
  const [letterSpacing, setLetterSpacing] = useState(0);
  const [textTransform, setTextTransform] = useState('none');
  const [opacity, setOpacity] = useState(1);
  
  // Element States
  const [selectedElement, setSelectedElement] = useState(null);
  const [elements, setElements] = useState([
    { id: '1', type: 'text', content: 'Start designing...', x: 100, y: 100, width: 300, height: 100, fontSize: 26, fontFamily: 'Inter', color: '#000000', rotation: 0 },
  ]);
  const [activeTool, setActiveTool] = useState('select');
  
  // Canvas State
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });
  const [zoom, setZoom] = useState(100);
  const [showGrid, setShowGrid] = useState(true);
  const [canvasBg, setCanvasBg] = useState('#ffffff');
  
  // Refs
  const editorRef = useRef(null);
  const canvasRef = useRef(null);
  const fileInputRef = useRef(null);
  const imageInputRef = useRef(null);
  
  // Font Options
  const fontOptions = [
    { name: 'Canva Sans', value: 'Canva Sans', category: 'Sans-serif' },
    { name: 'Inter', value: 'Inter', category: 'Sans-serif' },
    { name: 'Montserrat', value: 'Montserrat', category: 'Sans-serif' },
    { name: 'Roboto', value: 'Roboto', category: 'Sans-serif' },
    { name: 'Open Sans', value: 'Open Sans', category: 'Sans-serif' },
    { name: 'Lato', value: 'Lato', category: 'Sans-serif' },
    { name: 'Poppins', value: 'Poppins', category: 'Sans-serif' },
    { name: 'Playfair Display', value: 'Playfair Display', category: 'Serif' },
    { name: 'Merriweather', value: 'Merriweather', category: 'Serif' },
    { name: 'Georgia', value: 'Georgia', category: 'Serif' },
    { name: 'Dancing Script', value: 'Dancing Script', category: 'Handwriting' },
    { name: 'Pacifico', value: 'Pacifico', category: 'Handwriting' },
    { name: 'Caveat', value: 'Caveat', category: 'Handwriting' },
  ];
  
  // Font Sizes
  const fontSizeOptions = [8, 9, 10, 11, 12, 14, 16, 18, 20, 22, 24, 26, 28, 32, 36, 40, 48, 56, 64, 72, 96, 120];
  
  // Templates
  const templates = [
    {
      id: 'social',
      name: 'Social Media Post',
      category: 'Social Media',
      thumbnail: '📱',
      size: { width: 1080, height: 1080 },
      elements: [
        { id: 'bg', type: 'shape', x: 0, y: 0, width: 1080, height: 1080, color: '#4F46E5', rotation: 0 },
        { id: 'text1', type: 'text', content: 'NEW POST', x: 100, y: 200, width: 800, fontSize: 48, fontFamily: 'Montserrat', color: '#ffffff', textAlign: 'center' },
        { id: 'text2', type: 'text', content: 'Share something amazing', x: 100, y: 300, width: 800, fontSize: 32, fontFamily: 'Inter', color: '#ffffff', textAlign: 'center' },
      ]
    },
    {
      id: 'presentation',
      name: 'Presentation Slide',
      category: 'Business',
      thumbnail: '📊',
      size: { width: 1920, height: 1080 },
      elements: [
        { id: 'bg', type: 'shape', x: 0, y: 0, width: 1920, height: 1080, color: '#1F2937', rotation: 0 },
        { id: 'text1', type: 'text', content: 'ANNUAL REPORT 2024', x: 100, y: 200, width: 1720, fontSize: 64, fontFamily: 'Inter', color: '#ffffff', textAlign: 'center', fontWeight: 'bold' },
        { id: 'text2', type: 'text', content: 'Key Achievements & Goals', x: 100, y: 350, width: 1720, fontSize: 36, fontFamily: 'Inter', color: '#D1D5DB', textAlign: 'center' },
      ]
    },
    {
      id: 'flyer',
      name: 'Event Flyer',
      category: 'Marketing',
      thumbnail: '📰',
      size: { width: 850, height: 1100 },
      elements: [
        { id: 'bg', type: 'shape', x: 0, y: 0, width: 850, height: 1100, color: '#FEF3C7', rotation: 0 },
        { id: 'text1', type: 'text', content: 'SUMMER FESTIVAL', x: 100, y: 150, width: 650, fontSize: 56, fontFamily: 'Poppins', color: '#92400E', textAlign: 'center', fontWeight: 'bold' },
        { id: 'text2', type: 'text', content: 'Join us for the biggest event of the year!', x: 100, y: 250, width: 650, fontSize: 24, fontFamily: 'Inter', color: '#78350F', textAlign: 'center' },
      ]
    },
    {
      id: 'invitation',
      name: 'Wedding Invitation',
      category: 'Events',
      thumbnail: '💌',
      size: { width: 600, height: 800 },
      elements: [
        { id: 'bg', type: 'shape', x: 0, y: 0, width: 600, height: 800, color: '#FAF5FF', rotation: 0 },
        { id: 'text1', type: 'text', content: 'Sarah & John', x: 50, y: 200, width: 500, fontSize: 48, fontFamily: 'Dancing Script', color: '#7C3AED', textAlign: 'center' },
        { id: 'text2', type: 'text', content: 'Invite you to their wedding', x: 50, y: 280, width: 500, fontSize: 20, fontFamily: 'Merriweather', color: '#6B7280', textAlign: 'center' },
      ]
    },
    {
      id: 'resume',
      name: 'Modern Resume',
      category: 'Business',
      thumbnail: '📄',
      size: { width: 850, height: 1100 },
      elements: [
        { id: 'bg', type: 'shape', x: 0, y: 0, width: 850, height: 1100, color: '#ffffff', rotation: 0 },
        { id: 'sidebar', type: 'shape', x: 0, y: 0, width: 300, height: 1100, color: '#1F2937', rotation: 0 },
        { id: 'text1', type: 'text', content: 'JOHN DOE', x: 350, y: 100, width: 450, fontSize: 36, fontFamily: 'Inter', color: '#111827', fontWeight: 'bold' },
        { id: 'text2', type: 'text', content: 'Senior Product Designer', x: 350, y: 150, width: 450, fontSize: 18, fontFamily: 'Inter', color: '#6B7280' },
      ]
    },
  ];
  
  // Colors
  const colorPalette = [
    '#000000', '#FFFFFF', '#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0', '#118AB2', '#073B4C',
    '#7209B7', '#3A86FF', '#FB5607', '#8338EC', '#FF006E', '#FFBE0B', '#3A86FF', '#FF5A8C',
    '#8AC926', '#1982C4', '#6A4C93', '#F15BB5', '#00BBF9', '#00F5D4', '#FF9E00', '#9B5DE5'
  ];
  
  // AI Suggestions
  const aiSuggestions = [
    "Write a social media post about our new product",
    "Create a catchy headline for a marketing campaign",
    "Generate content for a business presentation",
    "Write an engaging Instagram caption",
    "Create a professional email template",
    "Generate ideas for a blog post",
    "Write product descriptions",
    "Create a wedding invitation message"
  ];
  
  // Initialize
  useEffect(() => {
    loadDocuments();
    document.addEventListener('keydown', handleKeyDown);
    
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);
  
  const handleKeyDown = (e) => {
    if (e.ctrlKey || e.metaKey) {
      switch(e.key.toLowerCase()) {
        case 's':
          e.preventDefault();
          saveDocument();
          break;
        case 'n':
          e.preventDefault();
          createNewDocument();
          break;
        case 'z':
          if (e.shiftKey) redo();
          else undo();
          break;
        case 'c':
          e.preventDefault();
          copyElement();
          break;
        case 'v':
          e.preventDefault();
          pasteElement();
          break;
        case 'd':
          e.preventDefault();
          duplicateElement();
          break;
        case 'delete':
        case 'backspace':
          e.preventDefault();
          deleteElement();
          break;
      }
    }
  };
  
  // Document Management
  const createNewDocument = useCallback((templateId = null) => {
    if (templateId) {
      const template = templates.find(t => t.id === templateId);
      if (template) {
        setCanvasSize(template.size);
        setElements(template.elements);
      }
    } else {
      setCanvasSize({ width: 800, height: 600 });
      setElements([{ 
        id: '1', 
        type: 'text', 
        content: 'Start designing...', 
        x: 100, y: 100, 
        width: 300, height: 100, 
        fontSize: 26, 
        fontFamily: 'Inter', 
        color: '#000000', 
        rotation: 0 
      }]);
    }
    
    const newDoc = {
      id: Date.now().toString(),
      title: `Design ${documents.length + 1}`,
      content: '',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    setCurrentDoc(newDoc);
    setTitle(newDoc.title);
    setIsSaved(false);
    setSelectedElement(null);
  }, [documents.length, templates]);
  
  const saveDocument = useCallback(() => {
    const docData = {
      canvasSize,
      elements,
      title,
      styles: {
        fontFamily, fontSize, textColor, bgColor
      }
    };
    
    if (!currentDoc) {
      const newDoc = {
        id: Date.now().toString(),
        title: title || 'Untitled Design',
        content: JSON.stringify(docData),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      
      setDocuments(prev => [...prev, newDoc]);
      setCurrentDoc(newDoc);
      localStorage.setItem('canva_documents', JSON.stringify([...documents, newDoc]));
    } else {
      const updatedDoc = {
        ...currentDoc,
        title,
        content: JSON.stringify(docData),
        updatedAt: new Date().toISOString()
      };
      
      setDocuments(prev => prev.map(doc => 
        doc.id === currentDoc.id ? updatedDoc : doc
      ));
      setCurrentDoc(updatedDoc);
      localStorage.setItem('canva_documents', JSON.stringify(
        documents.map(doc => doc.id === currentDoc.id ? updatedDoc : doc)
      ));
    }
    
    setIsSaved(true);
  }, [currentDoc, title, canvasSize, elements, fontFamily, fontSize, textColor, bgColor, documents]);
  
  const loadDocuments = () => {
    try {
      const saved = localStorage.getItem('canva_documents');
      if (saved) {
        const docs = JSON.parse(saved);
        setDocuments(docs);
      }
    } catch (error) {
      console.error('Failed to load documents:', error);
    }
  };
  
  // Canvas Operations
  const addTextElement = () => {
    const newElement = {
      id: Date.now().toString(),
      type: 'text',
      content: 'Double click to edit',
      x: 100,
      y: 100,
      width: 200,
      height: 50,
      fontSize: fontSize,
      fontFamily: fontFamily,
      color: textColor,
      fontWeight: fontWeight,
      fontStyle: fontStyle,
      textDecoration: textDecoration,
      textAlign: textAlign,
      lineHeight: lineHeight,
      letterSpacing: letterSpacing,
      rotation: 0,
      opacity: opacity
    };
    
    setElements(prev => [...prev, newElement]);
    setSelectedElement(newElement.id);
    setIsSaved(false);
  };
  
  const addShapeElement = (shapeType, color) => {
    const newElement = {
      id: Date.now().toString(),
      type: 'shape',
      shapeType: shapeType || 'rectangle',
      color: color || '#4ECDC4',
      x: 200,
      y: 200,
      width: 150,
      height: 150,
      rotation: 0,
      opacity: opacity
    };
    
    setElements(prev => [...prev, newElement]);
    setSelectedElement(newElement.id);
    setIsSaved(false);
  };
  
  const addImageElement = () => {
    if (imageInputRef.current) {
      imageInputRef.current.click();
    }
  };
  
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newElement = {
          id: Date.now().toString(),
          type: 'image',
          src: e.target.result,
          x: 200,
          y: 200,
          width: 200,
          height: 150,
          rotation: 0,
          opacity: opacity
        };
        
        setElements(prev => [...prev, newElement]);
        setSelectedElement(newElement.id);
        setIsSaved(false);
      };
      reader.readAsDataURL(file);
    }
  };
  
  // Element Operations
  const updateElement = (id, updates) => {
    setElements(prev => prev.map(element => 
      element.id === id ? { ...element, ...updates } : element
    ));
    setIsSaved(false);
  };
  
  const deleteElement = () => {
    if (selectedElement) {
      setElements(prev => prev.filter(element => element.id !== selectedElement));
      setSelectedElement(null);
      setIsSaved(false);
    }
  };
  
  const duplicateElement = () => {
    if (selectedElement) {
      const element = elements.find(el => el.id === selectedElement);
      if (element) {
        const newElement = {
          ...element,
          id: Date.now().toString(),
          x: element.x + 20,
          y: element.y + 20
        };
        setElements(prev => [...prev, newElement]);
        setSelectedElement(newElement.id);
        setIsSaved(false);
      }
    }
  };
  
  const copyElement = () => {
    if (selectedElement) {
      const element = elements.find(el => el.id === selectedElement);
      if (element) {
        navigator.clipboard.writeText(JSON.stringify(element));
      }
    }
  };
  
  const pasteElement = async () => {
    try {
      const text = await navigator.clipboard.readText();
      const element = JSON.parse(text);
      if (element && element.type) {
        const newElement = {
          ...element,
          id: Date.now().toString(),
          x: element.x + 20,
          y: element.y + 20
        };
        setElements(prev => [...prev, newElement]);
        setSelectedElement(newElement.id);
        setIsSaved(false);
      }
    } catch (error) {
      console.error('Failed to paste element:', error);
    }
  };
  
  const undo = () => {
    // Implementation for undo stack
    console.log('Undo');
  };
  
  const redo = () => {
    // Implementation for redo stack
    console.log('Redo');
  };
  
  // Text Formatting
  const applyTextFormat = (format, value) => {
    if (selectedElement) {
      const element = elements.find(el => el.id === selectedElement);
      if (element && element.type === 'text') {
        updateElement(selectedElement, { [format]: value });
        
        // Update global styles if this is the selected element
        if (format === 'fontFamily') setFontFamily(value);
        if (format === 'fontSize') setFontSize(value);
        if (format === 'color') setTextColor(value);
        if (format === 'fontWeight') setFontWeight(value);
        if (format === 'fontStyle') setFontStyle(value);
        if (format === 'textDecoration') setTextDecoration(value);
        if (format === 'textAlign') setTextAlign(value);
        if (format === 'lineHeight') setLineHeight(value);
        if (format === 'letterSpacing') setLetterSpacing(value);
      }
    }
  };
  
  const applyHeadingStyle = (headingLevel) => {
    const sizes = { h1: 48, h2: 36, h3: 28, h4: 22, h5: 18, h6: 16 };
    const weights = { h1: 'bold', h2: 'bold', h3: 'bold', h4: 'semibold', h5: 'semibold', h6: 'normal' };
    
    applyTextFormat('fontSize', sizes[headingLevel]);
    applyTextFormat('fontWeight', weights[headingLevel]);
  };
  
  // AI Features
  const askAI = async () => {
    if (!aiQuery.trim()) return;
    
    setIsAILoading(true);
    
    // Simulate AI API call
    setTimeout(() => {
      const responses = {
        'social media': "🌟 Exciting News! We're launching something amazing soon! Stay tuned for updates! #ComingSoon #NewProduct",
        'headline': "Revolutionize Your Workflow: The Ultimate Productivity Tool",
        'presentation': "Welcome to our quarterly review. This quarter, we achieved 150% growth and expanded to 3 new markets.",
        'caption': "Living life one adventure at a time! 🌍✨ #Wanderlust #TravelGoals",
        'email': "Dear Team,\n\nI'm excited to announce our new initiative that will transform our workflow and boost productivity.",
        'blog': "In today's digital age, staying ahead means embracing innovation. Here's how you can transform your business...",
        'product': "Experience unparalleled performance with our latest product. Designed for efficiency and built to last.",
        'wedding': "With joy in our hearts, we invite you to celebrate our special day as we begin our journey together."
      };
      
      let response = "Here's some content for you:\n\n";
      
      // Check for keywords
      if (aiQuery.toLowerCase().includes('social media')) {
        response += responses['social media'];
      } else if (aiQuery.toLowerCase().includes('headline')) {
        response += responses['headline'];
      } else if (aiQuery.toLowerCase().includes('presentation')) {
        response += responses['presentation'];
      } else if (aiQuery.toLowerCase().includes('caption')) {
        response += responses['caption'];
      } else if (aiQuery.toLowerCase().includes('email')) {
        response += responses['email'];
      } else if (aiQuery.toLowerCase().includes('blog')) {
        response += responses['blog'];
      } else if (aiQuery.toLowerCase().includes('product')) {
        response += responses['product'];
      } else if (aiQuery.toLowerCase().includes('wedding')) {
        response += responses['wedding'];
      } else {
        response += "Here's some sample content:\n\nCreate engaging content that resonates with your audience. Focus on clear messaging, compelling visuals, and a strong call to action.";
      }
      
      setAiResponse(response);
      setIsAILoading(false);
    }, 1500);
  };
  
  const applyAIResponse = () => {
    if (selectedElement && aiResponse) {
      const element = elements.find(el => el.id === selectedElement);
      if (element && element.type === 'text') {
        updateElement(selectedElement, { content: aiResponse.split('\n\n')[1] || aiResponse });
      }
    }
    setShowAI(false);
    setAiQuery('');
    setAiResponse('');
  };
  
  const handleAISuggestion = (suggestion) => {
    setAiQuery(suggestion);
    setShowAI(true);
  };
  
  // Canvas Size Presets
  const canvasPresets = [
    { name: 'Instagram Post', width: 1080, height: 1080 },
    { name: 'Instagram Story', width: 1080, height: 1920 },
    { name: 'Facebook Post', width: 1200, height: 630 },
    { name: 'Twitter Post', width: 1200, height: 675 },
    { name: 'YouTube Thumbnail', width: 1280, height: 720 },
    { name: 'Pinterest Pin', width: 1000, height: 1500 },
    { name: 'A4 Document', width: 794, height: 1123 },
    { name: 'Presentation', width: 1920, height: 1080 },
  ];
  
  const changeCanvasSize = (width, height) => {
    setCanvasSize({ width, height });
    setIsSaved(false);
  };
  
  // Render Element
  const renderElement = (element) => {
    const isSelected = element.id === selectedElement;
    
    const baseStyle = {
      position: 'absolute',
      left: `${element.x}px`,
      top: `${element.y}px`,
      width: `${element.width}px`,
      height: element.height ? `${element.height}px` : 'auto',
      transform: `rotate(${element.rotation || 0}deg)`,
      opacity: element.opacity || 1,
      cursor: 'move',
      border: isSelected ? '2px dashed #3B82F6' : 'none',
      borderRadius: isSelected ? '4px' : '0',
      outline: 'none'
    };
    
    switch (element.type) {
      case 'text':
        return (
          <div
            key={element.id}
            style={{
              ...baseStyle,
              fontSize: `${element.fontSize || 16}px`,
              fontFamily: element.fontFamily || 'Inter',
              color: element.color || '#000000',
              fontWeight: element.fontWeight || 'normal',
              fontStyle: element.fontStyle || 'normal',
              textDecoration: element.textDecoration || 'none',
              textAlign: element.textAlign || 'left',
              lineHeight: element.lineHeight || 1.5,
              letterSpacing: `${element.letterSpacing || 0}px`,
              backgroundColor: 'transparent',
              padding: '8px',
              minHeight: '40px'
            }}
            contentEditable
            suppressContentEditableWarning
            onInput={(e) => updateElement(element.id, { content: e.currentTarget.textContent })}
            onClick={() => setSelectedElement(element.id)}
            onDoubleClick={(e) => e.stopPropagation()}
          >
            {element.content}
          </div>
        );
        
      case 'shape':
        const shapeStyle = {
          ...baseStyle,
          backgroundColor: element.color || '#4ECDC4',
          borderRadius: element.shapeType === 'circle' ? '50%' : element.shapeType === 'rounded' ? '20px' : '0'
        };
        
        return (
          <div
            key={element.id}
            style={shapeStyle}
            onClick={() => setSelectedElement(element.id)}
          />
        );
        
      case 'image':
        return (
          <img
            key={element.id}
            src={element.src}
            alt="Uploaded"
            style={{
              ...baseStyle,
              objectFit: 'cover'
            }}
            onClick={() => setSelectedElement(element.id)}
          />
        );
        
      default:
        return null;
    }
  };
  
  // Format Date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString();
  };
  
  return (
    <div className="canva-editor">
      {/* Hidden Inputs */}
      <input type="file" ref={fileInputRef} style={{ display: 'none' }} />
      <input type="file" ref={imageInputRef} accept="image/*" onChange={handleImageUpload} style={{ display: 'none' }} />
      
      {/* Top Navigation */}
      <nav className="top-nav">
        <div className="nav-left">
          <button className="logo-btn" onClick={() => createNewDocument()}>
            <span className="logo-icon">🎨</span>
            <span className="logo-text">Canva Editor</span>
          </button>
          
          <div className="document-info">
            <input
              type="text"
              className="document-title-input"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setIsSaved(false);
              }}
              placeholder="Untitled Design"
            />
            <span className={`save-status ${isSaved ? 'saved' : 'unsaved'}`}>
              {isSaved ? 'Saved' : '● Unsaved'}
            </span>
          </div>
        </div>
        
        <div className="nav-center">
          <button className="nav-btn" onClick={undo} title="Undo (Ctrl+Z)">
            ↩️
          </button>
          <button className="nav-btn" onClick={redo} title="Redo (Ctrl+Shift+Z)">
            ↪️
          </button>
          <div className="separator"></div>
          
          <div className="zoom-controls">
            <button className="nav-btn" onClick={() => setZoom(Math.max(50, zoom - 10))}>
              🔍-
            </button>
            <span className="zoom-value">{zoom}%</span>
            <button className="nav-btn" onClick={() => setZoom(Math.min(200, zoom + 10))}>
              🔍+
            </button>
          </div>
          
          <div className="separator"></div>
          
          <button className="nav-btn" onClick={() => setShowGrid(!showGrid)}>
            {showGrid ? '🔲 Grid' : '⬜ Grid'}
          </button>
        </div>
        
        <div className="nav-right">
          <button className="nav-btn primary" onClick={saveDocument}>
            💾 Save
          </button>
          <button className="nav-btn" onClick={() => window.print()}>
            🖨️ Print
          </button>
          <button className="nav-btn" onClick={() => exportDocument()}>
            ⬇️ Export
          </button>
          <div className="user-avatar">👤</div>
        </div>
      </nav>
      
      {/* Main Toolbar */}
      <div className="main-toolbar">
        {/* Left Side - Tools */}
        <div className="toolbar-section">
          <button className={`tool-btn ${activeTool === 'select' ? 'active' : ''}`} onClick={() => setActiveTool('select')}>
            ↖️ Select
          </button>
          <button className={`tool-btn ${activeTool === 'text' ? 'active' : ''}`} onClick={addTextElement}>
            T Text
          </button>
          <button className="tool-btn" onClick={() => addShapeElement('rectangle', '#4ECDC4')}>
            ▭ Shape
          </button>
          <button className="tool-btn" onClick={addImageElement}>
            🖼️ Image
          </button>
          
          {selectedElement && (
            <>
              <div className="separator"></div>
              <button className="tool-btn danger" onClick={deleteElement} title="Delete (Delete)">
                🗑️ Delete
              </button>
              <button className="tool-btn" onClick={duplicateElement} title="Duplicate (Ctrl+D)">
                📋 Duplicate
              </button>
            </>
          )}
        </div>
        
        {/* Center - Text Formatting */}
        <div className="toolbar-section">
          <div className="heading-buttons">
            <button className="heading-btn" onClick={() => applyHeadingStyle('h1')} title="Heading 1">
              H1
            </button>
            <button className="heading-btn" onClick={() => applyHeadingStyle('h2')} title="Heading 2">
              H2
            </button>
            <button className="heading-btn" onClick={() => applyHeadingStyle('h3')} title="Heading 3">
              H3
            </button>
          </div>
          
          <select 
            className="font-select" 
            value={fontFamily} 
            onChange={(e) => applyTextFormat('fontFamily', e.target.value)}
          >
            {fontOptions.map(font => (
              <option key={font.value} value={font.value} style={{ fontFamily: font.value }}>
                {font.name}
              </option>
            ))}
          </select>
          
          <select 
            className="size-select" 
            value={fontSize} 
            onChange={(e) => applyTextFormat('fontSize', parseInt(e.target.value))}
          >
            {fontSizeOptions.map(size => (
              <option key={size} value={size}>{size}</option>
            ))}
          </select>
          
          <button 
            className={`format-btn ${fontWeight === 'bold' ? 'active' : ''}`} 
            onClick={() => applyTextFormat('fontWeight', fontWeight === 'bold' ? 'normal' : 'bold')}
            title="Bold (Ctrl+B)"
          >
            <strong>B</strong>
          </button>
          
          {/* <button 
            className={`format-btn ${italic ? 'active' : ''}`} 
            onClick={() => applyTextFormat('fontStyle', fontStyle === 'italic' ? 'normal' : 'italic')}
            title="Italic (Ctrl+I)"
          >
            <em>I</em>
          </button> */}
          
          <button 
            className={`format-btn ${textDecoration === 'underline' ? 'active' : ''}`} 
            onClick={() => applyTextFormat('textDecoration', textDecoration === 'underline' ? 'none' : 'underline')}
            title="Underline (Ctrl+U)"
          >
            <u>U</u>
          </button>
          
          <button 
            className={`format-btn ${textDecoration === 'line-through' ? 'active' : ''}`} 
            onClick={() => applyTextFormat('textDecoration', textDecoration === 'line-through' ? 'none' : 'line-through')}
            title="Strikethrough"
          >
            <s>S</s>
          </button>
          
          <div className="separator"></div>
          
          <button 
            className={`format-btn ${textAlign === 'left' ? 'active' : ''}`} 
            onClick={() => applyTextFormat('textAlign', 'left')}
            title="Align Left"
          >
            ≡
          </button>
          
          <button 
            className={`format-btn ${textAlign === 'center' ? 'active' : ''}`} 
            onClick={() => applyTextFormat('textAlign', 'center')}
            title="Align Center"
          >
            ≡
          </button>
          
          <button 
            className={`format-btn ${textAlign === 'right' ? 'active' : ''}`} 
            onClick={() => applyTextFormat('textAlign', 'right')}
            title="Align Right"
          >
            ≡
          </button>
        </div>
        
        {/* Right Side - Colors & AI */}
        <div className="toolbar-section">
          <div className="color-picker">
            <input
              type="color"
              value={textColor}
              onChange={(e) => applyTextFormat('color', e.target.value)}
              title="Text Color"
            />
          </div>
          
          <div className="color-picker">
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setCanvasBg(e.target.value)}
              title="Background Color"
            />
          </div>
          
          <div className="separator"></div>
          
          <button className="ai-btn" onClick={() => setShowAI(!showAI)}>
            ✨ Ask AI
          </button>
        </div>
      </div>
      
      {/* Main Content */}
      <div className="main-content">
        {/* Left Sidebar */}
        <div className="left-sidebar">
          <div className="sidebar-tabs">
            <button 
              className={`tab-btn ${activeTab === 'templates' ? 'active' : ''}`} 
              onClick={() => setActiveTab('templates')}
            >
              📋 Templates
            </button>
            <button 
              className={`tab-btn ${activeTab === 'uploads' ? 'active' : ''}`} 
              onClick={() => setActiveTab('uploads')}
            >
              📤 Uploads
            </button>
            <button 
              className={`tab-btn ${activeTab === 'elements' ? 'active' : ''}`} 
              onClick={() => setActiveTab('elements')}
            >
              ⭐ Elements
            </button>
            <PDFManager />
            <button 
              className={`tab-btn ${activeTab === 'projects' ? 'active' : ''}`} 
              onClick={() => setActiveTab('projects')}
            >
              📁 Projects
            </button>
          </div>
          
          <div className="sidebar-content">
            {activeTab === 'templates' && (
              <div className="templates-grid">
                {templates.map(template => (
                  <div
                    key={template.id}
                    className="template-card"
                    onClick={() => createNewDocument(template.id)}
                  >
                    <div className="template-thumbnail">
                      {template.thumbnail}
                    </div>
                    <div className="template-info">
                      <h4>{template.name}</h4>
                      <span className="template-category">{template.category}</span>
                      <span className="template-size">{template.size.width} × {template.size.height}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
            
            {activeTab === 'elements' && (
              <div className="elements-grid">
                <div className="element-category">
                  <h4>Shapes</h4>
                  <div className="shapes-grid">
                    {['rectangle', 'circle', 'rounded', 'triangle'].map(shape => (
                      <button
                        key={shape}
                        className="shape-btn"
                        onClick={() => addShapeElement(shape, colorPalette[Math.floor(Math.random() * colorPalette.length)])}
                      >
                        {shape === 'rectangle' && '▭'}
                        {shape === 'circle' && '●'}
                        {shape === 'rounded' && '▢'}
                        {shape === 'triangle' && '▶'}
                      </button>
                    ))}
                  </div>
                </div>
                
                <div className="element-category">
                  <h4>Colors</h4>
                  <div className="colors-grid">
                    {colorPalette.map(color => (
                      <button
                        key={color}
                        className="color-btn"
                        style={{ backgroundColor: color }}
                        onClick={() => setTextColor(color)}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}
            
            {activeTab === 'projects' && (
              <div className="projects-list">
                <div className="projects-header">
                  <h4>Your Designs</h4>
                  <button className="new-btn" onClick={createNewDocument}>
                    + New
                  </button>
                </div>
                
                <div className="projects-grid">
                  {documents.map(doc => (
                    <div
                      key={doc.id}
                      className="project-card"
                      onClick={() => {
                        try {
                          const data = JSON.parse(doc.content);
                          setCurrentDoc(doc);
                          setTitle(doc.title);
                          setCanvasSize(data.canvasSize || { width: 800, height: 600 });
                          setElements(data.elements || []);
                          setIsSaved(true);
                        } catch (error) {
                          console.error('Failed to load document:', error);
                        }
                      }}
                    >
                      <div className="project-thumbnail">
                        <div className="thumbnail-content">
                          {/* Simple preview */}
                          <div style={{
                            width: '100%',
                            height: '100%',
                            backgroundColor: '#f0f0f0',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            fontSize: '24px'
                          }}>
                            🎨
                          </div>
                        </div>
                      </div>
                      <div className="project-info">
                        <h5>{doc.title}</h5>
                        <span className="project-date">{formatDate(doc.updatedAt)}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
        
        {/* Canvas Area */}
        <div className="canvas-area">
          <div className="canvas-controls">
            <select 
              className="size-select"
              value={`${canvasSize.width}x${canvasSize.height}`}
              onChange={(e) => {
                const [width, height] = e.target.value.split('x').map(Number);
                changeCanvasSize(width, height);
              }}
            >
              <option value="800x600">Custom</option>
              {canvasPresets.map(preset => (
                <option key={preset.name} value={`${preset.width}x${preset.height}`}>
                  {preset.name} ({preset.width}×{preset.height})
                </option>
              ))}
            </select>
            
            <div className="canvas-size-display">
              {canvasSize.width} × {canvasSize.height}
            </div>
          </div>
          
          <div 
            className="canvas-container"
            style={{
              transform: `scale(${zoom / 100})`,
              transformOrigin: 'center top'
            }}
          >
            <div 
              className="canvas"
              ref={canvasRef}
              style={{
                width: `${canvasSize.width}px`,
                height: `${canvasSize.height}px`,
                backgroundColor: canvasBg,
                backgroundImage: showGrid ? 
                  `linear-gradient(#e0e0e0 1px, transparent 1px),
                   linear-gradient(90deg, #e0e0e0 1px, transparent 1px)` : 'none',
                backgroundSize: '50px 50px',
                position: 'relative',
                margin: '0 auto',
                boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                borderRadius: '8px'
              }}
              onClick={() => setSelectedElement(null)}
            >
              {elements.map(element => renderElement(element))}
            </div>
          </div>
          
          <div className="canvas-status">
            <span>Elements: {elements.length}</span>
            <span>Zoom: {zoom}%</span>
            <span>Size: {canvasSize.width}×{canvasSize.height}</span>
          </div>
        </div>
        
        {/* Right Sidebar - Properties */}
        <div className="right-sidebar">
          <div className="sidebar-header">
            <h3>Properties</h3>
          </div>
          
          {selectedElement ? (
            <div className="properties-panel">
              {(() => {
                const element = elements.find(el => el.id === selectedElement);
                if (!element) return null;
                
                return (
                  <>
                    <div className="property-group">
                      <h4>Position & Size</h4>
                      <div className="property-row">
                        <label>X</label>
                        <input
                          type="number"
                          value={element.x}
                          onChange={(e) => updateElement(element.id, { x: parseInt(e.target.value) || 0 })}
                        />
                        <label>Y</label>
                        <input
                          type="number"
                          value={element.y}
                          onChange={(e) => updateElement(element.id, { y: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div className="property-row">
                        <label>Width</label>
                        <input
                          type="number"
                          value={element.width}
                          onChange={(e) => updateElement(element.id, { width: parseInt(e.target.value) || 0 })}
                        />
                        <label>Height</label>
                        <input
                          type="number"
                          value={element.height || 100}
                          onChange={(e) => updateElement(element.id, { height: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                      <div className="property-row">
                        <label>Rotation</label>
                        <input
                          type="range"
                          min="0"
                          max="360"
                          value={element.rotation || 0}
                          onChange={(e) => updateElement(element.id, { rotation: parseInt(e.target.value) })}
                        />
                        <span>{element.rotation || 0}°</span>
                      </div>
                      <div className="property-row">
                        <label>Opacity</label>
                        <input
                          type="range"
                          min="0"
                          max="100"
                          value={(element.opacity || 1) * 100}
                          onChange={(e) => updateElement(element.id, { opacity: parseInt(e.target.value) / 100 })}
                        />
                        <span>{((element.opacity || 1) * 100).toFixed(0)}%</span>
                      </div>
                    </div>
                    
                    {element.type === 'text' && (
                      <>
                        <div className="property-group">
                          <h4>Text</h4>
                          <textarea
                            value={element.content}
                            onChange={(e) => updateElement(element.id, { content: e.target.value })}
                            rows="4"
                            placeholder="Enter text..."
                          />
                        </div>
                        
                        <div className="property-group">
                          <h4>Typography</h4>
                          <div className="property-row">
                            <label>Size</label>
                            <input
                              type="number"
                              value={element.fontSize}
                              onChange={(e) => updateElement(element.id, { fontSize: parseInt(e.target.value) })}
                            />
                          </div>
                          <div className="property-row">
                            <label>Line Height</label>
                            <input
                              type="range"
                              min="1"
                              max="3"
                              step="0.1"
                              value={element.lineHeight || 1.5}
                              onChange={(e) => updateElement(element.id, { lineHeight: parseFloat(e.target.value) })}
                            />
                            <span>{element.lineHeight || 1.5}</span>
                          </div>
                          <div className="property-row">
                            <label>Letter Spacing</label>
                            <input
                              type="range"
                              min="0"
                              max="20"
                              value={element.letterSpacing || 0}
                              onChange={(e) => updateElement(element.id, { letterSpacing: parseInt(e.target.value) })}
                            />
                            <span>{element.letterSpacing || 0}px</span>
                          </div>
                        </div>
                      </>
                    )}
                    
                    {element.type === 'shape' && (
                      <div className="property-group">
                        <h4>Shape Color</h4>
                        <div className="colors-grid">
                          {colorPalette.map(color => (
                            <button
                              key={color}
                              className="color-btn"
                              style={{ backgroundColor: color }}
                              onClick={() => updateElement(element.id, { color })}
                            />
                          ))}
                        </div>
                        <input
                          type="color"
                          value={element.color}
                          onChange={(e) => updateElement(element.id, { color: e.target.value })}
                          style={{ width: '100%', height: '40px' }}
                        />
                      </div>
                    )}
                  </>
                );
              })()}
            </div>
          ) : (
            <div className="empty-properties">
              <div className="empty-icon">🎯</div>
              <p>Select an element to edit its properties</p>
            </div>
          )}
        </div>
      </div>
      
      {/* AI Panel */}
      {showAI && (
        <div className="ai-panel">
          <div className="ai-header">
            <h3>✨ Ask AI Assistant</h3>
            <button className="close-btn" onClick={() => setShowAI(false)}>×</button>
          </div>
          
          <div className="ai-suggestions">
            <h4>Try asking:</h4>
            <div className="suggestions-grid">
              {aiSuggestions.map((suggestion, index) => (
                <button
                  key={index}
                  className="suggestion-btn"
                  onClick={() => handleAISuggestion(suggestion)}
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
          
          <div className="ai-input">
            <input
              type="text"
              placeholder="Ask AI to write content, generate ideas, or help with design..."
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && askAI()}
            />
            <button className="ai-send-btn" onClick={askAI} disabled={isAILoading}>
              {isAILoading ? 'Thinking...' : 'Ask'}
            </button>
          </div>
          
          {aiResponse && (
            <div className="ai-response">
              <h4>AI Response:</h4>
              <div className="response-content">
                {aiResponse.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              </div>
              <button className="apply-btn" onClick={applyAIResponse}>
                Apply to Text
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}