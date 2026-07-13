import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'
import { Link } from 'react-router-dom'
import { FiDownload, FiEdit3, FiShare2, FiTrash2, FiX } from 'react-icons/fi'
import { useNews } from '../../hooks/useNews'
import { deleteNews, updateNews } from '../../services/newsService'
import { formatDate } from '../../utils/formatDate'
import { downloadFile } from '../../utils/download'
import ShareModal from '../../components/common/ShareModal'
import { TableRowSkeleton } from '../../components/common/Skeletons'

export default function ManageNews() {
  const { news, loadNews, loading } = useNews()
  const [sharingItem, setSharingItem] = useState(null)
  const [selectMode, setSelectMode] = useState(false)
  const [selectedIds, setSelectedIds] = useState([])
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    loadNews()
  }, [loadNews])

  // Drop any selected ids that no longer exist in the list (e.g. after reload)
  useEffect(() => {
    setSelectedIds((prev) => prev.filter((id) => news.some((item) => item._id === id)))
  }, [news])

  const allSelected = news.length > 0 && selectedIds.length === news.length

  const enterSelectMode = () => setSelectMode(true)

  const cancelSelectMode = () => {
    setSelectMode(false)
    setSelectedIds([])
  }

  const toggleSelectAll = () => {
    setSelectedIds(allSelected ? [] : news.map((item) => item._id))
  }

  const toggleSelect = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((sid) => sid !== id) : [...prev, id]
    )
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this article? This cannot be undone.')) return
    await deleteNews(id)
    toast.success('News deleted')
    loadNews()
  }

  const handleDeleteSelected = async () => {
    if (selectedIds.length === 0) return
    if (!window.confirm(`Delete ${selectedIds.length} selected article(s)? This cannot be undone.`)) return

    setDeleting(true)
    try {
      const results = await Promise.allSettled(selectedIds.map((id) => deleteNews(id)))
      const failed = results.filter((r) => r.status === 'rejected').length
      const succeeded = results.length - failed

      if (succeeded > 0) toast.success(`${succeeded} article(s) deleted`)
      if (failed > 0) toast.error(`${failed} article(s) failed to delete`)

      setSelectMode(false)
      setSelectedIds([])
      loadNews()
    } finally {
      setDeleting(false)
    }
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
        <div className="flex flex-wrap gap-2">
          {selectMode ? (
            <>
              <button
                className="icon-btn-danger flex items-center gap-2 px-4 disabled:opacity-50"
                onClick={handleDeleteSelected}
                type="button"
                disabled={deleting || selectedIds.length === 0}
              >
                <FiTrash2 /> Delete Selected ({selectedIds.length})
              </button>
              <button
                className="btn-secondary flex items-center gap-2"
                onClick={cancelSelectMode}
                type="button"
                disabled={deleting}
              >
                <FiX /> Cancel
              </button>
            </>
          ) : (
            <button className="btn-secondary flex items-center gap-2" onClick={enterSelectMode} type="button">
              <FiTrash2 /> Delete Multiple
            </button>
          )}
          <Link to="/admin/add-news" className="btn-gold">
            Add News
          </Link>
        </div>
      </div>
      <div className="overflow-x-auto bg-white shadow-sm">
        <table className="w-full min-w-[900px] text-left text-sm">
          <thead className="bg-[#0B1F3A] text-white">
            <tr>
              {selectMode && (
                <th className="w-10 p-4">
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={toggleSelectAll}
                    aria-label="Select all articles"
                  />
                </th>
              )}
              <th className="p-4">Title</th>
              <th className="p-4">Category</th>
              <th className="p-4">Status</th>
              <th className="p-4">Views</th>
              <th className="p-4">Date</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              [...Array(5)].map((_, i) => <TableRowSkeleton key={i} cols={selectMode ? 7 : 6} />)
            ) : (
              news.map((item) => (
                <tr key={item._id} className="border-b border-slate-200">
                  {selectMode && (
                    <td className="p-4">
                      <input
                        type="checkbox"
                        checked={selectedIds.includes(item._id)}
                        onChange={() => toggleSelect(item._id)}
                        aria-label={`Select ${item.title}`}
                      />
                    </td>
                  )}
                  <td className="p-4 font-semibold text-[#0B1F3A]">{item.title}</td>
                  <td className="p-4">{item.category}</td>
                  <td className="p-4 capitalize">{item.status}</td>
                  <td className="p-4 font-mono text-[#0B1F3A]">{(item.views ?? 0).toLocaleString()}</td>
                  <td className="p-4">{formatDate(item.createdAt)}</td>
                  <td className="p-4">
                    <div className="flex flex-wrap gap-2">
                      <Link className="icon-btn" to={`/news/${item._id}`} title="View article"><FiDownload /></Link>
                      <button className="icon-btn" onClick={() => handleEdit(item)} type="button" title="Edit"><FiEdit3 /></button>
                      {item.pngUrl && (
                        <button className="icon-btn" onClick={() => downloadFile(item.pngUrl, `${item.title}.png`)} type="button" title="Download PNG">
                          <FiDownload />
                        </button>
                      )}
                      {item.pngUrl && (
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
