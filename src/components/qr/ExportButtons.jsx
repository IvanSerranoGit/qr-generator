import { useState } from 'react'
import { Download, Image, FileImage, FileCode } from 'lucide-react'
import { qrNodeToBlob } from '../../utils/exportImage'
import { saveAs } from 'file-saver'
import Button from '../ui/Button'

const formats = [
  { id: 'png', label: 'PNG', icon: Image },
  { id: 'jpg', label: 'JPG', icon: FileImage },
  { id: 'svg', label: 'SVG', icon: FileCode },
]

export default function ExportButtons({ qrRef, config, disabled = false }) {
  const [exporting, setExporting] = useState(null)

  const handleExport = async (format) => {
    if (!qrRef?.current) return
    setExporting(format.id)
    try {
      const blob = await qrNodeToBlob(qrRef.current, config, format.id)
      saveAs(blob, `qrcode.${format.id}`)
    } catch (err) {
      console.error('Export error:', err)
    } finally {
      setExporting(null)
    }
  }

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        <Download className="w-4 h-4 inline mr-1" />
        Descargar
      </label>
      <div className="flex gap-2">
        {formats.map(format => {
          const Icon = format.icon
          return (
            <Button
              key={format.id}
              variant="secondary"
              size="sm"
              onClick={() => handleExport(format)}
              disabled={disabled || exporting === format.id}
              className="flex-1"
            >
              <Icon className="w-4 h-4" />
              {exporting === format.id ? '...' : format.label}
            </Button>
          )
        })}
      </div>
    </div>
  )
}
