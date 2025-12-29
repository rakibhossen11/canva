// 'use client'

// import { useState, useRef, useEffect } from 'react'
// import { useEditor, EditorContent } from '@tiptap/react'
// import StarterKit from '@tiptap/starter-kit'
// import { TextStyle } from '@tiptap/extension-text-style'
// import Color from '@tiptap/extension-color'
// import FontFamily from '@tiptap/extension-font-family'
// import Highlight from '@tiptap/extension-highlight'
// import Subscript from '@tiptap/extension-subscript'
// import Superscript from '@tiptap/extension-superscript'
// import TextAlign from '@tiptap/extension-text-align'
// import Underline from '@tiptap/extension-underline'
// import Link from '@tiptap/extension-link'
// import Image from '@tiptap/extension-image'
// import { Table } from '@tiptap/extension-table'
// import TableRow from '@tiptap/extension-table-row'
// import TableCell from '@tiptap/extension-table-cell'
// import TableHeader from '@tiptap/extension-table-header'

// import Toolbar from '../Toolbar'
// import Sidebar from '../Sidebar'
// import PrintPreview from '../PrintPreview'
// import { 
//   Save, 
//   Download, 
//   Printer,
//   Eye,
//   Loader2
// } from 'lucide-react'

// const EditorClient = ({ documentId, paperSize }) => {
//   const [showPreview, setShowPreview] = useState(false)
//   const [activeTool, setActiveTool] = useState('text')
//   const [mounted, setMounted] = useState(false)
//   const [currentPaperSize, setCurrentPaperSize] = useState(paperSize)
//   const editorRef = useRef(null)

//   // Initialize editor only after component mounts
//   const editor = useEditor({
//     extensions: [
//       StarterKit,
//       TextStyle,
//       Color,
//       FontFamily,
//       Highlight.configure({ multicolor: true }),
//       Subscript,
//       Superscript,
//       Underline,
//       TextAlign.configure({
//         types: ['heading', 'paragraph'],
//       }),
//       Link.configure({
//         openOnClick: false,
//         HTMLAttributes: {
//           class: 'text-blue-500 underline',
//         },
//       }),
//       Image.configure({
//         inline: true,
//         allowBase64: true,
//         HTMLAttributes: {
//           class: 'rounded-lg',
//         },
//       }),
//       Table.configure({
//         resizable: true,
//         HTMLAttributes: {
//           class: 'border-collapse border border-gray-300',
//         },
//       }),
//       TableRow,
//       TableHeader,
//       TableCell,
//     ],
//     content: `
//       <h1>Welcome to DocEditor</h1>
//       <p style="font-size: 14px; color: #333;">Start editing your document here. You can add text, images, tables, and more!</p>
//       <ul>
//         <li>Click on any element to edit</li>
//         <li>Use the toolbar to format text</li>
//         <li>Add images and tables from the sidebar</li>
//       </ul>
//     `,
//     immediatelyRender: false,
//     editorProps: {
//       attributes: {
//         class: 'prose max-w-none focus:outline-none min-h-full',
//       },
//     },
//   }, [mounted])

//   useEffect(() => {
//     setMounted(true)
//   }, [])

//   const handlePrint = () => {
//     if (editorRef.current) {
//       window.print()
//     }
//   }

//   const handleSave = () => {
//     if (editor) {
//       const content = editor.getHTML()
//       localStorage.setItem(`document_${documentId}`, content)
//       alert('Document saved successfully!')
//     }
//   }

//   const handleDownloadPDF = () => {
//     // This would integrate with html2canvas and jspdf
//     console.log('Download PDF functionality')
//     alert('PDF download would be implemented with html2canvas + jspdf')
//   }

//   const handlePaperSizeChange = (newSize) => {
//     setCurrentPaperSize(newSize)
//   }

//   if (!mounted || !editor) {
//     return (
//       <div className="flex h-[calc(100vh-4rem)] items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <Loader2 className="w-12 h-12 animate-spin mx-auto text-primary mb-4" />
//           <p className="text-gray-600 text-lg">Loading editor...</p>
//           <p className="text-gray-400 text-sm mt-2">Please wait while we prepare your document</p>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="flex h-[calc(100vh-4rem)] bg-gray-50">
//       <Sidebar 
//         activeTool={activeTool}
//         setActiveTool={setActiveTool}
//         paperSize={currentPaperSize}
//         onPaperSizeChange={handlePaperSizeChange}
//         editor={editor}
//       />

//       <div className="flex-1 flex flex-col">
//         {/* Top Toolbar */}
//         <div className="bg-white border-b border-gray-200 px-6 py-3 shadow-sm">
//           <div className="flex items-center justify-between">
//             <div className="flex-1">
//               <Toolbar editor={editor} />
//             </div>
            
//             <div className="flex items-center space-x-3">
//               <button
//                 onClick={handleSave}
//                 className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 flex items-center space-x-2 transition-colors duration-200"
//                 title="Save Document"
//               >
//                 <Save className="w-4 h-4" />
//                 <span className="font-medium">Save</span>
//               </button>
              
//               <button
//                 onClick={() => setShowPreview(!showPreview)}
//                 className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2 transition-colors duration-200"
//                 title="Preview Document"
//               >
//                 <Eye className="w-4 h-4" />
//                 <span className="font-medium">Preview</span>
//               </button>
              
//               <button
//                 onClick={handleDownloadPDF}
//                 className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 flex items-center space-x-2 transition-colors duration-200"
//                 title="Download as PDF"
//               >
//                 <Download className="w-4 h-4" />
//                 <span className="font-medium">PDF</span>
//               </button>
              
//               <button
//                 onClick={handlePrint}
//                 className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2 transition-colors duration-200"
//                 title="Print Document"
//               >
//                 <Printer className="w-4 h-4" />
//                 <span className="font-medium">Print</span>
//               </button>
//             </div>
//           </div>
//         </div>

//         {/* Editor Content Area */}
//         <div className="flex-1 overflow-auto bg-gray-100 p-8">
//           {showPreview ? (
//             <PrintPreview 
//               content={editor.getHTML()}
//               paperSize={currentPaperSize}
//               onClose={() => setShowPreview(false)}
//             />
//           ) : (
//             <div className="max-w-6xl mx-auto">
//               {/* Document Page Simulation */}
//               <div className="relative">
//                 {/* Page Shadow Effect */}
//                 <div className="absolute inset-0 bg-gray-200 transform translate-x-2 translate-y-2 rounded-lg"></div>
                
//                 {/* Paper Simulation */}
//                 <div 
//                   ref={editorRef}
//                   className="relative bg-white mx-auto rounded-lg shadow-xl"
//                   style={{
//                     width: `${(currentPaperSize.width / 210) * 800}px`,
//                     minHeight: `${(currentPaperSize.height / 297) * 1123}px`,
//                     padding: '60px 72px',
//                     boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
//                   }}
//                 >
//                   {/* Margins Guide */}
//                   <div className="absolute inset-0 pointer-events-none">
//                     <div className="absolute top-0 left-0 right-0 h-8 bg-gradient-to-b from-gray-50 to-transparent"></div>
//                     <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-50 to-transparent"></div>
//                     <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-gray-50 to-transparent"></div>
//                     <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-gray-50 to-transparent"></div>
//                   </div>

//                   {/* Editor Content */}
//                   <EditorContent 
//                     editor={editor} 
//                     className="prose prose-lg max-w-none focus:outline-none min-h-full"
//                   />
//                 </div>
//               </div>
              
//               {/* Page Controls */}
//               <div className="flex items-center justify-center mt-8 space-x-6">
//                 <div className="flex items-center space-x-4 bg-white px-4 py-2 rounded-lg shadow-sm">
//                   <div className="text-sm text-gray-600 font-medium">
//                     Page: <span className="text-gray-900">1 of 1</span>
//                   </div>
//                   <div className="h-4 w-px bg-gray-300"></div>
//                   <div className="text-sm text-gray-600">
//                     Size: <span className="font-medium text-gray-900">{currentPaperSize.name}</span>
//                   </div>
//                   <div className="h-4 w-px bg-gray-300"></div>
//                   <div className="text-sm text-gray-600">
//                     Dimensions: <span className="font-medium text-gray-900">{currentPaperSize.width}×{currentPaperSize.height}{currentPaperSize.unit}</span>
//                   </div>
//                 </div>
                
//                 <button 
//                   className="px-4 py-2 text-sm bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors duration-200 font-medium"
//                   onClick={() => {
//                     const sizes = [
//                       { name: 'A4', width: 210, height: 297, unit: 'mm' },
//                       { name: 'Letter', width: 216, height: 279, unit: 'mm' },
//                       { name: 'Legal', width: 216, height: 356, unit: 'mm' },
//                       { name: 'A3', width: 297, height: 420, unit: 'mm' },
//                     ]
//                     const currentIndex = sizes.findIndex(s => s.name === currentPaperSize.name)
//                     const nextSize = sizes[(currentIndex + 1) % sizes.length]
//                     handlePaperSizeChange(nextSize)
//                   }}
//                 >
//                   Change Paper Size
//                 </button>
//               </div>

//               {/* Page Navigation */}
//               <div className="flex justify-center mt-4 space-x-2">
//                 <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50">
//                   ← Previous
//                 </button>
//                 <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50">
//                   Add Page
//                 </button>
//                 <button className="px-3 py-1 text-sm bg-white border border-gray-300 rounded hover:bg-gray-50">
//                   Next →
//                 </button>
//               </div>
//             </div>
//           )}
//         </div>

//         {/* Status Bar */}
//         <div className="bg-white border-t border-gray-200 px-4 py-2 text-sm text-gray-600">
//           <div className="flex items-center justify-between">
//             <div className="flex items-center space-x-4">
//               <span>Words: <span className="font-medium">42</span></span>
//               <span>Characters: <span className="font-medium">256</span></span>
//               <span>Pages: <span className="font-medium">1</span></span>
//             </div>
//             <div className="flex items-center space-x-4">
//               <span>Zoom: <span className="font-medium">100%</span></span>
//               <span>Modified: <span className="font-medium">Just now</span></span>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }

// export default EditorClient