import { createContext, useCallback, useMemo, useState } from 'react'
import toast from 'react-hot-toast'
import { fetchNews } from '../services/newsService'

export const NewsContext = createContext(null)

export function NewsProvider({ children }) {
  const [news, setNews] = useState([])
  const [loading, setLoading] = useState(false)

  const loadNews = useCallback(async (params = {}) => {
    setLoading(true)
    try {
      const data = await fetchNews(params)
      setNews(data)
      return data
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to fetch news')
      return []
    } finally {
      setLoading(false)
    }
  }, [])

  const value = useMemo(() => ({ news, loading, loadNews, setNews }), [news, loading, loadNews])

  return <NewsContext.Provider value={value}>{children}</NewsContext.Provider>
}
