import { Link } from 'react-router-dom'

export default function CategoryCard({ category, count = 0 }) {
  return (
    <Link
      to={`/category/${category}`}
      className="flex items-center justify-between border border-slate-200 bg-white p-4 font-semibold text-[#0B1F3A] hover:border-[#D4AF37]"
    >
      <span>{category}</span>
      <span className="text-sm text-[#D4AF37]">{count}</span>
    </Link>
  )
}
