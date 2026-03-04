import { useState, useCallback } from 'react'
import { useDropzone } from 'react-dropzone'
import { Upload, FileSpreadsheet, AlertCircle } from 'lucide-react'
import { parseFile } from '../../utils/fileParser'
import Select from '../ui/Select'

export default function FileUploader({ onItemsLoaded }) {
  const [headers, setHeaders] = useState([])
  const [data, setData] = useState([])
  const [selectedColumn, setSelectedColumn] = useState('')
  const [nameColumn, setNameColumn] = useState('')
  const [fileName, setFileName] = useState('')
  const [error, setError] = useState('')

  const buildItems = useCallback((rows, valueCol, nCol) => {
    return rows
      .map(row => {
        const value = String(row[valueCol] || '').trim()
        const name = nCol ? String(row[nCol] || '').trim() : ''
        return value ? { value, name } : null
      })
      .filter(Boolean)
  }, [])

  const onDrop = useCallback(async (acceptedFiles) => {
    const file = acceptedFiles[0]
    if (!file) return
    setError('')
    setFileName(file.name)

    try {
      const result = await parseFile(file)
      setHeaders(result.headers)
      setData(result.data)

      if (result.headers.length === 1) {
        const col = result.headers[0]
        setSelectedColumn(col)
        setNameColumn('')
        onItemsLoaded(buildItems(result.data, col, ''))
      } else {
        setSelectedColumn('')
        setNameColumn('')
        onItemsLoaded([])
      }
    } catch (err) {
      setError(err.message || 'Error al leer el archivo')
      setHeaders([])
      setData([])
    }
  }, [onItemsLoaded, buildItems])

  const handleValueColumnChange = (col) => {
    setSelectedColumn(col)
    onItemsLoaded(col ? buildItems(data, col, nameColumn) : [])
  }

  const handleNameColumnChange = (col) => {
    setNameColumn(col)
    if (selectedColumn) {
      onItemsLoaded(buildItems(data, selectedColumn, col))
    }
  }

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
      'application/vnd.ms-excel': ['.xls'],
    },
    maxFiles: 1,
  })

  // Columns available for name selector (exclude the one already used for value)
  const nameColumnOptions = headers.filter(h => h !== selectedColumn)

  return (
    <div className="space-y-4">
      <div
        {...getRootProps()}
        className={`flex flex-col items-center justify-center gap-2 px-6 py-8 rounded-xl border-2 border-dashed
          cursor-pointer transition-colors ${
          isDragActive
            ? 'border-primary bg-primary/5'
            : 'border-gray-300 hover:border-primary/50 hover:bg-gray-50'
        }`}
      >
        <input {...getInputProps()} />
        {fileName ? (
          <>
            <FileSpreadsheet className="w-8 h-8 text-primary" />
            <p className="text-sm font-medium text-gray-700">{fileName}</p>
            <p className="text-xs text-gray-400">{data.length} filas encontradas</p>
          </>
        ) : (
          <>
            <Upload className="w-8 h-8 text-gray-400" />
            <p className="text-sm text-gray-600">
              {isDragActive ? 'Suelta el archivo aqui' : 'Arrastra un archivo CSV o Excel'}
            </p>
            <p className="text-xs text-gray-400">o haz clic para seleccionar</p>
          </>
        )}
      </div>

      {error && (
        <div className="flex items-center gap-2 text-red-600 text-sm bg-red-50 rounded-lg px-3 py-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          {error}
        </div>
      )}

      {headers.length > 1 && (
        <div className="space-y-3">
          <Select
            label="Columna con el contenido del QR"
            value={selectedColumn}
            onChange={handleValueColumnChange}
            options={[
              { value: '', label: '-- Seleccionar columna --' },
              ...headers.map(h => ({ value: h, label: h })),
            ]}
          />

          {selectedColumn && nameColumnOptions.length > 0 && (
            <Select
              label="Columna con el nombre del archivo (opcional)"
              value={nameColumn}
              onChange={handleNameColumnChange}
              options={[
                { value: '', label: '-- Sin nombre personalizado --' },
                ...nameColumnOptions.map(h => ({ value: h, label: h })),
              ]}
            />
          )}

          {selectedColumn && nameColumn && (
            <div className="bg-blue-50 rounded-lg px-3 py-2 text-xs text-blue-700">
              <strong>Ejemplo:</strong> los archivos se llamaran{' '}
              <code className="bg-blue-100 px-1 rounded">
                {data[0]?.[nameColumn] || 'nombre'}.png
              </code>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
