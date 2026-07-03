import { useEffect } from 'react'
import { useParams } from 'react-router-dom'
import NewsCard from '../../components/user/NewsCard'
import { NewsCardSkeleton } from '../../components/common/Skeletons'
import { useNews } from '../../hooks/useNews'

export default function Category() {
  const { name } = useParams()
  const { news, loadNews, loading } = useNews()

  useEffect(() => {
    loadNews({ category: name, status: 'published' })
  }, [loadNews, name])

  return (
    <section>
      <p className="text-sm font-bold uppercase text-[#D4AF37]">Category</p>
      <h1 className="mb-3 font-serif text-4xl font-black text-[#0B1F3A]">{name}</h1>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {loading
          ? [...Array(6)].map((_, i) => <NewsCardSkeleton key={i} />)
          : news.map((article) => <NewsCard key={article._id} article={article} />)
        }
      </div>
      {!loading && news.length === 0 && <p>No news found in this category.</p>}
    </section>
  )
}
