import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { FiArrowLeft, FiDownload, FiShare2 } from 'react-icons/fi'
import { fetchNewsById } from '../../services/newsService'
import { formatDate } from '../../utils/formatDate'
import { downloadFile } from '../../utils/download'
import ShareModal from '../../components/common/ShareModal'

// ─── helpers ────────────────────────────────────────────────────────────────

function shuffleArr(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

// Build an <img> string with inline float styles.
// The `article-img-float` class exists ONLY for the mobile override in CSS.
function floatImg(url, side, maxH = 310) {
  const base = `width:auto;height:auto;object-fit:contain;max-height:${maxH}px;`
  if (side === 'center') {
    return (
      `<img src="${url}" alt="" class="article-img-float" ` +
      `style="${base}display:block;max-width:70%;margin:20px auto;clear:both;" />`
    )
  }
  const mr = side === 'left' ? '22px' : '0'
  const ml = side === 'left' ? '0' : '22px'
  return (
    `<img src="${url}" alt="" class="article-img-float" ` +
    `style="${base}float:${side};max-width:42%;margin:6px ${mr} 14px ${ml};display:block;" />`
  )
}

// Two images side-by-side (clears outstanding floats above it)
function pairHtml(url1, url2, maxH = 280) {
  const s = `width:auto;height:auto;object-fit:contain;max-height:${maxH}px;max-width:48%;display:block;`
  return (
    `<div class="article-img-pair">` +
    `<img src="${url1}" alt="" style="${s}" />` +
    `<img src="${url2}" alt="" style="${s}" />` +
    `</div>`
  )
}

/**
 * Parses the HTML content into block-level elements and weaves image tags at
 * even intervals. Placement (left / right / center / pair) is randomised each
 * time so every page load looks slightly different.
 *
 * Uses standard CSS document flow (float) — no absolute positioning, so no
 * image can ever overlap another image or any text.
 */
function distributeImages(htmlContent, images) {
  if (!images || images.length === 0) return htmlContent

  const imgs = shuffleArr(images.filter(Boolean))
  if (!imgs.length) return htmlContent

  const parser = new DOMParser()
  const doc = parser.parseFromString(htmlContent, 'text/html')
  const blocks = Array.from(doc.body.children)
  if (!blocks.length) return htmlContent

  // Pre-compute a placement for every image so the pattern is coherent
  const plan = []   // { type: 'left'|'right'|'center'|'pair', idx: number }
  let lastSide = ''
  let i = 0
  while (i < imgs.length) {
    const r = Math.random()
    if (i + 1 < imgs.length && r < 0.22) {
      plan.push({ type: 'pair', idx: i })
      i += 2
    } else if (r < 0.18) {
      plan.push({ type: 'center', idx: i })
      lastSide = 'center'
      i++
    } else {
      const side =
        lastSide === 'left' || lastSide === 'pair' ? 'right'
        : lastSide === 'right' ? 'left'
        : r < 0.6 ? 'left' : 'right'
      plan.push({ type: side, idx: i })
      lastSide = side
      i++
    }
  }

  // Spread insertions evenly — skip the very first block so the title area
  // always has breathing room before the first image appears.
  const step = Math.max(1, Math.floor((blocks.length - 1) / (plan.length + 1)))

  let html = ''
  let planIdx = 0

  blocks.forEach((el, bi) => {
    html += el.outerHTML
    if (planIdx < plan.length && bi >= 1 && bi >= step * (planIdx + 1) - 1) {
      const p = plan[planIdx++]
      html += p.type === 'pair'
        ? pairHtml(imgs[p.idx], imgs[p.idx + 1])
        : floatImg(imgs[p.idx], p.type)
    }
  })

  // Any images not yet placed go at the end (centered, no float)
  while (planIdx < plan.length) {
    const p = plan[planIdx++]
    html += p.type === 'pair'
      ? pairHtml(imgs[p.idx], imgs[p.idx + 1])
      : floatImg(imgs[p.idx], 'center')
  }

  return html + '<div style="clear:both"></div>'
}

// ─── component ──────────────────────────────────────────────────────────────

export default function NewsDetails() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [article, setArticle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sharing, setSharing] = useState(false)
  const [contentHtml, setContentHtml] = useState('')

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const data = await fetchNewsById(id)
      setArticle(data)
      if (data) {
        setContentHtml(distributeImages(data.content || '', data.images || []))
      }
      setLoading(false)
    }
    load()
  }, [id])

  if (loading) return <p className="p-8 text-center text-slate-500">Loading article…</p>
  if (!article) return <p className="p-8 text-center text-slate-500">Article not found.</p>

  return (
    <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6">

      {/* Category */}
      <span className="inline-block rounded-sm bg-[#D4AF37] px-3 py-0.5 text-xs font-bold uppercase tracking-widest text-[#0B1F3A]">
        {article.category}
      </span>

      {/* Title */}
      <h1 className="mt-4 font-serif text-3xl font-black leading-tight text-[#0B1F3A] sm:text-5xl">
        {article.title}
      </h1>

      {/* Date */}
      <p className="mt-3 text-sm text-slate-500">{formatDate(article.createdAt)}</p>

      {/* Divider */}
      <div className="mt-4 h-px bg-[#D4AF37]" />

      {/* Article body — images distributed inside via dangerouslySetInnerHTML */}
      <div
        className="article-body mt-6"
        dangerouslySetInnerHTML={{ __html: contentHtml }}
      />

      {/* Actions */}
      {(article.pngUrl) && (
        <div className="mt-10 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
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
      <div className="mt-10 border-t border-slate-200 pt-6">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm font-semibold text-[#0B1F3A] transition-colors hover:text-[#D4AF37]"
        >
          <FiArrowLeft /> Back to articles
        </button>
      </div>
    </article>
  )
}
