import './globals.css'

export const metadata = {
  title: 'DocEditor - Canva-like Document Creator',
  description: 'Create and print documents with various paper sizes',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-gray-50">
        <nav className="bg-white shadow-sm border-b">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-16 items-center">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold text-primary">DocEditor</h1>
                <span className="ml-2 text-sm text-gray-500">- Canva-like Document Creator</span>
              </div>
              <div className="flex items-center space-x-4">
                <button className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-blue-600">
                  New Document
                </button>
              </div>
            </div>
          </div>
        </nav>
        {children}
      </body>
    </html>
  )
}