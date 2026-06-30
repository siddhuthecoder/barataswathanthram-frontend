import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FiArrowLeft, FiDownload, FiShare2 } from 'react-icons/fi'
import { fetchNewsById } from '../../services/newsService'
import { formatDate } from '../../utils/formatDate'
import { downloadFile } from '../../utils/download'
import ShareModal from '../../components/common/ShareModal'

export default function NewsDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sharing, setSharing] = useState(false)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const data = await fetchNewsById(id)
      setArticle(data)
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return <p>Loading article...</p>
  if (!article) return <p>News not found.</p>

  return (
    <article className="mx-auto max-w-4xl">
      <p className="text-sm font-bold uppercase text-[#D4AF37]">{article.category}</p>
      <h1 className="mt-3 font-serif text-4xl font-black leading-tight text-[#0B1F3A] sm:text-6xl">
        {article.title}
      </h1>
      <p className="mt-3 text-slate-500">{formatDate(article.createdAt)}</p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {article.images?.map((image) => (
          <img key={image} src={image} alt={article.title} className="w-full h-auto object-contain" />
        ))}
      </div>
      <div className="prose prose-lg mt-8 max-w-none" dangerouslySetInnerHTML={{ __html: article.content }} />
      <div className="mt-8 flex flex-wrap gap-3">
        {article.pdfUrl && (
          <button className="btn-primary" onClick={() => downloadFile(article.pdfUrl, `${article.title}.pdf`)}>
            <FiDownload /> Download PDF
          </button>
        )}
        {article.pngUrl && (
          <button className="btn-gold" onClick={() => downloadFile(article.pngUrl, `${article.title}.png`)}>
            <FiDownload /> Download PNG
          </button>
        )}
        {(article.pngUrl || article.pdfUrl) && (
          <button className="btn-secondary" onClick={() => setSharing(true)}>
            <FiShare2 /> Share
          </button>
        )}
      </div>
      {sharing && <ShareModal news={article} onClose={() => setSharing(false)} />}

      <div className="mt-12 border-t border-slate-200 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] hover:text-[#D4AF37] transition-colors"
        >
          <FiArrowLeft /> Back
        </button>
      </div>
    </article>
  )
}
