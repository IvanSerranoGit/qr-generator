import ColorPicker from './ColorPicker'
import GradientPicker from './GradientPicker'
import LogoUploader from './LogoUploader'
import Slider from '../ui/Slider'
import { ERROR_LEVELS } from '../../utils/defaults'

export default function QRCustomizer({ config, updateConfig }) {
  return (
    <div className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">Correccion de error</label>
        <div className="grid grid-cols-4 gap-1">
          {ERROR_LEVELS.map(level => (
            <button
              key={level.value}
              onClick={() => updateConfig('level', level.value)}
              className={`py-2 px-3 rounded-lg text-sm font-medium transition-colors ${
                config.level === level.value
                  ? 'bg-primary text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
              }`}
              title={level.description}
            >
              {level.label}
            </button>
          ))}
        </div>
        <p className="text-xs text-gray-400 mt-1">
          {config.logoSrc ? 'Nivel H recomendado al usar logo' : 'Mayor nivel = mas resistente a dano'}
        </p>
      </div>

      {/* Gradient section */}
      <div className="border-t border-gray-100 pt-4">
        <GradientPicker config={config} updateConfig={updateConfig} />
      </div>

      {/* Solid colors (shown when gradient is off) */}
      {!config.gradientEnabled && (
        <div className="grid grid-cols-2 gap-4">
          <ColorPicker
            label="Color del QR"
            value={config.fgColor}
            onChange={v => updateConfig('fgColor', v)}
          />
          <ColorPicker
            label="Color de fondo"
            value={config.bgColor}
            onChange={v => updateConfig('bgColor', v)}
          />
        </div>
      )}

      {/* Background color always available when gradient is on */}
      {config.gradientEnabled && (
        <ColorPicker
          label="Color de fondo"
          value={config.bgColor}
          onChange={v => updateConfig('bgColor', v)}
        />
      )}

      <Slider
        label="Tamano"
        value={config.size}
        onChange={v => updateConfig('size', v)}
        min={128}
        max={512}
        step={8}
        unit="px"
      />

      <Slider
        label="Margen"
        value={config.margin}
        onChange={v => updateConfig('margin', v)}
        min={0}
        max={8}
      />

      <LogoUploader
        logoSrc={config.logoSrc}
        onLogoChange={v => updateConfig('logoSrc', v)}
        onRemove={() => updateConfig('logoSrc', null)}
      />

      {config.logoSrc && (
        <div className="grid grid-cols-2 gap-4">
          <Slider
            label="Ancho logo"
            value={config.logoWidth}
            onChange={v => updateConfig('logoWidth', v)}
            min={20}
            max={100}
            unit="px"
          />
          <Slider
            label="Alto logo"
            value={config.logoHeight}
            onChange={v => updateConfig('logoHeight', v)}
            min={20}
            max={100}
            unit="px"
          />
        </div>
      )}
    </div>
  )
}
