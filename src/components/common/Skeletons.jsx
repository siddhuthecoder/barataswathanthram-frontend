const S = ({ className = '' }) => <div className={`skeleton ${className}`} />

/* ── NewsCard skeleton (default) ──────────────────────────────────────── */
export function NewsCardSkeleton() {
  return (
    <div className="news-card-shadow bg-white p-4">
      <S className="mb-4 h-56 w-full" />
      <S className="mb-2 h-3 w-20" />
      <S className="mb-1 h-5 w-full" />
      <S className="mb-3 h-5 w-4/5" />
      <S className="mb-3 h-3 w-24" />
      <S className="mb-1 h-4 w-full" />
      <S className="h-4 w-3/4" />
    </div>
  )
}

/* ── Featured (lead story) skeleton ──────────────────────────────────── */
export function FeaturedCardSkeleton() {
  return (
    <div className="news-card-shadow grid gap-5 bg-white p-5 md:grid-cols-2">
      <S className="h-64 w-full" />
      <div className="flex flex-col justify-center gap-3">
        <S className="h-3 w-20" />
        <S className="h-7 w-full" />
        <S className="h-7 w-5/6" />
        <S className="h-7 w-4/6" />
        <S className="h-3 w-24" />
        <S className="h-4 w-full" />
        <S className="h-4 w-full" />
        <S className="h-4 w-3/4" />
      </div>
    </div>
  )
}

/* ── Most Read sidebar item skeleton ─────────────────────────────────── */
export function MostReadSkeleton() {
  return (
    <div className="flex items-start gap-3.5 border-b border-slate-100 py-4 last:border-b-0">
      <S className="h-8 w-8 shrink-0" />
      <div className="flex-1 space-y-2">
        <S className="h-4 w-full" />
        <S className="h-4 w-3/4" />
        <S className="h-3 w-20" />
      </div>
    </div>
  )
}

/* ── Article detail skeleton ──────────────────────────────────────────── */
export function ArticleSkeleton() {
  return (
    <div className="acl-main">
      <S className="mb-3 h-3 w-24" />
      <S className="mb-2 h-8 w-full" />
      <S className="mb-2 h-8 w-5/6" />
      <S className="mb-4 h-3 w-32" />
      <div className="mb-6 h-px bg-[#D4AF37]" />
      <S className="mb-6 h-72 w-full" />
      {[...Array(6)].map((_, i) => (
        <S key={i} className={`mb-3 h-4 ${i % 5 === 4 ? 'w-2/3' : 'w-full'}`} />
      ))}
    </div>
  )
}

/* ── Admin table row skeleton ─────────────────────────────────────────── */
export function TableRowSkeleton({ cols = 6 }) {
  return (
    <tr className="border-b border-slate-200">
      {[...Array(cols)].map((_, i) => (
        <td key={i} className="p-4">
          <S className={`h-4 ${i === 0 ? 'w-40' : 'w-20'}`} />
        </td>
      ))}
    </tr>
  )
}

/* ── Dashboard card skeleton ──────────────────────────────────────────── */
export function DashboardCardSkeleton() {
  return (
    <div className="flex items-center gap-4 bg-white p-6 shadow-sm">
      <S className="h-12 w-12 rounded-full" />
      <div className="flex-1 space-y-2">
        <S className="h-3 w-24" />
        <S className="h-7 w-16" />
      </div>
    </div>
  )
}
