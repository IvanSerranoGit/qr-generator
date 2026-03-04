import JSZip from 'jszip'
import { saveAs } from 'file-saver'

export async function buildAndDownloadZip(files, zipName = 'qr-codes.zip') {
  const zip = new JSZip()
  for (const { name, data } of files) {
    zip.file(name, data)
  }
  const blob = await zip.generateAsync({ type: 'blob' })
  saveAs(blob, zipName)
}
