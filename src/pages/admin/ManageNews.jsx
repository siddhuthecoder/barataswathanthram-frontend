import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { FiDownload, FiEdit3, FiShare2, FiTrash2 } from 'react-icons/fi'
import { useNews } from '../../hooks/useNews'
import { deleteNews, updateNews } from '../../services/newsService'
import { formatDate } from '../../utils/formatDate'
import { downloadFile } from '../../utils/download'
import ShareModal from '../../components/common/ShareModal'

export default function ManageNews() {
  const { news, loadNews, loading } = useNews()
  const [sharingItem, setSharingItem] = useState(null)

  useEffect(() => {
    loadNews()
  }, [loadNews])

  const handleDelete = async (id) => {
    await deleteNews(id)
    toast.success('News deleted')
    loadNews()
  }

  const handleEdit = async (item) => {
    const title = window.prompt('Edit title', item.title)
    if (!title) return

    const data = new FormData()
    data.append('title', title)
    data.append('category', item.category)
    data.append('description', item.description)
    data.append('content', item.content)
    data.append('status', item.status)

    await updateNews(item._id, data)
    toast.success('News updated')
    loadNews()
  }

  return (
    <section>
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-sm font-bold uppercase text-[#D4AF37]">Admin</p>
          <h1 className="font-serif text-4xl font-black text-[#0B1F3A]">Manage News</h1>
        </div>
        <Link to="/admin/add-news" className="btn-gold">
          Add News
        </Link>
      </div>
      <div className="overflow-x-auto bg-white shadow-sm">
        <table className="w-full min-w-[820px] text-left text-sm">
          <thead className="bg-[#0B1F3A] text-white">
            <tr>
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Status</th>
              <th className="p-4">Date</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr><td className="p-4" colSpan="5">Loading...</td></tr>
            ) : (
              news.map((item) => (
                <tr key={item._id} className="border-b border-slate-200">
                  <td className="p-4 font-semibold text-[#0B1F3A]">{item.title}</td>
                  <td className="p-4">{item.category}</td>
                  <td className="p-4 capitalize">{item.status}</td>
                  <td className="p-4">{formatDate(item.createdAt)}</td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <Link className="icon-btn" to={`/news/${item._id}`} title="View article"><FiDownload /></Link>
                      <button className="icon-btn" onClick={() => handleEdit(item)} type="button" title="Edit"><FiEdit3 /></button>
                      {item.pdfUrl && (
                        <button className="icon-btn" onClick={() => downloadFile(item.pdfUrl, `${item.title}.pdf`)} type="button" title="Download PDF">
                          <FiDownload />
                        </button>
                      )}
                      {item.pngUrl && (
                        <button className="icon-btn" onClick={() => downloadFile(item.pngUrl, `${item.title}.png`)} type="button" title="Download PNG">
                          <FiDownload />
                        </button>
                      )}
                      {(item.pngUrl || item.pdfUrl) && (
                        <button className="icon-btn" onClick={() => setSharingItem(item)} type="button" title="Share">
                          <FiShare2 />
                        </button>
                      )}
                      <button className="icon-btn-danger" onClick={() => handleDelete(item._id)} type="button" title="Delete">
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {sharingItem && <ShareModal news={sharingItem} onClose={() => setSharingItem(null)} />}
    </section>
  )
}
