import { useEffect, useMemo, useState } from 'react'
import CategoryCard from '../../components/user/CategoryCard'
import NewsCard from '../../components/user/NewsCard'
import { FeaturedCardSkeleton, MostReadSkeleton, NewsCardSkeleton } from '../../components/common/Skeletons'
import { useNews } from '../../hooks/useNews'
import { fetchMostRead } from '../../services/newsService'
import { CATEGORIES } from '../../utils/constants'

export default function Home() {
  const { news, loadNews, loading } = useNews()
  const [mostRead, setMostRead] = useState([])

  useEffect(() => {
    loadNews({ status: 'published' })
    fetchMostRead(5).then(setMostRead).catch(() => {})
  }, [loadNews])

  const categoryCounts = useMemo(
    () =>
      CATEGORIES.reduce((acc, category) => {
        acc[category] = news.filter((item) => item.category === category).length
        return acc
      }, {}),
    [news],
  )

  const lead = news[0]
  const latest = news.slice(1, 7)
  const more = news.slice(7, 13)

  return (
    <section>
      {loading ? (
        <>
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-[#FD5001]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#002FBB]">Top Story</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <FeaturedCardSkeleton />
        </>
      ) : lead && (
        <>
          <div className="mb-4 flex items-center gap-2">
            <span className="h-2.5 w-2.5 bg-[#FD5001]" />
            <span className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#002FBB]">Top Story</span>
            <span className="h-px flex-1 bg-slate-200" />
          </div>
          <NewsCard article={lead} featured />
        </>
      )}

      <div className="mt-12 grid gap-0 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-10">
        <div>
          <div className="mb-6 border-b border-[#002FBB] py-2 [border-top:3px_solid_#002FBB]">
            <h2 className="font-serif text-lg font-black uppercase tracking-[0.1em] text-[#002FBB]">Latest News</h2>
          </div>
          <div className="grid gap-y-4 sm:grid-cols-2 sm:gap-x-8">
            {loading
              ? [...Array(6)].map((_, i) => <NewsCardSkeleton key={i} />)
              : latest.map((article) => <NewsCard key={article._id} article={article} />)
            }
          </div>

          {(loading || more.length > 0) && (
            <>
              <div className="mb-6 mt-12 border-b border-[#002FBB] py-2 [border-top:3px_solid_#002FBB]">
                <h2 className="font-serif text-lg font-black uppercase tracking-[0.1em] text-[#002FBB]">
                  More Stories
                </h2>
              </div>
              <div className="grid gap-y-4 sm:grid-cols-2 sm:gap-x-8">
                {loading
                  ? [...Array(6)].map((_, i) => <NewsCardSkeleton key={i} />)
                  : more.map((article) => <NewsCard key={article._id} article={article} />)
                }
              </div>
            </>
          )}
        </div>

        <aside className="mt-10 border-t border-[#E2DDD0] pt-10 lg:mt-0 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
          <div className="lg:sticky lg:top-5">
            <div className="border border-slate-200">
              <div className="bg-[#0B1F3A] px-4 py-3.5">
                <h2 className="font-serif text-base font-black tracking-wide text-[#FD5001]">Most Read</h2>
              </div>
              <div className="px-4">
                {loading
                  ? [...Array(5)].map((_, i) => <MostReadSkeleton key={i} />)
                  : mostRead.map((article, i) => (
                  <div key={article._id} className="flex items-start gap-3.5 border-b border-slate-100 py-4 last:border-b-0">
                    <span className="font-serif text-2xl font-black leading-none text-[#FD5001]">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0 flex-1">
                      <NewsCard article={article} compact />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 border border-slate-200 p-4">
              <h2 className="mb-3 font-serif text-base font-black text-[#002FBB]">Sections</h2>
              <div className="grid gap-2">
                {CATEGORIES.map((category) => (
                  <CategoryCard key={category} category={category} count={categoryCounts[category]} />
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
