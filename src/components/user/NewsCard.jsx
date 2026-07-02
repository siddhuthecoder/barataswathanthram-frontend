import { Link } from 'react-router-dom'
import { formatDate } from '../../utils/formatDate'

export default function NewsCard({ article, featured = false, compact = false }) {
  const image = !compact && article.images?.[0]

  return (
    <article
      className={
        featured
          ? 'news-card-shadow grid gap-5 bg-white p-5 md:grid-cols-2'
          : compact
            ? ''
            : 'news-card-shadow bg-white p-4'
      }
    >
      {image && (
        <Link to={`/news/${article._id}`}>
          <img className="h-56 w-full object-cover" src={image} alt={article.title} />
        </Link>
      )}
      <div>
        <p className="text-xs font-bold uppercase text-[#D4AF37]">{article.category}</p>
        <Link to={`/news/${article._id}`}>
          <h2
            className={`${featured ? 'text-3xl' : 'text-xl'} mt-2 font-serif font-black leading-tight text-[#0B1F3A] hover:text-[#D4AF37]`}
          >
            {article.title}
          </h2>
        </Link>
        <p className="mt-2 text-sm text-slate-500">{formatDate(article.createdAt)}</p>
        <p className={`mt-3 text-slate-700 ${compact ? 'line-clamp-2' : ''}`}>{article.description}</p>
      </div>
    </article>
  )
}
