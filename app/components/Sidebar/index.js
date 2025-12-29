'use client'

import {
  Type,
  Square,
  Circle,
  Triangle,
  Image as ImageIcon,
  Table,
  Layout,
  Palette,
  Settings,
  Grid3x3,
  Layers,
  Shapes,
  Star,
  Hexagon,
  Bold,
  Italic,
  Underline,
  AlignLeft,
  AlignCenter,
  AlignRight,
  LineChart,
  PieChart,
  BarChart3,
  FileText,
  FileCode,
  Download,
  Upload,
  Eye,
  Grid as GridIcon,
  Ruler,
  LayersThree,
  PaintBucket,
  Droplets,
  Plus,
  Minus,
  ZoomIn,
  ZoomOut,
  Maximize2,
  MinusCircle,
  HelpCircle,
  Info,
  BookOpen,
  Lock,
  Unlock,
  ChevronRight,
  ChevronLeft,
  Save,
  Printer as PrinterIcon,
  MousePointer,
  Hand,
  Link,
  MessageSquare,
  Music,
  Video,
  Code,
  ArrowRight,
  Magnet,
} from 'lucide-react'
import { useState } from 'react'

// Custom icon components to replace missing ones
const KeyboardIcon = ({ className }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
)

const Sidebar = ({ activeTool, setActiveTool, paperSize, onPaperSizeChange, editor }) => {
  const [expandedSection, setExpandedSection] = useState('tools')
  const [layerVisibility, setLayerVisibility] = useState(true)
  const [gridEnabled, setGridEnabled] = useState(true)
  const [snapToGrid, setSnapToGrid] = useState(true)
  const [zoomLevel, setZoomLevel] = useState(100)

  // Main tool categories - simplified
  const toolCategories = [
    {
      id: 'tools',
      name: 'Tools',
      icon: Type,
      items: [
        { id: 'select', name: 'Select', icon: MousePointer },
        { id: 'text', name: 'Text', icon: Type },
        { id: 'shapes', name: 'Shapes', icon: Shapes },
        { id: 'image', name: 'Image', icon: ImageIcon },
        { id: 'table', name: 'Table', icon: Table },
      ]
    },
    {
      id: 'format',
      name: 'Format',
      icon: Bold,
      items: [
        { id: 'bold', name: 'Bold', icon: Bold, action: () => editor?.chain().focus().toggleBold().run() },
        { id: 'italic', name: 'Italic', icon: Italic, action: () => editor?.chain().focus().toggleItalic().run() },
        { id: 'underline', name: 'Underline', icon: Underline, action: () => editor?.chain().focus().toggleUnderline().run() },
      ]
    },
    {
      id: 'layout',
      name: 'Layout',
      icon: Layout,
      items: [
        { id: 'grid', name: 'Grid', icon: Grid3x3, toggle: gridEnabled, action: () => setGridEnabled(!gridEnabled) },
        { id: 'ruler', name: 'Ruler', icon: Ruler },
        { id: 'layers', name: 'Layers', icon: Layers },
      ]
    },
    {
      id: 'colors',
      name: 'Colors',
      icon: Palette,
      items: [
        { id: 'text-color', name: 'Text Color', icon: Type },
        { id: 'fill', name: 'Fill Color', icon: PaintBucket },
        { id: 'border', name: 'Border', icon: Square },
      ]
    },
    {
      id: 'view',
      name: 'View',
      icon: Eye,
      items: [
        { id: 'zoom-in', name: 'Zoom In', icon: ZoomIn, action: () => setZoomLevel(Math.min(zoomLevel + 25, 400)) },
        { id: 'zoom-out', name: 'Zoom Out', icon: ZoomOut, action: () => setZoomLevel(Math.max(zoomLevel - 25, 25)) },
        { id: 'fullscreen', name: 'Fullscreen', icon: Maximize2 },
      ]
    },
    {
      id: 'document',
      name: 'Document',
      icon: FileText,
      items: [
        { id: 'save', name: 'Save', icon: Save },
        { id: 'export', name: 'Export', icon: Download },
        { id: 'print', name: 'Print', icon: PrinterIcon },
      ]
    }
  ]

  const paperSizes = [
    { name: 'A4', width: 210, height: 297, unit: 'mm' },
    { name: 'Letter', width: 216, height: 279, unit: 'mm' },
    { name: 'Legal', width: 216, height: 356, unit: 'mm' },
    { name: 'A3', width: 297, height: 420, unit: 'mm' },
    { name: 'A5', width: 148, height: 210, unit: 'mm' },
  ]

  const handleToolClick = (toolId, action) => {
    if (action) {
      action()
    } else {
      setActiveTool(toolId)
    }
  }

  const toggleSection = (sectionId) => {
    setExpandedSection(expandedSection === sectionId ? null : sectionId)
  }

  return (
    <div className="flex h-full">
      {/* Main Sidebar */}
      <div className="w-16 bg-gray-900 border-r border-gray-800 flex flex-col items-center py-4">
        {toolCategories.map((category) => {
          const Icon = category.icon
          const isActive = expandedSection === category.id
          
          return (
            <div key={category.id} className="mb-2">
              <button
                onClick={() => toggleSection(category.id)}
                className={`w-12 h-12 flex items-center justify-center rounded-lg transition-all ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'hover:bg-gray-800 text-gray-300 hover:text-white'
                }`}
                title={category.name}
              >
                <Icon className="w-5 h-5" />
              </button>
              
              {isActive && (
                <div className="w-1 h-1 bg-blue-600 rounded-full mx-auto mt-1" />
              )}
            </div>
          )
        })}

        {/* Zoom Controls */}
        <div className="mt-auto mb-4 border-t border-gray-800 pt-4">
          <div className="text-center mb-2">
            <div className="text-xs font-medium text-gray-400">Zoom</div>
            <div className="text-xs text-blue-400 font-bold">{zoomLevel}%</div>
          </div>
          <div className="flex flex-col items-center space-y-1">
            <button
              onClick={() => setZoomLevel(Math.min(zoomLevel + 25, 400))}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-800 text-gray-300"
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              onClick={() => setZoomLevel(Math.max(zoomLevel - 25, 25))}
              className="w-8 h-8 flex items-center justify-center rounded hover:bg-gray-800 text-gray-300"
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Paper Size */}
        <div className="text-center border-t border-gray-800 pt-4">
          <div className="text-xs font-medium text-gray-400 mb-1">Paper</div>
          <div className="text-xs text-gray-300 font-bold">{paperSize.name}</div>
          <div className="text-xs text-gray-500">
            {paperSize.width}×{paperSize.height}
          </div>
        </div>
      </div>

      {/* Expanded Panel */}
      {expandedSection && (
        <div className="w-64 bg-gray-50 border-r border-gray-200 overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-6">
              <h3 className="font-semibold text-gray-800">
                {toolCategories.find(c => c.id === expandedSection)?.name}
              </h3>
              <button
                onClick={() => setExpandedSection(null)}
                className="p-1 hover:bg-gray-200 rounded"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
            </div>

            {expandedSection === 'tools' && (
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Tools</h4>
                {toolCategories.find(c => c.id === 'tools')?.items.map((tool) => (
                  <button
                    key={tool.id}
                    onClick={() => handleToolClick(tool.id, tool.action)}
                    className={`w-full flex items-center p-3 rounded-lg hover:bg-white hover:shadow-sm transition-all ${
                      activeTool === tool.id ? 'bg-white shadow-sm border border-gray-200' : ''
                    }`}
                  >
                    <tool.icon className="w-4 h-4 mr-3 text-gray-600" />
                    <span className="text-sm text-gray-700">{tool.name}</span>
                  </button>
                ))}
              </div>
            )}

            {expandedSection === 'format' && (
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Formatting</h4>
                <div className="grid grid-cols-2 gap-2">
                  {toolCategories.find(c => c.id === 'format')?.items.map((tool) => (
                    <button
                      key={tool.id}
                      onClick={() => handleToolClick(tool.id, tool.action)}
                      className="flex flex-col items-center p-3 rounded-lg hover:bg-white hover:shadow-sm"
                      title={tool.name}
                    >
                      <tool.icon className="w-5 h-5 mb-1 text-gray-600" />
                      <span className="text-xs text-gray-600">{tool.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            {expandedSection === 'layout' && (
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Layout</h4>
                {toolCategories.find(c => c.id === 'layout')?.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <item.icon className="w-4 h-4 mr-3 text-gray-600" />
                      <span className="text-sm text-gray-700">{item.name}</span>
                    </div>
                    {item.toggle !== undefined ? (
                      <button
                        onClick={item.action}
                        className={`w-10 h-5 rounded-full transition-colors ${
                          item.toggle ? 'bg-blue-600' : 'bg-gray-300'
                        }`}
                      >
                        <div className={`w-3 h-3 bg-white rounded-full transition-transform ${
                          item.toggle ? 'translate-x-6' : 'translate-x-1'
                        }`} />
                      </button>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {expandedSection === 'colors' && (
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Colors</h4>
                {toolCategories.find(c => c.id === 'colors')?.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleToolClick(item.id)}
                    className="w-full flex items-center p-3 rounded-lg hover:bg-white hover:shadow-sm"
                  >
                    <item.icon className="w-4 h-4 mr-3 text-gray-600" />
                    <span className="text-sm text-gray-700">{item.name}</span>
                  </button>
                ))}

                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-600 mb-2">Color Palette</h4>
                  <div className="grid grid-cols-6 gap-2">
                    {['#FF6B6B', '#4ECDC4', '#FFD166', '#06D6A0', '#118AB2', '#EF476F'].map((color) => (
                      <button
                        key={color}
                        className="w-8 h-8 rounded border hover:scale-110 transition-transform"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {expandedSection === 'view' && (
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-600 mb-2">View Options</h4>
                {toolCategories.find(c => c.id === 'view')?.items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between">
                    <div className="flex items-center">
                      <item.icon className="w-4 h-4 mr-3 text-gray-600" />
                      <span className="text-sm text-gray-700">{item.name}</span>
                    </div>
                    {item.action ? (
                      <button onClick={item.action} className="text-sm text-blue-600 hover:text-blue-800">
                        Apply
                      </button>
                    ) : (
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                    )}
                  </div>
                ))}
              </div>
            )}

            {expandedSection === 'document' && (
              <div className="space-y-4">
                <h4 className="text-sm font-medium text-gray-600 mb-2">Document</h4>
                {toolCategories.find(c => c.id === 'document')?.items.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleToolClick(item.id)}
                    className="w-full flex items-center p-3 rounded-lg hover:bg-white hover:shadow-sm"
                  >
                    <item.icon className="w-4 h-4 mr-3 text-gray-600" />
                    <span className="text-sm text-gray-700">{item.name}</span>
                  </button>
                ))}

                <div className="mt-4 pt-4 border-t">
                  <h4 className="text-sm font-medium text-gray-600 mb-2">Document Properties</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Paper Size</span>
                      <select 
                        className="text-sm border-none bg-transparent"
                        value={paperSize.name}
                        onChange={(e) => onPaperSizeChange?.(paperSizes.find(ps => ps.name === e.target.value))}
                      >
                        {paperSizes.map((size) => (
                          <option key={size.name} value={size.name}>
                            {size.name}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Orientation</span>
                      <select className="text-sm border-none bg-transparent">
                        <option>Portrait</option>
                        <option>Landscape</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default Sidebar