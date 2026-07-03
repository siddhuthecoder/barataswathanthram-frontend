import { Link } from 'react-router-dom'
import { FiCalendar } from 'react-icons/fi'
import { formatDate } from '../../utils/formatDate'

export default function NewsCard({ article, featured = false, compact = false }) {
  const image = !compact && article.images?.[0]

  /* ── Compact (Most Read sidebar) ─────────────────────────────────── */
  if (compact) {
    return (
      <Link to={`/news/${article._id}`} className="group block">
        <p className="text-xs font-bold uppercase text-[#FD5001]">{article.category}</p>
        <h2 className="mt-1 font-serif text-sm font-bold leading-snug text-[#041F4E] line-clamp-2 group-hover:text-[#D4AF37]">
          {article.title}
        </h2>
        <p className="mt-1 flex items-center gap-1 text-[11px] text-slate-400">
          <FiCalendar size={10} /> {formatDate(article.createdAt)}
        </p>
      </Link>
    )
  }

  /* ── Featured (lead story) — text overlaid on image ─────────────── */
  if (featured) {
    return (
      <article className="overflow-hidden rounded-sm border border-slate-200">
        <Link to={`/news/${article._id}`} className="relative block">
          {image
            ? <img className="h-64 w-full object-cover sm:h-80" src={image} alt={article.title} />
            : <div className="h-64 w-full bg-[#041F4E] sm:h-80" />
          }
          {/* Dark gradient from bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          {/* Overlaid content */}
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <span className="mb-2 inline-block bg-[#FD5001] px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-white">
              {article.category}
            </span>
            <h2 className="font-serif text-xl font-black leading-snug text-white sm:text-2xl">
              {article.title}
            </h2>
            <p className="mt-2 flex items-center gap-1.5 text-[11px] text-white/70">
              <FiCalendar size={11} /> {formatDate(article.createdAt)}
            </p>
          </div>
        </Link>
      </article>
    )
  }

  /* ── Default card ─────────────────────────────────────────────────── */
  return (
    <article className="overflow-hidden rounded-sm border border-slate-200 bg-white">
      {image ? (
        <Link to={`/news/${article._id}`} className="relative block">
          <img className="h-52 w-full object-cover" src={image} alt={article.title} />
          {/* Category badge — overlaid on image bottom-left */}
          <span className="absolute bottom-0 left-0 bg-[#041F4E]/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white">
            {article.category}
          </span>
        </Link>
      ) : (
        <p className="px-4 pt-4 text-xs font-bold uppercase text-[#FD5001]">{article.category}</p>
      )}
      <div className="px-3 pb-3 pt-2.5">
        <Link to={`/news/${article._id}`}>
          <h2 className="line-clamp-2 font-serif text-[17px] font-black leading-snug text-[#041F4E] hover:text-[#D4AF37]">
            {article.title}
          </h2>
        </Link>
        <p className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-400">
          <FiCalendar size={11} /> {formatDate(article.createdAt)}
        </p>
      </div>
    </article>
  )
}
