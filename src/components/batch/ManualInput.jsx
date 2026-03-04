import { useState, useCallback } from 'react'
import { Type, Info } from 'lucide-react'

export default function ManualInput({ onItemsLoaded }) {
  const [text, setText] = useState('')

  const handleChange = useCallback((e) => {
    const newText = e.target.value
    setText(newText)
    const items = newText
      .split('\n')
      .map(line => line.trim())
      .filter(Boolean)
      .map(line => {
        // Support "value | name" format
        const pipeIndex = line.indexOf('|')
        if (pipeIndex !== -1) {
          const value = line.slice(0, pipeIndex).trim()
          const name = line.slice(pipeIndex + 1).trim()
          return value ? { value, name } : null
        }
        return { value: line, name: '' }
      })
      .filter(Boolean)
    onItemsLoaded(items)
  }, [onItemsLoaded])

  const count = text
    .split('\n')
    .map(l => l.trim())
    .filter(Boolean).length

  return (
    <div className="space-y-2">
      <label className="block text-sm font-medium text-gray-700">
        <Type className="w-4 h-4 inline mr-1" />
        Un valor por linea
      </label>

      <div className="flex items-start gap-1.5 text-xs text-gray-400 bg-gray-50 rounded-lg px-3 py-2">
        <Info className="w-3.5 h-3.5 mt-0.5 shrink-0" />
        <span>
          Usa <code className="bg-gray-200 px-1 rounded">valor | nombre</code> para nombrar cada archivo.
          <br />
          Si no pones <code className="bg-gray-200 px-1 rounded">|</code> se usara un nombre numerico.
        </span>
      </div>

      <textarea
        value={text}
        onChange={handleChange}
        placeholder={"https://ejemplo.com | mi-sitio\nhttps://otro.com | otro-sitio\nTexto sin nombre\n..."}
        rows={8}
        className="w-full rounded-lg border border-gray-300 px-4 py-3 text-sm font-mono
          focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary
          placeholder:text-gray-400 resize-y"
      />
      {text && (
        <p className="text-xs text-gray-400">
          {count} valor{count !== 1 ? 'es' : ''} detectado{count !== 1 ? 's' : ''}
        </p>
      )}
    </div>
  )
}
