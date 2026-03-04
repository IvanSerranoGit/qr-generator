import { toPng, toJpeg, toSvg } from 'html-to-image'
import { saveAs } from 'file-saver'
import { applyGradientToCanvas } from './gradientCanvas'

// High-res scale factor for exported images
const EXPORT_SCALE = 4

export async function exportAsPng(node, filename = 'qrcode.png') {
  const dataUrl = await toPng(node, { pixelRatio: EXPORT_SCALE })
  saveAs(dataUrl, filename)
}

export async function exportAsJpg(node, filename = 'qrcode.jpg') {
  const dataUrl = await toJpeg(node, { quality: 0.95, backgroundColor: '#FFFFFF' })
  saveAs(dataUrl, filename)
}

export async function exportAsSvg(node, filename = 'qrcode.svg') {
  const dataUrl = await toSvg(node)
  const res = await fetch(dataUrl)
  const blob = await res.blob()
  saveAs(blob, filename)
}

export async function nodeToBlob(node, format = 'png') {
  const fn = format === 'jpg' ? toJpeg : format === 'svg' ? toSvg : toPng
  const opts = format === 'jpg'
    ? { quality: 0.95, backgroundColor: '#FFFFFF' }
    : { pixelRatio: EXPORT_SCALE }
  const dataUrl = await fn(node, opts)
  const res = await fetch(dataUrl)
  return res.blob()
}

/**
 * Renders a QR node (wrapper div with padding + inner canvas) to a high-res Blob
 * by compositing manually via Canvas API. This guarantees gradient pixels
 * are preserved and outputs at 4x resolution for crisp quality.
 */
export function qrNodeToBlob(wrapperNode, config, format = 'png') {
  return new Promise((resolve, reject) => {
    try {
      const sourceCanvas = wrapperNode.querySelector('canvas')
      if (!sourceCanvas) {
        return resolve(nodeToBlob(wrapperNode, format))
      }

      // Re-apply gradient to ensure it's current (with logo exclusion)
      if (config?.gradientEnabled) {
        applyGradientToCanvas(sourceCanvas, config)
      }

      // Compute wrapper dimensions (padding + canvas)
      const style = window.getComputedStyle(wrapperNode)
      const paddingTop = parseFloat(style.paddingTop) || 0
      const paddingRight = parseFloat(style.paddingRight) || 0
      const paddingBottom = parseFloat(style.paddingBottom) || 0
      const paddingLeft = parseFloat(style.paddingLeft) || 0
      const bgColor = config?.bgColor || style.backgroundColor || '#FFFFFF'

      const baseW = paddingLeft + sourceCanvas.width + paddingRight
      const baseH = paddingTop + sourceCanvas.height + paddingBottom

      // For SVG, fall back to html-to-image (vector, no need to scale)
      if (format === 'svg') {
        return resolve(nodeToBlob(wrapperNode, 'svg'))
      }

      // Scale up for high resolution output
      const scale = EXPORT_SCALE
      const finalW = Math.round(baseW * scale)
      const finalH = Math.round(baseH * scale)

      const finalCanvas = document.createElement('canvas')
      finalCanvas.width = finalW
      finalCanvas.height = finalH
      const ctx = finalCanvas.getContext('2d')

      // Disable image smoothing for crisp QR pixels
      ctx.imageSmoothingEnabled = false

      // Draw background at full resolution
      ctx.fillStyle = bgColor
      ctx.fillRect(0, 0, finalW, finalH)

      // Draw the QR canvas scaled up (nearest-neighbor via imageSmoothingEnabled = false)
      ctx.drawImage(
        sourceCanvas,
        Math.round(paddingLeft * scale),
        Math.round(paddingTop * scale),
        Math.round(sourceCanvas.width * scale),
        Math.round(sourceCanvas.height * scale),
      )

      const mime = format === 'jpg' ? 'image/jpeg' : 'image/png'
      const quality = format === 'jpg' ? 0.95 : undefined

      finalCanvas.toBlob(
        (blob) => {
          if (blob) resolve(blob)
          else reject(new Error('Canvas toBlob returned null'))
        },
        mime,
        quality,
      )
    } catch (err) {
      reject(err)
    }
  })
}
