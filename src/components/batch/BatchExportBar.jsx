import { Archive, Tag } from 'lucide-react'
import Button from '../ui/Button'
import Select from '../ui/Select'
import { EXPORT_FORMATS } from '../../utils/defaults'

export default function BatchExportBar({
  format,
  onFormatChange,
  onExport,
  isExporting,
  progress,
  disabled,
  count,
  hasCustomNames = false,
}) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
        <Select
          label="Formato"
          value={format}
          onChange={onFormatChange}
          options={EXPORT_FORMATS}
          className="w-full sm:w-40"
        />

        <div className="flex-1 w-full sm:w-auto">
          {isExporting && (
            <div className="mb-2">
              <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                <span>Exportando...</span>
                <span>{progress}%</span>
              </div>
              <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>
            </div>
          )}

          <Button
            onClick={onExport}
            disabled={disabled || isExporting}
            className="w-full sm:w-auto"
          >
            <Archive className="w-4 h-4" />
            {isExporting
              ? `Exportando ${progress}%...`
              : `Descargar ${count} QR como ZIP`}
          </Button>

          {hasCustomNames && !isExporting && (
            <p className="flex items-center gap-1 text-xs text-primary mt-2">
              <Tag className="w-3 h-3" />
              Los archivos usaran los nombres personalizados
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
