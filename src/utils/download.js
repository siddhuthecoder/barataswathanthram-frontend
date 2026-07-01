import { API_URL } from './constants'

// Cloudinary raw resources (PDFs) don't expose CORS headers, so browser
// fetch() is blocked cross-origin. Route them through our own server which
// fetches server-side and streams back with proper headers.
const resolveUrl = (url, filename) => {
  if (url && url.includes('res.cloudinary.com')) {
    return `${API_URL}/download?url=${encodeURIComponent(url)}&filename=${encodeURIComponent(filename || '')}`
  }
  return url
}

export const downloadFile = async (url, filename) => {
  try {
    const fetchUrl = resolveUrl(url, filename)
    const response = await fetch(fetchUrl)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    const blob = await response.blob()
    const blobUrl = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = blobUrl
    link.download = filename || 'download'
    document.body.appendChild(link)
    link.click()
    link.remove()
    URL.revokeObjectURL(blobUrl)
  } catch {
    window.open(url, '_blank')
  }
}

export { resolveUrl }
