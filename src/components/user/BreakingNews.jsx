import { Link } from 'react-router-dom'

export default function BreakingNews({ items = [] }) {
  if (!items.length) return null

  return (
    <div className="mb-8 flex flex-col gap-2 bg-[#0B1F3A] p-3 text-white sm:flex-row sm:items-center">
      <span className="shrink-0 bg-[#D4AF37] px-3 py-1 text-xs font-black uppercase text-[#0B1F3A]">
        Trending
      </span>
      <div className="flex flex-wrap gap-x-5 gap-y-1 text-sm">
        {items.slice(0, 4).map((item) => (
          <Link key={item._id} to={`/news/${item._id}`} className="hover:text-[#D4AF37]">
            {item.title}
          </Link>
        ))}
      </div>
    </div>
  )
}
