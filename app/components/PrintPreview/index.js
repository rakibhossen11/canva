'use client'

import { useRef } from 'react'
import html2canvas from 'html2canvas'
import jsPDF from 'jspdf'
import { X, Download, Printer } from 'lucide-react'

const PrintPreview = ({ content, paperSize, onClose }) => {
  const previewRef = useRef(null)

  const handleDownloadPDF = async () => {
    if (previewRef.current) {
      const canvas = await html2canvas(previewRef.current)
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF({
        orientation: paperSize.height > paperSize.width ? 'portrait' : 'landscape',
        unit: 'mm',
        format: paperSize.name.toLowerCase()
      })
      
      const imgWidth = pdf.internal.pageSize.getWidth()
      const imgHeight = (canvas.height * imgWidth) / canvas.width
      
      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight)
      pdf.save('document.pdf')
    }
  }

  const handlePrint = () => {
    window.print()
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl w-11/12 h-5/6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-xl font-semibold">Print Preview</h2>
          <div className="flex items-center space-x-2">
            <button
              onClick={handleDownloadPDF}
              className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600 flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={handlePrint}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 flex items-center space-x-2"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Preview Content */}
        <div className="flex-1 overflow-auto p-8 bg-gray-100">
          <div className="mx-auto">
            <div
              ref={previewRef}
              className="bg-white shadow-lg mx-auto"
              style={{
                width: `${(paperSize.width / 210) * 800}px`,
                height: `${(paperSize.height / 297) * 1123}px`,
                padding: '48px',
              }}
            >
              <div 
                className="prose max-w-none"
                dangerouslySetInnerHTML={{ __html: content }}
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t text-center text-sm text-gray-500">
          Paper size: {paperSize.name} ({paperSize.width}×{paperSize.height}{paperSize.unit})
          <span className="mx-4">•</span>
          Scale: 100%
          <span className="mx-4">•</span>
          Margins: 2.54cm
        </div>
      </div>
    </div>
  )
}

export default PrintPreview