import { useState } from 'react'
import { FiShare2, FiX } from 'react-icons/fi'
import toast from 'react-hot-toast'
import { resolveUrl } from '../../utils/download'

export default function ShareModal({ news, onClose }) {
  const hasPng = Boolean(news.pngUrl)
  const hasPdf = Boolean(news.pdfUrl)
  const hasFiles = hasPng || hasPdf
  const [shareType, setShareType] = useState(hasPng ? 'png' : 'pdf')
  const [sharing, setSharing] = useState(false)

  const newsUrl = `${window.location.origin}/news/${news._id}`
  const canNativeShare = typeof navigator.share === 'function'

  const handleShare = async () => {
    setSharing(true)
    try {
      const fileUrl = shareType === 'png' ? news.pngUrl : news.pdfUrl
      const fileName = shareType === 'png' ? 'article.png' : 'article.pdf'
      const mimeType = shareType === 'png' ? 'image/png' : 'application/pdf'

      // Apps like WhatsApp use a single caption slot for image/file shares and
      // silently drop a separate `url` field, so the link must live inside `text`.
      const shareText = `${news.description}\n\n${newsUrl}`

      const shareData = {
        title: news.title,
        text: shareText,
      }

      if (fileUrl && typeof navigator.canShare === 'function') {
        try {
          const blob = await fetch(resolveUrl(fileUrl, fileName)).then((r) => r.blob())
          const file = new File([blob], fileName, { type: mimeType })
          if (navigator.canShare({ files: [file], title: news.title, text: shareText })) {
            shareData.files = [file]
          }
        } catch {
          // file fetch failed — share text+url only
        }
      }

      await navigator.share(shareData)
      onClose()
    } catch (error) {
      if (error.name !== 'AbortError') {
        toast.error('Share failed. Try copying the link instead.')
      }
    } finally {
      setSharing(false)
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(`${news.description}\n\n${newsUrl}`)
      toast.success('Link copied to clipboard')
      onClose()
    } catch {
      toast.error('Could not copy to clipboard')
    }
  }

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
    >
      <div className="modal">
        <div className="modal-head">
          <h2 className="modal-title">Share Article</h2>
          <button className="modal-close" onClick={onClose} aria-label="Close">
            <FiX />
          </button>
        </div>

        <div className="modal-body">
          <p className="font-serif text-lg font-bold leading-snug text-[#0B1F3A]">{news.title}</p>
          <p className="mt-1 text-sm text-slate-600 line-clamp-3">{news.description}</p>

          {!hasFiles && (
            <p className="mt-3 rounded bg-amber-50 px-3 py-2 text-xs text-amber-700">
              PDF and image are still being generated. The article link is ready to share now.
            </p>
          )}

          {hasFiles && (
            <div className="mt-5">
              <p className="label">Share as</p>
              <div className="mt-1 flex gap-5">
                {hasPng && (
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="shareType"
                      value="png"
                      checked={shareType === 'png'}
                      onChange={() => setShareType('png')}
                      className="accent-[#D4AF37]"
                    />
                    <span className="text-sm font-semibold text-[#0B1F3A]">Image (PNG)</span>
                  </label>
                )}
                {hasPdf && (
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="radio"
                      name="shareType"
                      value="pdf"
                      checked={shareType === 'pdf'}
                      onChange={() => setShareType('pdf')}
                      className="accent-[#D4AF37]"
                    />
                    <span className="text-sm font-semibold text-[#0B1F3A]">PDF</span>
                  </label>
                )}
              </div>
            </div>
          )}

          <div className="mt-5">
            <p className="label">Reader link</p>
            <a
              href={newsUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-1 block break-all text-sm text-[#0B1F3A] underline underline-offset-2"
            >
              {newsUrl}
            </a>
          </div>
        </div>

        <div className="modal-foot">
          <button onClick={onClose} className="btn-secondary text-sm">
            Cancel
          </button>
          {canNativeShare ? (
            <button onClick={handleShare} disabled={sharing} className="btn-gold text-sm">
              <FiShare2 />
              {sharing ? 'Opening…' : 'Share'}
            </button>
          ) : (
            <button onClick={handleCopyLink} className="btn-gold text-sm">
              <FiShare2 /> Copy link
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
