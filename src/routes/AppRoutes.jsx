import { Navigate, Route, Routes } from 'react-router-dom'
import AdminLayout from '../layouts/AdminLayout'
import UserLayout from '../layouts/UserLayout'
import AddNews from '../pages/admin/AddNews'
import Dashboard from '../pages/admin/Dashboard'
import Login from '../pages/admin/Login'
import ManageNews from '../pages/admin/ManageNews'
import Category from '../pages/user/Category'
import Home from '../pages/user/Home'
import NewsDetails from '../pages/user/NewsDetails'
import Search from '../pages/user/Search'
import { useAuth } from '../hooks/useAuth'

function ProtectedRoute({ children }) {
  const { isAuthenticated } = useAuth()
  return isAuthenticated ? children : <Navigate to="/admin/login" replace />
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route element={<UserLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/news/:id" element={<NewsDetails />} />
        <Route path="/category/:name" element={<Category />} />
        <Route path="/search" element={<Search />} />
      </Route>

      <Route path="/admin/login" element={<Login />} />
      <Route
        element={
          <ProtectedRoute>
            <AdminLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/admin/dashboard" element={<Dashboard />} />
        <Route path="/admin/add-news" element={<AddNews />} />
        <Route path="/admin/manage-news" element={<ManageNews />} />
      </Route>
    </Routes>
  )
}
