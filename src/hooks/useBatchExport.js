import { useState, useCallback } from 'react'
import { qrNodeToBlob } from '../utils/exportImage'
import { buildAndDownloadZip } from '../utils/zipBuilder'

/**
 * Sanitize a filename: remove special chars, replace spaces with dashes.
 */
function sanitizeFilename(name) {
  return name
    .replace(/[<>:"/\\|?*]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 100) // max length
}

export function useBatchExport() {
  const [progress, setProgress] = useState(0)
  const [isExporting, setIsExporting] = useState(false)

  /**
   * @param {HTMLElement[]} nodeRefs - DOM refs for each QR wrapper
   * @param {string} format - 'png' | 'jpg' | 'svg'
   * @param {{ value: string, name: string }[]} items - batch items with optional custom names
   * @param {object} config - QR config object (needed to re-apply gradient during export)
   */
  const exportBatch = useCallback(async (nodeRefs, format = 'png', items = [], config = {}) => {
    if (!nodeRefs || nodeRefs.length === 0) return

    setIsExporting(true)
    setProgress(0)

    const files = []
    const ext = format === 'jpg' ? 'jpg' : format === 'svg' ? 'svg' : 'png'
    const usedNames = new Set()

    for (let i = 0; i < nodeRefs.length; i++) {
      const node = nodeRefs[i]
      if (!node) continue

      try {
        // Use qrNodeToBlob which manually composites the canvas,
        // preserving gradient pixel data that html-to-image would lose.
        const blob = await qrNodeToBlob(node, config, format)

        // Determine filename
        const item = items[i]
        let baseName
        if (item?.name) {
          baseName = sanitizeFilename(item.name)
          // Handle duplicate names by appending index
          if (usedNames.has(baseName)) {
            baseName = `${baseName}-${i + 1}`
          }
        } else {
          const padded = String(i + 1).padStart(3, '0')
          baseName = `qrcode-${padded}`
        }
        usedNames.add(baseName)

        files.push({ name: `${baseName}.${ext}`, data: blob })
      } catch (err) {
        console.error(`Error exporting QR ${i + 1}:`, err)
      }

      setProgress(Math.round(((i + 1) / nodeRefs.length) * 100))
    }

    if (files.length > 0) {
      await buildAndDownloadZip(files)
    }

    setIsExporting(false)
    setProgress(0)
  }, [])

  return { exportBatch, progress, isExporting }
}
