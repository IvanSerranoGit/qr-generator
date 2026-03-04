export const DEFAULT_QR_CONFIG = {
  value: '',
  size: 256,
  level: 'M',
  fgColor: '#000000',
  bgColor: '#FFFFFF',
  margin: 2,
  logoSrc: null,
  logoWidth: 50,
  logoHeight: 50,
  logoExcavate: true,
  // Gradient settings
  gradientEnabled: false,
  gradientType: 'linear',       // 'linear' | 'radial'
  gradientDirection: 'to-bottom-right', // direction for linear
  gradientColorFrom: '#6366f1',
  gradientColorTo: '#ec4899',
  gradientColorVia: null,       // optional middle color (null = disabled)
}

export const ERROR_LEVELS = [
  { value: 'L', label: 'L', description: 'Low (~7%)' },
  { value: 'M', label: 'M', description: 'Medium (~15%)' },
  { value: 'Q', label: 'Q', description: 'Quartile (~25%)' },
  { value: 'H', label: 'H', description: 'High (~30%)' },
]

export const EXPORT_FORMATS = [
  { value: 'png', label: 'PNG' },
  { value: 'jpg', label: 'JPG' },
  { value: 'svg', label: 'SVG' },
]

export const GRADIENT_DIRECTIONS = [
  { value: 'to-right',        label: '→',  angle: 0 },
  { value: 'to-bottom-right', label: '↘',  angle: 45 },
  { value: 'to-bottom',       label: '↓',  angle: 90 },
  { value: 'to-bottom-left',  label: '↙',  angle: 135 },
  { value: 'to-left',         label: '←',  angle: 180 },
  { value: 'to-top-left',     label: '↖',  angle: 225 },
  { value: 'to-top',          label: '↑',  angle: 270 },
  { value: 'to-top-right',    label: '↗',  angle: 315 },
]

export const GRADIENT_PRESETS = [
  { from: '#6366f1', to: '#ec4899', label: 'Violeta → Rosa' },
  { from: '#3b82f6', to: '#06b6d4', label: 'Azul → Cyan' },
  { from: '#f59e0b', to: '#ef4444', label: 'Naranja → Rojo' },
  { from: '#10b981', to: '#3b82f6', label: 'Verde → Azul' },
  { from: '#8b5cf6', to: '#06b6d4', label: 'Purpura → Cyan' },
  { from: '#f43f5e', to: '#f59e0b', label: 'Rosa → Naranja' },
  { from: '#000000', to: '#6366f1', label: 'Negro → Indigo' },
  { from: '#1e3a5f', to: '#4ade80', label: 'Marino → Lima' },
]
