import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FiArrowLeft, FiDownload, FiShare2 } from 'react-icons/fi'
import { fetchNewsById } from '../../services/newsService'
import { formatDate } from '../../utils/formatDate'
import { downloadFile } from '../../utils/download'
import ShareModal from '../../components/common/ShareModal'

// Fisher-Yates shuffle (client-side, seeded per render by Math.random)
function shuffleArr(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Parses the article HTML into block-level elements and injects image tags
 * at even intervals with randomised placement (float-left, float-right,
 * centered, or side-by-side pair).  Text wraps around floated images using
 * standard CSS float — no absolute positioning, no overlaps possible.
 */
function distributeImagesInContent(htmlContent, images) {
  if (!images || images.length === 0) return htmlContent

  const parser = new DOMParser()
  const doc = parser.parseFromString(htmlContent, 'text/html')
  const blocks = Array.from(doc.body.children)
  if (blocks.length === 0) return htmlContent

  const imgs = shuffleArr(images.filter(Boolean))
  if (imgs.length === 0) return htmlContent

  // Pre-compute placement decisions so the pattern is coherent
  const decisions = []
  let lastSide = ''
  let i = 0
  while (i < imgs.length) {
    const rand = Math.random()
    if (i + 1 < imgs.length && rand < 0.25) {
      decisions.push({ type: 'pair', indices: [i, i + 1] })
      i += 2
    } else if (rand < 0.20) {
      decisions.push({ type: 'center', indices: [i] })
      lastSide = 'center'
      i++
    } else {
      const side =
        lastSide === 'left' || lastSide === 'pair' ? 'right'
        : lastSide === 'right' ? 'left'
        : Math.random() < 0.5 ? 'left' : 'right'
      decisions.push({ type: side, indices: [i] })
      lastSide = side
      i++
    }
  }

  // Insert one decision per step blocks
  const step = Math.max(1, Math.floor(blocks.length / (decisions.length + 1)))

  let html = ''
  let decisionIdx = 0

  blocks.forEach((el, blockIdx) => {
    html += el.outerHTML

    if (decisionIdx < decisions.length) {
      const insertAfterBlock = (decisionIdx + 1) * step - 1
      if (blockIdx >= insertAfterBlock) {
        const d = decisions[decisionIdx++]
        if (d.type === 'pair') {
          html +=
            `<div class="article-img-pair">` +
            `<img src="${imgs[d.indices[0]]}" alt="" />` +
            `<img src="${imgs[d.indices[1]]}" alt="" />` +
            `</div>`
        } else {
          html += `<img class="article-img article-img-${d.type}" src="${imgs[d.indices[0]]}" alt="" />`
        }
      }
    }
  })

  // Any decisions not yet inserted go at the end (centered)
  while (decisionIdx < decisions.length) {
    const d = decisions[decisionIdx++]
    if (d.type === 'pair') {
      html +=
        `<div class="article-img-pair">` +
        `<img src="${imgs[d.indices[0]]}" alt="" />` +
        `<img src="${imgs[d.indices[1]]}" alt="" />` +
        `</div>`
    } else {
      html += `<img class="article-img article-img-center" src="${imgs[d.indices[0]]}" alt="" />`
    }
  }

  html += '<div style="clear:both"></div>'
  return html
}

export default function NewsDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sharing, setSharing] = useState(false)
  // Each load re-randomises image placement
  const [contentHtml, setContentHtml] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const data = await fetchNewsById(id)
      setArticle(data)
      if (data) {
        setContentHtml(
          distributeImagesInContent(data.content || '', data.images || [])
        )
      }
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

      {/* Images are distributed inside the content — no separate image grid */}
      <div
        className="prose prose-lg mt-8 max-w-none"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      <div className="mt-8 flex flex-wrap gap-3">
        {article.pngUrl && (
          <button className="btn-gold" onClick={() => downloadFile(article.pngUrl, `${article.title}.png`)}>
            <FiDownload /> Download PNG
          </button>
        )}
        {article.pngUrl && (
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
