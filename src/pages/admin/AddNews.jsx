import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { useLocation, useNavigate } from 'react-router-dom'
import { FiArrowLeft, FiCheckCircle, FiDownload, FiPlus, FiShare2 } from 'react-icons/fi'
import NewsForm from '../../components/admin/NewsForm'
import ShareModal from '../../components/common/ShareModal'
import { createNews } from '../../services/newsService'
import { useNews } from '../../hooks/useNews'
import { downloadFile } from '../../utils/download'

export default function AddNews() {
  const { loadNews } = useNews()
  const [submitting, setSubmitting] = useState(false)
  const [published, setPublished] = useState(null)
  const [sharing, setSharing] = useState(false)
  const navigate = useNavigate()
  const location = useLocation()

  // Reset success view whenever the user navigates to this route — covers:
  // 1. Clicking "Add News" in the sidebar while already on this page (same route, no remount)
  // 2. Browser Back-Forward Cache restoring the page
  useEffect(() => {
    setPublished(null)
    setSharing(false)
  }, [location.key])

  const handleSubmit = async (data) => {
    setSubmitting(true)
    try {
      const article = await createNews(data)
      loadNews()
      setPublished(article)
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to publish news')
    } finally {
      setSubmitting(false)
    }
  }

  if (published) {
    return (
      <section>
        <div className="mb-6 flex items-center gap-3">
          {/* replace:true drops the success page from history so Back button never shows it */}
          <button
            onClick={() => navigate('/admin/dashboard', { replace: true })}
            className="btn-secondary flex items-center gap-2 text-sm"
          >
            <FiArrowLeft /> Go Back
          </button>
          <button
            onClick={() => setPublished(null)}
            className="btn-gold flex items-center gap-2 text-sm"
          >
            <FiPlus /> Add Another Article
          </button>
        </div>

        <div className="bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3 border-b border-slate-200 pb-5">
            <FiCheckCircle className="text-2xl text-green-600" />
            <div>
              <p className="text-sm font-bold uppercase text-[#D4AF37]">Published</p>
              <h1 className="font-serif text-3xl font-black text-[#0B1F3A]">{published.title}</h1>
            </div>
          </div>

          <div className="mt-5 flex items-center gap-2">
            <span className="rounded bg-slate-100 px-3 py-1 text-xs font-bold uppercase text-[#0B1F3A]">
              {published.category}
            </span>
          </div>

          <p className="mt-3 text-slate-600">{published.description}</p>

          {published.pngUrl && (
            <div className="mt-6">
              <p className="label mb-2">Article Preview</p>
              <img
                src={published.pngUrl}
                alt={published.title}
                className="w-full border border-slate-200"
              />
            </div>
          )}

          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={() => setSharing(true)} className="btn-gold">
              <FiShare2 /> Share Article
            </button>
            {published.pdfUrl && (
              <button className="btn-primary" onClick={() => downloadFile(published.pdfUrl, `${published.title}.pdf`)}>
                <FiDownload /> Download PDF
              </button>
            )}
            {published.pngUrl && (
              <button className="btn-secondary" onClick={() => downloadFile(published.pngUrl, `${published.title}.png`)}>
                <FiDownload /> Download PNG
              </button>
            )}
          </div>
        </div>

        {sharing && <ShareModal news={published} onClose={() => setSharing(false)} />}
      </section>
    )
  }

  return (
    <section>
      <div className="mb-6">
        <p className="text-sm font-bold uppercase text-[#D4AF37]">Create Article</p>
        <h1 className="font-serif text-4xl font-black text-[#0B1F3A]">Add News</h1>
      </div>
      <NewsForm onSubmit={handleSubmit} loading={submitting} />
    </section>
  )
}
