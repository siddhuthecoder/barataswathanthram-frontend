import './design-system.css'

export { default as Header } from './components/common/Header'
export { default as Navbar } from './components/common/Navbar'
export { default as Footer } from './components/common/Footer'
export { default as ShareModal } from './components/common/ShareModal'
export { default as ArticleContent } from './components/common/ArticleContent'
export { default as NewsCard } from './components/user/NewsCard'
export { default as CategoryCard } from './components/user/CategoryCard'
export { default as BreakingNews } from './components/user/BreakingNews'
export { default as Sidebar } from './components/admin/Sidebar'
export { default as DashboardCard } from './components/admin/DashboardCard'
export { default as NewsForm } from './components/admin/NewsForm'

// Exported so cfg.provider can reference AuthContext.Provider and MemoryRouter
export { AuthContext } from './context/AuthContext'
export { MemoryRouter } from 'react-router-dom'
