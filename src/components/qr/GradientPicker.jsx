import { Palette, Plus, X } from 'lucide-react'
import ColorPicker from './ColorPicker'
import { GRADIENT_DIRECTIONS, GRADIENT_PRESETS } from '../../utils/defaults'
import { getCSSGradient } from '../../utils/gradientCanvas'

export default function GradientPicker({ config, updateConfig }) {
  const gradientCSS = getCSSGradient(config)

  return (
    <div className="space-y-4">
      {/* Toggle */}
      <div className="flex items-center justify-between">
        <label className="flex items-center gap-2 text-sm font-medium text-gray-700">
          <Palette className="w-4 h-4" />
          Degradado
        </label>
        <button
          onClick={() => updateConfig('gradientEnabled', !config.gradientEnabled)}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            config.gradientEnabled ? 'bg-primary' : 'bg-gray-300'
          }`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform shadow ${
              config.gradientEnabled ? 'translate-x-6' : 'translate-x-1'
            }`}
          />
        </button>
      </div>

      {config.gradientEnabled && (
        <>
          {/* Live preview bar */}
          <div
            className="h-8 rounded-lg border border-gray-200 shadow-inner"
            style={{ background: gradientCSS }}
          />

          {/* Presets */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">Presets</label>
            <div className="grid grid-cols-4 gap-1.5">
              {GRADIENT_PRESETS.map((preset, i) => (
                <button
                  key={i}
                  onClick={() => {
                    updateConfig('gradientColorFrom', preset.from)
                    updateConfig('gradientColorTo', preset.to)
                  }}
                  className="h-7 rounded-md border border-gray-200 hover:ring-2 hover:ring-primary/40 transition-shadow"
                  style={{
                    background: `linear-gradient(135deg, ${preset.from}, ${preset.to})`,
                  }}
                  title={preset.label}
                />
              ))}
            </div>
          </div>

          {/* Gradient type */}
          <div>
            <label className="block text-xs font-medium text-gray-500 mb-2">Tipo</label>
            <div className="grid grid-cols-2 gap-1">
              {['linear', 'radial'].map(type => (
                <button
                  key={type}
                  onClick={() => updateConfig('gradientType', type)}
                  className={`py-1.5 px-3 rounded-lg text-sm font-medium transition-colors ${
                    config.gradientType === type
                      ? 'bg-primary text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  {type === 'linear' ? 'Lineal' : 'Radial'}
                </button>
              ))}
            </div>
          </div>

          {/* Direction (only for linear) */}
          {config.gradientType === 'linear' && (
            <div>
              <label className="block text-xs font-medium text-gray-500 mb-2">Direccion</label>
              <div className="grid grid-cols-4 gap-1">
                {GRADIENT_DIRECTIONS.map(dir => (
                  <button
                    key={dir.value}
                    onClick={() => updateConfig('gradientDirection', dir.value)}
                    className={`py-2 rounded-lg text-base transition-colors ${
                      config.gradientDirection === dir.value
                        ? 'bg-primary text-white'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                    title={dir.value}
                  >
                    {dir.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Color pickers */}
          <div className="grid grid-cols-2 gap-3">
            <ColorPicker
              label="Color inicio"
              value={config.gradientColorFrom}
              onChange={v => updateConfig('gradientColorFrom', v)}
            />
            <ColorPicker
              label="Color final"
              value={config.gradientColorTo}
              onChange={v => updateConfig('gradientColorTo', v)}
            />
          </div>

          {/* Optional middle color */}
          {config.gradientColorVia ? (
            <div className="relative">
              <ColorPicker
                label="Color intermedio"
                value={config.gradientColorVia}
                onChange={v => updateConfig('gradientColorVia', v)}
              />
              <button
                onClick={() => updateConfig('gradientColorVia', null)}
                className="absolute top-0 right-0 p-1 text-gray-400 hover:text-red-500 transition-colors"
                title="Quitar color intermedio"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => updateConfig('gradientColorVia', '#a855f7')}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-primary transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Agregar color intermedio
            </button>
          )}
        </>
      )}
    </div>
  )
}
