import { useEffect, useMemo } from 'react'
import BreakingNews from '../../components/user/BreakingNews'
import CategoryCard from '../../components/user/CategoryCard'
import NewsCard from '../../components/user/NewsCard'
import { useNews } from '../../hooks/useNews'
import { CATEGORIES } from '../../utils/constants'

export default function Home() {
  const { news, loadNews, loading } = useNews()

  useEffect(() => {
    loadNews({ status: 'published' })
  }, [loadNews])

  const categoryCounts = useMemo(
    () =>
      CATEGORIES.reduce((acc, category) => {
        acc[category] = news.filter((item) => item.category === category).length
        return acc
      }, {}),
    [news],
  )

  const [lead, ...latest] = news

  return (
    <section>
      <BreakingNews items={news.slice(0, 5)} />
      {loading && <p className="text-slate-600">Loading latest news...</p>}
      {!loading && lead && <NewsCard article={lead} featured />}
      <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
        <div>
          <h2 className="section-title">Latest News</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {latest.map((article) => (
              <NewsCard key={article._id} article={article} />
            ))}
          </div>
        </div>
        <aside>
          <h2 className="section-title">Categories</h2>
          <div className="grid gap-3">
            {CATEGORIES.map((category) => (
              <CategoryCard key={category} category={category} count={categoryCounts[category]} />
            ))}
          </div>
          <h2 className="section-title mt-8">Trending News</h2>
          <div className="space-y-4">
            {news.slice(0, 4).map((article) => (
              <NewsCard key={article._id} article={article} />
            ))}
          </div>
        </aside>
      </div>
    </section>
  )
}
