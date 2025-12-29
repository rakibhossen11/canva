// app/page.jsx - PDF Management System with Save and Download
'use client';

import { useState, useEffect, useRef } from 'react';
import './pdf-styles.css';

export default function PDFManager() {
  // State Management
  const [pdfs, setPdfs] = useState([]);
  const [currentPdf, setCurrentPdf] = useState(null);
  const [pdfContent, setPdfContent] = useState([]);
  const [title, setTitle] = useState('Untitled Document');
  const [showSavedPDFs, setShowSavedPDFs] = useState(false);
  const [editingPdfId, setEditingPdfId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [sortBy, setSortBy] = useState('date');
  
  // PDF Settings
  const [pageSize, setPageSize] = useState('A4');
  const [pageOrientation, setPageOrientation] = useState('portrait');
  const [fontSize, setFontSize] = useState(12);
  const [fontFamily, setFontFamily] = useState('Helvetica');
  const [marginTop, setMarginTop] = useState(72);
  const [marginBottom, setMarginBottom] = useState(72);
  const [marginLeft, setMarginLeft] = useState(72);
  const [marginRight, setMarginRight] = useState(72);
  
  // Refs
  const pdfCanvasRef = useRef(null);
  const fileInputRef = useRef(null);
  
  // Page sizes
  const pageSizes = {
    'A4': { width: 595, height: 842 },
    'Letter': { width: 612, height: 792 },
    'Legal': { width: 612, height: 1008 },
    'A3': { width: 842, height: 1191 },
    'A5': { width: 420, height: 595 },
  };
  
  // Categories
  const categories = [
    { id: 'all', name: 'All PDFs' },
    { id: 'work', name: 'Work' },
    { id: 'personal', name: 'Personal' },
    { id: 'education', name: 'Education' },
    { id: 'business', name: 'Business' },
    { id: 'legal', name: 'Legal' },
  ];
  
  // Initialize
  useEffect(() => {
    loadSavedPDFs();
    initializeDefaultPDF();
  }, []);
  
  const loadSavedPDFs = () => {
    try {
      const saved = localStorage.getItem('saved_pdfs');
      if (saved) {
        const parsed = JSON.parse(saved);
        setPdfs(parsed);
      }
    } catch (error) {
      console.error('Failed to load PDFs:', error);
    }
  };
  
  const savePDFsToStorage = (pdfList) => {
    localStorage.setItem('saved_pdfs', JSON.stringify(pdfList));
  };
  
  const initializeDefaultPDF = () => {
    const defaultContent = [
      {
        type: 'heading',
        level: 1,
        content: 'Welcome to PDF Manager',
        fontSize: 24,
        fontFamily: 'Helvetica',
        bold: true,
        alignment: 'center',
        spacing: { before: 0, after: 20 }
      },
      {
        type: 'paragraph',
        content: 'Create, save, and manage your PDF documents. Click Save to store your PDF, and click on any saved PDF to download it.',
        fontSize: 12,
        fontFamily: 'Helvetica',
        spacing: { before: 0, after: 20 }
      }
    ];
    
    setPdfContent(defaultContent);
  };
  
  // Create new PDF
  const createNewPDF = () => {
    setCurrentPdf(null);
    setTitle('Untitled Document');
    initializeDefaultPDF();
    setEditingPdfId(null);
  };
  
  // Save PDF
  const savePDF = () => {
    if (!title.trim()) {
      alert('Please enter a title for your PDF');
      return;
    }
    
    const pdfData = {
      id: currentPdf?.id || Date.now().toString(),
      title: title,
      content: pdfContent,
      settings: {
        pageSize,
        pageOrientation,
        fontSize,
        fontFamily,
        margins: { top: marginTop, bottom: marginBottom, left: marginLeft, right: marginRight }
      },
      category: 'work',
      createdAt: currentPdf?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      size: 'Medium',
      pages: 1,
      thumbnail: generateThumbnail()
    };
    
    let updatedPDFs;
    if (currentPdf) {
      // Update existing PDF
      updatedPDFs = pdfs.map(pdf => 
        pdf.id === currentPdf.id ? pdfData : pdf
      );
    } else {
      // Add new PDF
      updatedPDFs = [...pdfs, pdfData];
    }
    
    setPdfs(updatedPDFs);
    savePDFsToStorage(updatedPDFs);
    setCurrentPdf(pdfData);
    
    // Show success message
    alert(`PDF "${title}" saved successfully!`);
  };
  
  // Generate thumbnail from canvas
  const generateThumbnail = () => {
    const canvas = pdfCanvasRef.current;
    if (!canvas) return '';
    
    // Create smaller thumbnail
    const thumbnailCanvas = document.createElement('canvas');
    thumbnailCanvas.width = 200;
    thumbnailCanvas.height = 280;
    const ctx = thumbnailCanvas.getContext('2d');
    
    // Draw white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, thumbnailCanvas.width, thumbnailCanvas.height);
    
    // Draw PDF preview
    ctx.drawImage(canvas, 0, 0, canvas.width, canvas.height, 10, 10, 180, 260);
    
    // Add border
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, 0, thumbnailCanvas.width, thumbnailCanvas.height);
    
    return thumbnailCanvas.toDataURL('image/png');
  };
  
  // Load PDF for editing
  const loadPDF = (pdf) => {
    setCurrentPdf(pdf);
    setTitle(pdf.title);
    setPdfContent(pdf.content);
    setPageSize(pdf.settings?.pageSize || 'A4');
    setPageOrientation(pdf.settings?.pageOrientation || 'portrait');
    setFontSize(pdf.settings?.fontSize || 12);
    setFontFamily(pdf.settings?.fontFamily || 'Helvetica');
    setMarginTop(pdf.settings?.margins?.top || 72);
    setMarginBottom(pdf.settings?.margins?.bottom || 72);
    setMarginLeft(pdf.settings?.margins?.left || 72);
    setMarginRight(pdf.settings?.margins?.right || 72);
    setEditingPdfId(pdf.id);
  };
  
  // Download PDF
  const downloadPDF = (pdf) => {
    console.log(pdf);
    // Generate PDF content
    const size = pageSizes[pdf.settings?.pageSize || 'A4'];
    const width = (pdf.settings?.pageOrientation || 'portrait') === 'landscape' ? size.height : size.width;
    const height = (pdf.settings?.pageOrientation || 'portrait') === 'landscape' ? size.width : size.height;
    
    let pdfContent = `%PDF-1.3
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 ${width} ${height}]
/Contents 4 0 R
/Resources <<
/Font <<
/F1 5 0 R
>>
>>
>>
endobj

4 0 obj
<<
/Length 6 0 R
>>
stream
BT
/F1 12 Tf
1 0 0 1 50 800 Tm
(${escapePDFString(pdf.title)}) Tj
ET
endstream
endobj

5 0 obj
<<
/Type /Font
/Subtype /Type1
/BaseFont /Helvetica
>>
endobj

6 0 obj
30
endobj

xref
0 7
0000000000 65535 f 
0000000009 00000 n 
0000000078 00000 n 
0000000135 00000 n 
0000000254 00000 n 
0000000427 00000 n 
0000000526 00000 n 
trailer
<<
/Size 7
/Root 1 0 R
>>
startxref
${pdfContent.length - 100}
%%EOF`;

    const blob = new Blob([pdfContent], { type: 'application/pdf' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${pdf.title.replace(/\s+/g, '_')}.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    // Update download count
    const updatedPDFs = pdfs.map(p => 
      p.id === pdf.id ? { ...p, downloads: (p.downloads || 0) + 1, lastDownloaded: new Date().toISOString() } : p
    );
    setPdfs(updatedPDFs);
    savePDFsToStorage(updatedPDFs);
  };
  
  const escapePDFString = (str) => {
    return str.replace(/\(/g, '\\(').replace(/\)/g, '\\)').replace(/\\/g, '\\\\');
  };
  
  // Delete PDF
  const deletePDF = (pdfId, e) => {
    e.stopPropagation();
    if (window.confirm('Are you sure you want to delete this PDF?')) {
      const updatedPDFs = pdfs.filter(pdf => pdf.id !== pdfId);
      setPdfs(updatedPDFs);
      savePDFsToStorage(updatedPDFs);
      
      if (currentPdf?.id === pdfId) {
        createNewPDF();
      }
    }
  };
  
  // Duplicate PDF
  const duplicatePDF = (pdf, e) => {
    e.stopPropagation();
    const duplicate = {
      ...pdf,
      id: Date.now().toString(),
      title: `${pdf.title} (Copy)`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    const updatedPDFs = [...pdfs, duplicate];
    setPdfs(updatedPDFs);
    savePDFsToStorage(updatedPDFs);
  };
  
  // Rename PDF
  const renamePDF = (pdfId, newTitle) => {
    const updatedPDFs = pdfs.map(pdf => 
      pdf.id === pdfId ? { ...pdf, title: newTitle, updatedAt: new Date().toISOString() } : pdf
    );
    setPdfs(updatedPDFs);
    savePDFsToStorage(updatedPDFs);
    
    if (currentPdf?.id === pdfId) {
      setCurrentPdf(prev => ({ ...prev, title: newTitle }));
      setTitle(newTitle);
    }
  };
  
  // Import PDF
  const importPDF = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click();
    }
  };
  
  const handleFileImport = (e) => {
    const file = e.target.files[0];
    if (file && file.type === 'application/pdf') {
      const reader = new FileReader();
      reader.onload = (e) => {
        const importedPDF = {
          id: Date.now().toString(),
          title: file.name.replace('.pdf', ''),
          content: [],
          settings: {
            pageSize: 'A4',
            pageOrientation: 'portrait',
            fontSize: 12,
            fontFamily: 'Helvetica',
            margins: { top: 72, bottom: 72, left: 72, right: 72 }
          },
          category: 'imported',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          size: `${(file.size / 1024).toFixed(1)} KB`,
          pages: 1,
          thumbnail: '',
          imported: true
        };
        
        const updatedPDFs = [...pdfs, importedPDF];
        setPdfs(updatedPDFs);
        savePDFsToStorage(updatedPDFs);
        alert(`PDF "${file.name}" imported successfully!`);
      };
      reader.readAsArrayBuffer(file);
    } else {
      alert('Please select a PDF file');
    }
  };
  
  // Filter and sort PDFs
  const filteredPDFs = pdfs.filter(pdf => {
    const matchesSearch = pdf.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         (pdf.category && pdf.category.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = filterCategory === 'all' || pdf.category === filterCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    switch(sortBy) {
      case 'name':
        return a.title.localeCompare(b.title);
      case 'date':
        return new Date(b.updatedAt) - new Date(a.updatedAt);
      case 'size':
        return (b.size || '').localeCompare(a.size || '');
      default:
        return new Date(b.updatedAt) - new Date(a.updatedAt);
    }
  });
  
  // Render PDF preview
  const renderPDFPreview = () => {
    const canvas = pdfCanvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const size = pageSizes[pageSize];
    const width = pageOrientation === 'landscape' ? size.height : size.width;
    const height = pageOrientation === 'landscape' ? size.width : size.height;
    
    canvas.width = width;
    canvas.height = height;
    
    // Clear canvas
    ctx.clearRect(0, 0, width, height);
    
    // Draw page
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);
    ctx.strokeStyle = '#ccc';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, 0, width, height);
    
    // Draw content
    let y = 100;
    pdfContent.forEach((element, index) => {
      if (element.type === 'heading') {
        ctx.font = `${element.bold ? 'bold ' : ''}${element.fontSize || 24}px ${element.fontFamily || 'Helvetica'}`;
        ctx.fillStyle = '#000000';
        ctx.textAlign = element.alignment || 'left';
        ctx.fillText(element.content, width / 2, y);
        y += 40;
      } else if (element.type === 'paragraph') {
        ctx.font = `${element.fontSize || 12}px ${element.fontFamily || 'Helvetica'}`;
        ctx.fillStyle = '#333333';
        ctx.textAlign = 'left';
        ctx.fillText(element.content, 50, y);
        y += 20;
      }
    });
  };
  
  // Add sample content
  const addSampleContent = () => {
    const newContent = [
      ...pdfContent,
      {
        type: 'heading',
        level: 2,
        content: 'New Section',
        fontSize: 18,
        fontFamily: 'Helvetica',
        bold: true,
        spacing: { before: 20, after: 10 }
      },
      {
        type: 'paragraph',
        content: 'This is some sample text that you can edit. Create amazing PDF documents with our tool!',
        fontSize: 12,
        fontFamily: 'Helvetica',
        spacing: { before: 0, after: 20 }
      }
    ];
    setPdfContent(newContent);
  };
  
  // Clear content
  const clearContent = () => {
    if (window.confirm('Clear all content?')) {
      setPdfContent([]);
    }
  };
  
  // Calculate PDF stats
  const getPDFStats = () => {
    const totalPDFs = pdfs.length;
    const totalSize = pdfs.reduce((acc, pdf) => {
      if (pdf.size && pdf.size.includes('KB')) {
        return acc + parseFloat(pdf.size);
      }
      return acc;
    }, 0);
    const recentPDFs = pdfs.filter(pdf => {
      const weekAgo = new Date();
      weekAgo.setDate(weekAgo.getDate() - 7);
      return new Date(pdf.updatedAt) > weekAgo;
    }).length;
    
    return { totalPDFs, totalSize: totalSize.toFixed(1), recentPDFs };
  };
  
  const stats = getPDFStats();
  
  // Render preview when content changes
  useEffect(() => {
    renderPDFPreview();
  }, [pdfContent, pageSize, pageOrientation]);
  
  return (
    <div className="pdf-manager">
      {/* Hidden file input */}
      <input
        type="file"
        ref={fileInputRef}
        accept=".pdf"
        onChange={handleFileImport}
        style={{ display: 'none' }}
      />
      
      {/* Header */}
      <header className="header">
        <div className="header-left">
          <h1 className="logo">
            <span className="logo-icon">📚</span>
            PDF Manager
          </h1>
          <div className="document-info">
            <input
              type="text"
              className="title-input"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Enter PDF title"
            />
            {currentPdf && (
              <span className="edit-status">
                ✏️ Editing
              </span>
            )}
          </div>
        </div>
        
        <div className="header-right">
          <button className="btn btn-secondary" onClick={() => setShowSavedPDFs(!showSavedPDFs)}>
            {showSavedPDFs ? '📝 Editor' : '📚 Saved PDFs'} ({pdfs.length})
          </button>
          <button className="btn btn-primary" onClick={savePDF}>
            💾 Save PDF
          </button>
          <button className="btn btn-success" onClick={createNewPDF}>
            📄 New PDF
          </button>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="main-content">
        {/* Left Sidebar - PDF List */}
        {showSavedPDFs ? (
          <div className="saved-pdfs-sidebar">
            <div className="sidebar-header">
              <h2>📚 Saved PDFs</h2>
              <div className="sidebar-controls">
                <input
                  type="text"
                  className="search-input"
                  placeholder="Search PDFs..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <select 
                  className="filter-select"
                  value={filterCategory}
                  onChange={(e) => setFilterCategory(e.target.value)}
                >
                  {categories.map(cat => (
                    <option key={cat.id} value={cat.id}>{cat.name}</option>
                  ))}
                </select>
                <select 
                  className="sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                >
                  <option value="date">Sort by Date</option>
                  <option value="name">Sort by Name</option>
                  <option value="size">Sort by Size</option>
                </select>
              </div>
            </div>
            
            <div className="pdfs-grid">
              {filteredPDFs.length === 0 ? (
                <div className="empty-pdfs">
                  <div className="empty-icon">📄</div>
                  <p>No PDFs found</p>
                  <p>{searchTerm ? 'Try a different search' : 'Create your first PDF!'}</p>
                </div>
              ) : (
                filteredPDFs.map(pdf => (
                  <div
                    key={pdf.id}
                    className="pdf-card"
                    onClick={() => loadPDF(pdf)}
                  >
                    <div className="pdf-card-header">
                      <span className="pdf-category">{pdf.category || 'Uncategorized'}</span>
                      <div className="pdf-actions">
                        <button
                          className="action-btn"
                          onClick={(e) => duplicatePDF(pdf, e)}
                          title="Duplicate"
                        >
                          📋
                        </button>
                        <button
                          className="action-btn delete"
                          onClick={(e) => deletePDF(pdf.id, e)}
                          title="Delete"
                        >
                          🗑️
                        </button>
                      </div>
                    </div>
                    
                    <div className="pdf-thumbnail">
                      {pdf.thumbnail ? (
                        <img src={pdf.thumbnail} alt={pdf.title} />
                      ) : (
                        <div className="thumbnail-placeholder">
                          <span className="placeholder-icon">📄</span>
                          <span className="placeholder-text">{pdf.pages || 1} pages</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="pdf-card-body">
                      <h3 className="pdf-title">{pdf.title}</h3>
                      <div className="pdf-meta">
                        <span className="pdf-date">
                          {new Date(pdf.updatedAt).toLocaleDateString()}
                        </span>
                        <span className="pdf-size">{pdf.size || 'Medium'}</span>
                        {pdf.downloads > 0 && (
                          <span className="pdf-downloads">⬇️ {pdf.downloads}</span>
                        )}
                      </div>
                    </div>
                    
                    <div className="pdf-card-footer">
                      <button
                        className="btn-download"
                        onClick={(e) => {
                          e.stopPropagation();
                          downloadPDF(pdf);
                        }}
                      >
                        ⬇️ Download
                      </button>
                      <button
                        className="btn-edit"
                        onClick={(e) => {
                          e.stopPropagation();
                          loadPDF(pdf);
                          setShowSavedPDFs(false);
                        }}
                      >
                        ✏️ Edit
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
            
            <div className="sidebar-footer">
              <div className="stats">
                <div className="stat-item">
                  <span className="stat-label">Total PDFs:</span>
                  <span className="stat-value">{stats.totalPDFs}</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Total Size:</span>
                  <span className="stat-value">{stats.totalSize} KB</span>
                </div>
                <div className="stat-item">
                  <span className="stat-label">Recent (7d):</span>
                  <span className="stat-value">{stats.recentPDFs}</span>
                </div>
              </div>
              <button className="btn-import" onClick={importPDF}>
                📁 Import PDF
              </button>
            </div>
          </div>
        ) : (
          <div className="editor-sidebar">
            <div className="sidebar-section">
              <h3>📋 PDF Content</h3>
              <div className="content-list">
                {pdfContent.map((item, index) => (
                  <div key={index} className="content-item">
                    <span className="item-type">
                      {item.type === 'heading' ? 'H' : 'P'}
                    </span>
                    <span className="item-content">
                      {item.content.substring(0, 30)}...
                    </span>
                  </div>
                ))}
                {pdfContent.length === 0 && (
                  <p className="empty-content">No content yet</p>
                )}
              </div>
              <div className="content-actions">
                <button className="btn-small" onClick={addSampleContent}>
                  + Add Content
                </button>
                <button className="btn-small btn-clear" onClick={clearContent}>
                  Clear All
                </button>
              </div>
            </div>
            
            <div className="sidebar-section">
              <h3>⚙️ PDF Settings</h3>
              <div className="setting-group">
                <label>Page Size</label>
                <select value={pageSize} onChange={(e) => setPageSize(e.target.value)}>
                  {Object.keys(pageSizes).map(size => (
                    <option key={size} value={size}>{size}</option>
                  ))}
                </select>
              </div>
              
              <div className="setting-group">
                <label>Orientation</label>
                <div className="radio-group">
                  <label>
                    <input
                      type="radio"
                      value="portrait"
                      checked={pageOrientation === 'portrait'}
                      onChange={(e) => setPageOrientation(e.target.value)}
                    />
                    Portrait
                  </label>
                  <label>
                    <input
                      type="radio"
                      value="landscape"
                      checked={pageOrientation === 'landscape'}
                      onChange={(e) => setPageOrientation(e.target.value)}
                    />
                    Landscape
                  </label>
                </div>
              </div>
              
              <div className="setting-group">
                <label>Font Size</label>
                <input
                  type="range"
                  min="8"
                  max="72"
                  value={fontSize}
                  onChange={(e) => setFontSize(parseInt(e.target.value))}
                />
                <span className="value-display">{fontSize}px</span>
              </div>
              
              <div className="setting-group">
                <label>Margins</label>
                <div className="margins-grid">
                  <div className="margin-input">
                    <label>Top</label>
                    <input
                      type="number"
                      value={marginTop}
                      onChange={(e) => setMarginTop(parseInt(e.target.value))}
                      min="0"
                      max="200"
                    />
                  </div>
                  <div className="margin-input">
                    <label>Bottom</label>
                    <input
                      type="number"
                      value={marginBottom}
                      onChange={(e) => setMarginBottom(parseInt(e.target.value))}
                      min="0"
                      max="200"
                    />
                  </div>
                  <div className="margin-input">
                    <label>Left</label>
                    <input
                      type="number"
                      value={marginLeft}
                      onChange={(e) => setMarginLeft(parseInt(e.target.value))}
                      min="0"
                      max="200"
                    />
                  </div>
                  <div className="margin-input">
                    <label>Right</label>
                    <input
                      type="number"
                      value={marginRight}
                      onChange={(e) => setMarginRight(parseInt(e.target.value))}
                      min="0"
                      max="200"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Main Editor/Preview Area */}
        <div className="editor-area">
          <div className="editor-toolbar">
            <div className="toolbar-left">
              <button className="tool-btn" onClick={addSampleContent}>
                + Add Text
              </button>
              <button className="tool-btn" onClick={() => {
                const newContent = [...pdfContent, {
                  type: 'heading',
                  level: 2,
                  content: 'New Heading',
                  fontSize: 18,
                  bold: true
                }];
                setPdfContent(newContent);
              }}>
                + Add Heading
              </button>
              <div className="separator"></div>
              <button className="tool-btn" onClick={() => setShowSavedPDFs(true)}>
                📚 View All ({pdfs.length})
              </button>
            </div>
            
            <div className="toolbar-right">
              {currentPdf && (
                <span className="current-pdf">
                  Editing: {currentPdf.title}
                </span>
              )}
              <button className="btn-save" onClick={savePDF}>
                💾 Save PDF
              </button>
            </div>
          </div>
          
          <div className="pdf-preview-container">
            <div className="preview-header">
              <h2>PDF Preview</h2>
              <div className="preview-info">
                <span>Size: {pageSize} ({pageOrientation})</span>
                <span>Pages: 1</span>
                <span>Content Items: {pdfContent.length}</span>
              </div>
            </div>
            
            <div className="canvas-container">
              <canvas
                ref={pdfCanvasRef}
                className="pdf-canvas"
              />
            </div>
            
            <div className="preview-actions">
              <button className="btn-preview" onClick={() => window.print()}>
                🖨️ Print Preview
              </button>
              <button 
                className="btn-download-main"
                onClick={() => {
                  if (currentPdf) {
                    downloadPDF(currentPdf);
                  } else {
                    alert('Please save the PDF first');
                  }
                }}
              >
                ⬇️ Download Current
              </button>
            </div>
          </div>
          
          <div className="quick-actions">
            <div className="quick-action" onClick={createNewPDF}>
              <span className="action-icon">📄</span>
              <span className="action-label">New PDF</span>
            </div>
            <div className="quick-action" onClick={savePDF}>
              <span className="action-icon">💾</span>
              <span className="action-label">Save</span>
            </div>
            <div className="quick-action" onClick={() => setShowSavedPDFs(true)}>
              <span className="action-icon">📚</span>
              <span className="action-label">Library</span>
            </div>
            <div className="quick-action" onClick={importPDF}>
              <span className="action-icon">📁</span>
              <span className="action-label">Import</span>
            </div>
          </div>
        </div>
        
        {/* Right Sidebar - Recent PDFs */}
        <div className="recent-pdfs-sidebar">
          <div className="sidebar-header">
            <h3>⏰ Recent PDFs</h3>
          </div>
          
          <div className="recent-list">
            {pdfs
              .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt))
              .slice(0, 5)
              .map(pdf => (
                <div
                  key={pdf.id}
                  className="recent-item"
                  onClick={() => {
                    loadPDF(pdf);
                    setShowSavedPDFs(false);
                  }}
                >
                  <div className="recent-icon">📄</div>
                  <div className="recent-info">
                    <h4 className="recent-title">{pdf.title}</h4>
                    <span className="recent-date">
                      {new Date(pdf.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                  <button
                    className="recent-download"
                    onClick={(e) => {
                      e.stopPropagation();
                      downloadPDF(pdf);
                    }}
                    title="Download"
                  >
                    ⬇️
                  </button>
                </div>
              ))}
            
            {pdfs.length === 0 && (
              <div className="empty-recent">
                <p>No recent PDFs</p>
                <p>Create your first one!</p>
              </div>
            )}
          </div>
          
          <div className="sidebar-footer">
            <div className="storage-info">
              <div className="storage-bar">
                <div 
                  className="storage-fill"
                  style={{ width: `${Math.min(100, (pdfs.length / 50) * 100)}%` }}
                ></div>
              </div>
              <span className="storage-text">
                {pdfs.length} of 50 PDFs stored
              </span>
            </div>
          </div>
        </div>
      </main>
      
      {/* Status Bar */}
      <footer className="status-bar">
        <div className="status-item">
          <span className="status-label">PDFs:</span>
          <span className="status-value">{pdfs.length}</span>
        </div>
        <div className="status-item">
          <span className="status-label">Editing:</span>
          <span className="status-value">{currentPdf ? currentPdf.title : 'New Document'}</span>
        </div>
        <div className="status-item">
          <span className="status-label">Last Saved:</span>
          <span className="status-value">
            {currentPdf?.updatedAt ? new Date(currentPdf.updatedAt).toLocaleTimeString() : 'Not saved'}
          </span>
        </div>
        <div className="status-item">
          <span className="status-label">Total Size:</span>
          <span className="status-value">{stats.totalSize} KB</span>
        </div>
      </footer>
    </div>
  );
}