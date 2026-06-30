import { useEffect } from 'react'
import { FiArchive, FiCheckCircle, FiFileText } from 'react-icons/fi'
import DashboardCard from '../../components/admin/DashboardCard'
import { useNews } from '../../hooks/useNews'

export default function Dashboard() {
  const { news, loadNews, loading } = useNews()

  useEffect(() => {
    loadNews()
  }, [loadNews])

  const published = news.filter((item) => item.status === 'published').length
  const drafts = news.filter((item) => item.status === 'draft').length

  return (
    <section>
      <div className="mb-6">
        <p className="text-sm font-bold uppercase text-[#D4AF37]">Admin Dashboard</p>
        <h1 className="font-serif text-4xl font-black text-[#0B1F3A]">Publication Overview</h1>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <DashboardCard title="Total news" value={loading ? '...' : news.length} icon={FiArchive} />
        <DashboardCard title="Published news" value={published} icon={FiCheckCircle} />
        <DashboardCard title="Draft news" value={drafts} icon={FiFileText} />
      </div>
    </section>
  )
}
