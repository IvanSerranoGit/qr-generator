import { forwardRef, useEffect, useRef, useCallback } from 'react'
import { QRCodeCanvas } from 'qrcode.react'
import { applyGradientToCanvas } from '../../utils/gradientCanvas'

const QRPreview = forwardRef(function QRPreview({ config, size: overrideSize }, ref) {
  const displaySize = overrideSize || config.size
  const wrapperRef = useRef(null)
  const applyTimeoutRef = useRef(null)

  // Merge the forwarded ref with our internal wrapper ref
  const setRefs = useCallback((node) => {
    wrapperRef.current = node
    if (typeof ref === 'function') {
      ref(node)
    } else if (ref) {
      ref.current = node
    }
  }, [ref])

  // Apply gradient to the canvas after QRCodeCanvas renders
  useEffect(() => {
    // Small delay to ensure QRCodeCanvas has finished painting
    if (applyTimeoutRef.current) clearTimeout(applyTimeoutRef.current)

    applyTimeoutRef.current = setTimeout(() => {
      if (!wrapperRef.current || !config.gradientEnabled) return
      const canvas = wrapperRef.current.querySelector('canvas')
      if (!canvas) return

      try {
        applyGradientToCanvas(canvas, config)
      } catch (err) {
        console.error('Gradient apply error:', err)
      }
    }, 50)

    return () => {
      if (applyTimeoutRef.current) clearTimeout(applyTimeoutRef.current)
    }
  }, [
    config.value,
    config.size,
    config.level,
    config.fgColor,
    config.bgColor,
    config.logoSrc,
    config.logoWidth,
    config.logoHeight,
    config.gradientEnabled,
    config.gradientType,
    config.gradientDirection,
    config.gradientColorFrom,
    config.gradientColorTo,
    config.gradientColorVia,
    displaySize,
  ])

  return (
    <div
      ref={setRefs}
      className="inline-block"
      style={{
        backgroundColor: config.bgColor,
        padding: `${config.margin * 4}px`,
      }}
    >
      <QRCodeCanvas
        value={config.value || ' '}
        size={displaySize}
        level={config.level}
        fgColor={config.fgColor}
        bgColor={config.bgColor}
        imageSettings={
          config.logoSrc
            ? {
                src: config.logoSrc,
                width: config.logoWidth,
                height: config.logoHeight,
                excavate: config.logoExcavate,
              }
            : undefined
        }
      />
    </div>
  )
})

export default QRPreview
