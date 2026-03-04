import { useCallback } from 'react'
import { Upload, X } from 'lucide-react'
import Button from '../ui/Button'

export default function LogoUploader({ logoSrc, onLogoChange, onRemove }) {
  const handleFile = useCallback((e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => onLogoChange(reader.result)
    reader.readAsDataURL(file)
  }, [onLogoChange])

  if (logoSrc) {
    return (
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-1">Logo</label>
        <div className="flex items-center gap-3">
          <div className="w-16 h-16 rounded-lg border border-gray-300 overflow-hidden bg-white flex items-center justify-center">
            <img src={logoSrc} alt="Logo" className="max-w-full max-h-full object-contain" />
          </div>
          <Button variant="ghost" size="sm" onClick={onRemove}>
            <X className="w-4 h-4" />
            Eliminar
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">Logo (opcional)</label>
      <label className="flex items-center justify-center gap-2 px-4 py-3 rounded-lg border-2 border-dashed border-gray-300
        hover:border-primary hover:bg-primary/5 cursor-pointer transition-colors text-sm text-gray-500">
        <Upload className="w-4 h-4" />
        Subir imagen
        <input
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
      </label>
    </div>
  )
}
