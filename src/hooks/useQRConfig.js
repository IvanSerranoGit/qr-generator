import { useState, useCallback } from 'react'
import { DEFAULT_QR_CONFIG } from '../utils/defaults'

export function useQRConfig(initialConfig = {}) {
  const [config, setConfig] = useState({
    ...DEFAULT_QR_CONFIG,
    ...initialConfig,
  })

  const updateConfig = useCallback((key, value) => {
    setConfig(prev => {
      const next = { ...prev, [key]: value }
      if (key === 'logoSrc' && value && prev.level !== 'H') {
        next.level = 'H'
      }
      return next
    })
  }, [])

  const resetConfig = useCallback(() => {
    setConfig({ ...DEFAULT_QR_CONFIG, ...initialConfig })
  }, [initialConfig])

  return { config, updateConfig, setConfig, resetConfig }
}
