import { useRef } from 'react'
import { Type } from 'lucide-react'
import { useQRConfig } from '../../hooks/useQRConfig'
import QRPreview from '../qr/QRPreview'
import QRCustomizer from '../qr/QRCustomizer'
import ExportButtons from '../qr/ExportButtons'

export default function SingleQRTab() {
  const { config, updateConfig } = useQRConfig()
  const qrRef = useRef(null)

  return (
    <div className="flex flex-col lg:flex-row gap-8">
      <div className="w-full lg:w-1/2 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            <Type className="w-4 h-4 inline mr-1" />
            Contenido del QR
          </label>
          <textarea
            value={config.value}
            onChange={e => updateConfig('value', e.target.value)}
            placeholder="Escribe una URL, texto, email, telefono..."
            rows={3}
            className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm
              focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
              placeholder:text-gray-400 resize-none"
          />
        </div>

        <div className="bg-white rounded-xl border border-gray-200 p-5">
          <h3 className="text-sm font-semibold text-gray-800 mb-4">Personalizacion</h3>
          <QRCustomizer config={config} updateConfig={updateConfig} />
        </div>
      </div>

      <div className="w-full lg:w-1/2">
        <div className="sticky top-8 space-y-6">
          <div className="bg-white rounded-xl border border-gray-200 p-6 flex flex-col items-center">
            <h3 className="text-sm font-semibold text-gray-800 mb-4 self-start">Vista previa</h3>
            <div className="bg-gray-50 rounded-lg p-4 flex items-center justify-center min-h-[300px]">
              {config.value ? (
                <QRPreview ref={qrRef} config={config} />
              ) : (
                <p className="text-gray-400 text-sm text-center">
                  Escribe algo para generar el QR
                </p>
              )}
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <ExportButtons qrRef={qrRef} config={config} disabled={!config.value} />
          </div>
        </div>
      </div>
    </div>
  )
}
