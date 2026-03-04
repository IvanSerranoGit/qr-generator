import { GRADIENT_DIRECTIONS } from './defaults'

/**
 * Applies a gradient to the foreground pixels of a QR canvas,
 * while preserving the logo area untouched.
 *
 * Strategy:
 * 1. Snapshot the canvas pixels before gradient
 * 2. Build a mask: foreground = gradient, background = keep, logo zone = keep
 * 3. Composite gradient only onto foreground QR module pixels
 */
export function applyGradientToCanvas(canvas, config) {
  if (!canvas || !config.gradientEnabled) return

  const ctx = canvas.getContext('2d')
  const { width, height } = canvas

  // 1. Snapshot the current QR pixels
  const qrImageData = ctx.getImageData(0, 0, width, height)
  const qrPixels = qrImageData.data

  // 2. Parse background color for comparison
  const bg = hexToRgb(config.bgColor)
  const fg = hexToRgb(config.fgColor)
  const threshold = 80

  // 3. Calculate logo exclusion zone (center of canvas)
  let logoRect = null
  if (config.logoSrc) {
    // qrcode.react places the logo centered in the canvas
    // The imageSettings width/height are in "QR logical" pixels
    // but the canvas may be at a different resolution.
    // We compute the scale factor from config.size vs canvas.width
    const canvasSize = Math.min(width, height)
    const logoW = config.logoWidth
    const logoH = config.logoHeight
    const cx = width / 2
    const cy = height / 2

    // Add generous padding around logo to catch anti-aliased edges
    const pad = 4
    logoRect = {
      x1: Math.floor(cx - logoW / 2 - pad),
      y1: Math.floor(cy - logoH / 2 - pad),
      x2: Math.ceil(cx + logoW / 2 + pad),
      y2: Math.ceil(cy + logoH / 2 + pad),
    }
  }

  // 4. Create mask: 255 = apply gradient, 0 = leave as-is
  const mask = new Uint8Array(width * height)
  for (let i = 0; i < width * height; i++) {
    const px = i % width
    const py = Math.floor(i / width)

    // Skip logo zone entirely — preserve original pixels
    if (logoRect &&
        px >= logoRect.x1 && px <= logoRect.x2 &&
        py >= logoRect.y1 && py <= logoRect.y2) {
      mask[i] = 0
      continue
    }

    // Check if pixel is foreground (not background)
    const idx = i * 4
    const dr = Math.abs(qrPixels[idx] - bg.r)
    const dg = Math.abs(qrPixels[idx + 1] - bg.g)
    const db = Math.abs(qrPixels[idx + 2] - bg.b)
    mask[i] = (dr + dg + db > threshold) ? 255 : 0
  }

  // 5. Build the gradient on a temporary canvas
  const tempCanvas = document.createElement('canvas')
  tempCanvas.width = width
  tempCanvas.height = height
  const tempCtx = tempCanvas.getContext('2d')

  let gradient
  if (config.gradientType === 'radial') {
    const cx = width / 2
    const cy = height / 2
    const radius = Math.max(width, height) / 2
    gradient = tempCtx.createRadialGradient(cx, cy, 0, cx, cy, radius)
  } else {
    const coords = getLinearGradientCoords(width, height, config.gradientDirection)
    gradient = tempCtx.createLinearGradient(coords.x0, coords.y0, coords.x1, coords.y1)
  }

  gradient.addColorStop(0, config.gradientColorFrom)
  if (config.gradientColorVia) {
    gradient.addColorStop(0.5, config.gradientColorVia)
  }
  gradient.addColorStop(1, config.gradientColorTo)

  tempCtx.fillStyle = gradient
  tempCtx.fillRect(0, 0, width, height)

  const gradientData = tempCtx.getImageData(0, 0, width, height)
  const gradPixels = gradientData.data

  // 6. Composite: replace only masked foreground pixels with gradient
  for (let i = 0; i < width * height; i++) {
    if (mask[i] === 255) {
      const idx = i * 4
      qrPixels[idx] = gradPixels[idx]
      qrPixels[idx + 1] = gradPixels[idx + 1]
      qrPixels[idx + 2] = gradPixels[idx + 2]
    }
    // Logo zone and background pixels remain completely untouched
  }

  // 7. Put modified pixels back
  ctx.putImageData(qrImageData, 0, 0)
}

function hexToRgb(hex) {
  const h = hex.replace('#', '')
  return {
    r: parseInt(h.substring(0, 2), 16),
    g: parseInt(h.substring(2, 4), 16),
    b: parseInt(h.substring(4, 6), 16),
  }
}

function getLinearGradientCoords(w, h, direction) {
  const dir = GRADIENT_DIRECTIONS.find(d => d.value === direction)
  const angle = dir ? dir.angle : 90

  const rad = (angle * Math.PI) / 180
  const cx = w / 2
  const cy = h / 2
  const len = Math.max(w, h) / 2

  return {
    x0: cx - Math.cos(rad) * len,
    y0: cy - Math.sin(rad) * len,
    x1: cx + Math.cos(rad) * len,
    y1: cy + Math.sin(rad) * len,
  }
}

/**
 * Generates a CSS gradient string for preview purposes.
 */
export function getCSSGradient(config) {
  const colors = config.gradientColorVia
    ? `${config.gradientColorFrom}, ${config.gradientColorVia}, ${config.gradientColorTo}`
    : `${config.gradientColorFrom}, ${config.gradientColorTo}`

  if (config.gradientType === 'radial') {
    return `radial-gradient(circle, ${colors})`
  }

  const dir = GRADIENT_DIRECTIONS.find(d => d.value === config.gradientDirection)
  const angle = dir ? dir.angle : 90
  return `linear-gradient(${angle}deg, ${colors})`
}
