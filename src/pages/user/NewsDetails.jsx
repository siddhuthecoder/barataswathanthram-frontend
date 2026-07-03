import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FiArrowLeft, FiDownload, FiShare2 } from 'react-icons/fi'
import { fetchNewsById, recordView } from '../../services/newsService'
import { downloadFile } from '../../utils/download'
import ShareModal from '../../components/common/ShareModal'
import ArticleContent from '../../components/common/ArticleContent'
import { ArticleSkeleton } from '../../components/common/Skeletons'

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

      // Count one view per article per browser session
      const key = `bs_viewed_${id}`
      if (!sessionStorage.getItem(key)) {
        sessionStorage.setItem(key, '1')
        recordView(id).catch(() => {})
      }
    }
    load()
  }, [id])

  if (loading) return (
    <div className="mx-auto max-w-3xl pb-8 pt-0">
      <div className="bg-white shadow-sm">
        <ArticleSkeleton />
      </div>
    </div>
  )
  if (!article) return <p className="p-8 text-center text-slate-500">Article not found.</p>

  return (
    <div className="mx-auto max-w-3xl pb-8 pt-0">

      {/* Newspaper content section — shared layout component */}
      <ArticleContent article={article} />

      {/* Actions */}
      {article.pngUrl && (
        <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-200 px-10 pt-6">
          <button
            className="btn-gold"
            onClick={() => downloadFile(article.pngUrl, `${article.title}.png`)}
          >
            <FiDownload /> Download PNG
          </button>
          <button className="btn-secondary" onClick={() => setSharing(true)}>
            <FiShare2 /> Share
          </button>
        </div>
      )}

      {sharing && <ShareModal news={article} onClose={() => setSharing(false)} />}

      {/* Back */}
      <div className="mt-10 border-t border-slate-200 px-10 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:text-[#D4AF37]"
        >
          <FiArrowLeft /> Back to articles
        </button>
      </div>
    </div>
  )
}
