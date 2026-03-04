import { forwardRef, useCallback } from 'react'
import { Tag } from 'lucide-react'
import QRPreview from '../qr/QRPreview'

const BatchPreviewItem = forwardRef(function BatchPreviewItem({ item, config, index }, ref) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-3 flex flex-col items-center gap-2">
      <div className="bg-gray-50 rounded p-1">
        <QRPreview ref={ref} config={{ ...config, value: item.value }} size={120} />
      </div>
      <div className="w-full text-center">
        {item.name && (
          <p className="text-xs font-medium text-primary truncate w-full flex items-center justify-center gap-1" title={item.name}>
            <Tag className="w-3 h-3 shrink-0" />
            {item.name}
          </p>
        )}
        <p className="text-xs text-gray-400 truncate w-full" title={item.value}>
          {index + 1}. {item.value.length > 25 ? item.value.slice(0, 25) + '...' : item.value}
        </p>
      </div>
    </div>
  )
})

const BatchPreviewList = forwardRef(function BatchPreviewList({ items, config }, ref) {
  const setRef = useCallback((index) => (el) => {
    if (ref && typeof ref === 'object' && ref.current) {
      ref.current[index] = el
    }
  }, [ref])

  if (items.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400 text-sm">
        Carga o escribe valores para generar los codigos QR
      </div>
    )
  }

  const namedCount = items.filter(it => it.name).length

  return (
    <div>
      <p className="text-sm text-gray-600 mb-3">
        {items.length} codigo{items.length !== 1 ? 's' : ''} QR generado{items.length !== 1 ? 's' : ''}
        {namedCount > 0 && (
          <span className="text-primary ml-1">
            ({namedCount} con nombre)
          </span>
        )}
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 max-h-[500px] overflow-y-auto p-1">
        {items.map((item, i) => (
          <BatchPreviewItem
            key={`${i}-${item.value}`}
            ref={setRef(i)}
            item={item}
            config={config}
            index={i}
          />
        ))}
      </div>
    </div>
  )
})

export default BatchPreviewList
