import { useState, useRef, useCallback } from 'react'
import { Upload, Type } from 'lucide-react'
import { useQRConfig } from '../../hooks/useQRConfig'
import { useBatchExport } from '../../hooks/useBatchExport'
import QRCustomizer from '../qr/QRCustomizer'
import FileUploader from './FileUploader'
import ManualInput from './ManualInput'
import BatchPreviewList from './BatchPreviewList'
import BatchExportBar from './BatchExportBar'

const inputMethods = [
  { id: 'file', label: 'Subir archivo', icon: Upload },
  { id: 'manual', label: 'Texto manual', icon: Type },
]

export default function BatchQRTab() {
  const { config, updateConfig } = useQRConfig()
  const { exportBatch, progress, isExporting } = useBatchExport()
  const [inputMethod, setInputMethod] = useState('file')
  const [items, setItems] = useState([])        // { value, name }[]
  const [format, setFormat] = useState('png')
  const itemRefs = useRef([])

  const handleItemsLoaded = useCallback((newItems) => {
    setItems(newItems)
    itemRefs.current = new Array(newItems.length).fill(null)
  }, [])

  const handleExport = async () => {
    const refs = itemRefs.current.filter(Boolean)
    if (refs.length === 0) return
    await exportBatch(refs, format, items, config)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col lg:flex-row gap-6">
        <div className="w-full lg:w-2/5 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">Entrada de datos</h3>
            <div className="flex gap-1 mb-4">
              {inputMethods.map(method => {
                const Icon = method.icon
                const isActive = inputMethod === method.id
                return (
                  <button
                    key={method.id}
                    onClick={() => setInputMethod(method.id)}
                    className={`flex-1 flex items-center justify-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-primary/10 text-primary'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {method.label}
                  </button>
                )
              })}
            </div>

            {inputMethod === 'file' ? (
              <FileUploader onItemsLoaded={handleItemsLoaded} />
            ) : (
              <ManualInput onItemsLoaded={handleItemsLoaded} />
            )}
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-4">Personalizacion (aplicada a todos)</h3>
            <QRCustomizer config={config} updateConfig={updateConfig} />
          </div>
        </div>

        <div className="w-full lg:w-3/5 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <h3 className="text-sm font-semibold text-gray-800 mb-3">Vista previa</h3>
            <BatchPreviewList
              ref={itemRefs}
              items={items}
              config={config}
            />
          </div>

          {items.length > 0 && (
            <BatchExportBar
              format={format}
              onFormatChange={setFormat}
              onExport={handleExport}
              isExporting={isExporting}
              progress={progress}
              disabled={items.length === 0}
              count={items.length}
              hasCustomNames={items.some(it => it.name)}
            />
          )}
        </div>
      </div>
    </div>
  )
}
