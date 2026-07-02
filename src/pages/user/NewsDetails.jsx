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
 * Weaves image tags into the article HTML using a string-slice approach.
 *
 * WHY NOT DOMParser: doc.body.children only returns Element nodes, so text
 * nodes sitting between inline elements (e.g. "<b>bold</b> plain <em>em</em>")
 * are silently dropped.  The string-slice approach keeps 100 % of the original
 * HTML intact and simply finds paragraph boundaries as character offsets.
 *
 * HOW IT WORKS:
 *  1. Scan the raw HTML for closing block tags (</p>, </div>, </h2> …).
 *  2. Pick one offset per image, spread evenly through the document.
 *  3. Slice the original HTML and insert <img> elements at those offsets.
 *     Images are inserted AFTER a closing tag so the float is active when the
 *     *next* paragraph starts — that paragraph's text wraps around the image.
 *  4. For content with no block structure (single-line inline HTML, plain text)
 *     images are appended below so nothing is lost.
 */
function distributeImages(htmlContent, images) {
  if (!images || images.length === 0) return htmlContent || ''

  const imgs = shuffleArr(images.filter(Boolean))
  if (!imgs.length) return htmlContent || ''

  const content = (htmlContent || '').trim()

  // No text at all — show images in pairs or centred
  if (!content) {
    let html = ''
    for (let i = 0; i < imgs.length;) {
      if (i + 1 < imgs.length) { html += pairHtml(imgs[i], imgs[i + 1]); i += 2 }
      else { html += floatImg(imgs[i], 'center'); i++ }
    }
    return html
  }

  // Locate every closing block tag in the HTML string.
  // The character offset is positioned AFTER the `>` so that the image is
  // inserted between two paragraphs, not inside one.
  const closeTagRe = /<\/(?:p|div|h[1-6]|li|blockquote|ul|ol)>/gi
  const insertPoints = []
  let m
  while ((m = closeTagRe.exec(content)) !== null) {
    insertPoints.push(m.index + m[0].length)
  }

  // No block structure — plain text or all-inline content.
  // Preserve every character; append images below.
  if (!insertPoints.length) {
    let html = content
    let lastSide = ''
    imgs.forEach(url => {
      const r = Math.random()
      const side = r < 0.18 ? 'center'
        : lastSide === 'left' ? 'right'
        : lastSide === 'right' ? 'left'
        : r < 0.6 ? 'left' : 'right'
      html += floatImg(url, side)
      lastSide = side
    })
    return html + '<div style="clear:both"></div>'
  }

  // Exclude the last insert point so there is always at least one paragraph
  // AFTER the last image for the float to wrap against.
  const pts = insertPoints.length > 1 ? insertPoints.slice(0, -1) : insertPoints

  // Assign each image an insert point; build an ordered list of insertions.
  let lastSide = ''
  const insertions = []
  let i = 0
  while (i < imgs.length) {
    const r = Math.random()
    const j = insertions.length   // number of decisions made so far

    // ~20 % chance of a side-by-side pair when a next image is available
    if (i + 1 < imgs.length && r < 0.20) {
      const ptIdx = Math.min(Math.floor(((j + 1) / (imgs.length + 1)) * pts.length), pts.length - 1)
      insertions.push({ pos: pts[ptIdx], imgHtml: pairHtml(imgs[i], imgs[i + 1]) })
      lastSide = 'pair'
      i += 2
    } else {
      const side = r < 0.18 ? 'center'
        : lastSide === 'left' || lastSide === 'pair' ? 'right'
        : lastSide === 'right' ? 'left'
        : r < 0.6 ? 'left' : 'right'
      const ptIdx = Math.min(Math.floor(((j + 1) / (imgs.length + 1)) * pts.length), pts.length - 1)
      insertions.push({ pos: pts[ptIdx], imgHtml: floatImg(imgs[i], side) })
      lastSide = side
      i++
    }
  }

  // Sort by position so we slice left-to-right
  insertions.sort((a, b) => a.pos - b.pos)

  // Build the final string
  let result = ''
  let cursor = 0
  insertions.forEach(({ pos, imgHtml }) => {
    result += content.slice(cursor, pos) + imgHtml
    cursor = pos
  })
  result += content.slice(cursor) + '<div style="clear:both"></div>'
  return result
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
