import { QrCode } from 'lucide-react'

export default function Header() {
  return (
    <header className="bg-white border-b border-gray-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center gap-3">
        <div className="bg-primary rounded-lg p-2">
          <QrCode className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">QR Code Generator</h1>
          <p className="text-sm text-gray-500">Genera codigos QR individuales o por lotes</p>
        </div>
      </div>
    </header>
  )
}
