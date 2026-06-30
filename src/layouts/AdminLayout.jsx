import { Outlet } from 'react-router-dom'
import Sidebar from '../components/admin/Sidebar'

export default function AdminLayout() {
  return (
    <div className="min-h-screen bg-slate-100 lg:flex">
      <Sidebar />
      <main className="min-h-screen flex-1 px-4 py-6 sm:px-6 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}
