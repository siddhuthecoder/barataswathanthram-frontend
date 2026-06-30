import { NavLink, useNavigate } from 'react-router-dom'
import { FiEdit3, FiGrid, FiLogOut, FiPlusCircle } from 'react-icons/fi'
import { useAuth } from '../../hooks/useAuth'

const links = [
  { to: '/admin/dashboard', label: 'Dashboard', icon: FiGrid },
  { to: '/admin/add-news', label: 'Add News', icon: FiPlusCircle },
  { to: '/admin/manage-news', label: 'Manage News', icon: FiEdit3 },
]

export default function Sidebar() {
  const { logout, user } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin/login')
  }

  return (
    <aside className="bg-[#0B1F3A] p-4 text-white lg:min-h-screen lg:w-72">
      <div className="mb-8">
        <h1 className="font-serif text-2xl font-black text-[#D4AF37]">Bharata Swathanthram</h1>
        <p className="mt-1 text-xs text-slate-300">{user?.email}</p>
      </div>
      <nav className="flex gap-2 overflow-x-auto lg:flex-col">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 text-sm font-semibold ${
                isActive ? 'bg-[#D4AF37] text-[#0B1F3A]' : 'text-white hover:bg-white/10'
              }`
            }
          >
            <Icon />
            {label}
          </NavLink>
        ))}
      </nav>
      <button
        type="button"
        onClick={handleLogout}
        className="mt-6 flex w-full items-center gap-3 px-4 py-3 text-sm font-semibold text-white hover:bg-white/10"
      >
        <FiLogOut />
        Logout
      </button>
    </aside>
  )
}
