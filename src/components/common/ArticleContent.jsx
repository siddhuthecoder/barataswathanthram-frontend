import { useMemo } from 'react'

// ─── Image distribution ──────────────────────────────────────────────────────
// Parameters mirror imageService.js so the visual result is identical to
// the newspaper PNG content section.

const IMG_MAX_H = 220   // matches buildPngHtml imgMaxH

function shuffleArr(arr) {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

function floatImg(url, side) {
  const base = `width:auto;height:auto;object-fit:contain;max-height:${IMG_MAX_H}px;`
  if (side === 'center') {
    return (
      `<img src="${url}" alt="" class="acl-img-float" ` +
      `style="${base}display:block;max-width:65%;margin:18px auto 16px;clear:both;" />`
    )
  }
  const mr = side === 'left' ? '20px' : '0'
  const ml = side === 'left' ? '0' : '20px'
  return (
    `<img src="${url}" alt="" class="acl-img-float" ` +
    `style="${base}float:${side};max-width:40%;margin:4px ${mr} 16px ${ml};display:block;" />`
  )
}

function pairHtml(url1, url2) {
  const s = `width:auto;height:auto;object-fit:contain;max-height:${IMG_MAX_H}px;max-width:48%;display:block;`
  return (
    `<div class="acl-img-pair">` +
    `<img src="${url1}" alt="" style="${s}" />` +
    `<img src="${url2}" alt="" style="${s}" />` +
    `</div>`
  )
}

/**
 * Weaves images into the article HTML using a string-slice approach.
 *
 * Images are inserted AFTER closing block tags (</p>, </div>, …) so the
 * following paragraph's text wraps around the floated image — pure CSS
 * document flow, no absolute positioning, no overlaps possible.
 *
 * The original HTML is never parsed or mutated; every character is
 * preserved including text nodes between inline elements.
 */
function distributeImages(htmlContent, images) {
  if (!images || images.length === 0) return htmlContent || ''

  const imgs = shuffleArr(images.filter(Boolean))
  if (!imgs.length) return htmlContent || ''

  const content = (htmlContent || '').trim()

  // No text — show images as pairs or centred stacks
  if (!content) {
    let html = ''
    for (let i = 0; i < imgs.length;) {
      if (i + 1 < imgs.length) { html += pairHtml(imgs[i], imgs[i + 1]); i += 2 }
      else { html += floatImg(imgs[i], 'center'); i++ }
    }
    return html
  }

  // Find character offsets immediately after every closing block tag.
  // Inserting an image here means it sits *between* two block elements so the
  // next paragraph's text flows around the float.
  const closeTagRe = /<\/(?:p|div|h[1-6]|li|blockquote|ul|ol)>/gi
  const insertPoints = []
  let m
  while ((m = closeTagRe.exec(content)) !== null) {
    insertPoints.push(m.index + m[0].length)
  }

  // No block structure (all-inline or plain text) — preserve content exactly;
  // append images below where they cannot overlap anything.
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

  // Keep at least one insert point AFTER the last image so there is always
  // some text for the float to wrap against.
  const pts = insertPoints.length > 1 ? insertPoints.slice(0, -1) : insertPoints

  // Assign each image an insert point spread evenly through the article.
  let lastSide = ''
  const insertions = []
  let i = 0
  while (i < imgs.length) {
    const r = Math.random()
    const j = insertions.length   // decisions made so far

    if (i + 1 < imgs.length && r < 0.25) {
      // ~25 % chance of a side-by-side pair (matches imageService.js)
      const ptIdx = Math.min(Math.floor(((j + 1) / (imgs.length + 1)) * pts.length), pts.length - 1)
      insertions.push({ pos: pts[ptIdx], imgHtml: pairHtml(imgs[i], imgs[i + 1]) })
      lastSide = 'pair'
      i += 2
    } else {
      const side = r < 0.20 ? 'center'
        : lastSide === 'left' || lastSide === 'pair' ? 'right'
        : lastSide === 'right' ? 'left'
        : r < 0.6 ? 'left' : 'right'
      const ptIdx = Math.min(Math.floor(((j + 1) / (imgs.length + 1)) * pts.length), pts.length - 1)
      insertions.push({ pos: pts[ptIdx], imgHtml: floatImg(imgs[i], side) })
      lastSide = side
      i++
    }
  }

  // Process insertions left-to-right through the HTML string
  insertions.sort((a, b) => a.pos - b.pos)

  let result = ''
  let cursor = 0
  insertions.forEach(({ pos, imgHtml }) => {
    result += content.slice(cursor, pos) + imgHtml
    cursor = pos
  })
  result += content.slice(cursor) + '<div style="clear:both"></div>'
  return result
}

// ─── Component ───────────────────────────────────────────────────────────────

/**
 * Renders the newspaper content section — category, dateline, title, and
 * article body with images distributed naturally via CSS floats.
 *
 * Styled to match the newspaper PNG template exactly (imageService.js).
 * Use this anywhere article content needs to be shown; pass the raw article
 * object and the component handles layout and image placement.
 *
 * Excludes newspaper-specific chrome (header image, footer, advertisements).
 */
export default function ArticleContent({ article }) {
  // distributeImages randomises image order — useMemo ensures it runs once
  // per article load, not on every re-render caused by unrelated parent state.
  const contentHtml = useMemo(
    () => distributeImages(article.content || '', article.images || []),
    // article.content is a string (primitive equality); article.images changes
    // reference only when a new article is fetched, so this is stable.
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [article._id]
  )

  const dateStr = new Date(article.createdAt || Date.now()).toLocaleDateString('en-IN', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  })

  return (
    <div className="acl-wrapper">
      {/* Dateline bar — matches .dateline in imageService.js */}
      <div className="acl-dateline">{dateStr}</div>

      <div className="acl-main">
        {/* Category — matches .meta */}
        <div className="acl-meta">{article.category}</div>

        {/* Title — matches h2.title */}
        <h2 className="acl-title">{article.title}</h2>

        {/* Content with images woven in — matches .content */}
        <div
          className="acl-content"
          dangerouslySetInnerHTML={{ __html: contentHtml }}
        />
      </div>
    </div>
  )
}
