import Papa from 'papaparse'
import * as XLSX from 'xlsx'

export function parseCSV(file) {
  return new Promise((resolve, reject) => {
    Papa.parse(file, {
      header: true,
      skipEmptyLines: true,
      complete: (results) => resolve({
        headers: results.meta.fields || [],
        data: results.data,
      }),
      error: (err) => reject(err),
    })
  })
}

export async function parseExcel(file) {
  const buffer = await file.arrayBuffer()
  const workbook = XLSX.read(buffer)
  const sheetName = workbook.SheetNames[0]
  const sheet = workbook.Sheets[sheetName]
  const jsonData = XLSX.utils.sheet_to_json(sheet)
  const headers = jsonData.length > 0 ? Object.keys(jsonData[0]) : []
  return { headers, data: jsonData }
}

export function parseFile(file) {
  const ext = file.name.split('.').pop().toLowerCase()
  if (ext === 'csv') return parseCSV(file)
  if (ext === 'xlsx' || ext === 'xls') return parseExcel(file)
  throw new Error(`Formato no soportado: .${ext}`)
}
