import { NavLink, useNavigate } from 'react-router-dom'
import { FiSearch } from 'react-icons/fi'
import { CATEGORIES } from '../../utils/constants'

export default function Navbar() {
  const navigate = useNavigate()

  const handleSearch = (event) => {
    event.preventDefault()
    const value = new FormData(event.currentTarget).get('search')?.trim()
    if (value) navigate(`/search?q=${encodeURIComponent(value)}`)
  }

  return (
    <nav className="border-b border-[#D4AF37]/50 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-4 py-2 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:gap-4 lg:px-8 lg:py-3">
        <div className="flex flex-wrap gap-3 text-sm font-semibold uppercase text-[#0B1F3A]">
          <NavLink to="/" className="hover:text-[#D4AF37]">
            Home
          </NavLink>
          {CATEGORIES.slice(0, 6).map((category) => (
            <NavLink key={category} to={`/category/${category}`} className="hover:text-[#D4AF37]">
              {category}
            </NavLink>
          ))}
        </div>
        <form onSubmit={handleSearch} className="flex w-full max-w-sm items-center gap-2 lg:w-80">
          <input
            name="search"
            className="h-10 flex-1 border border-slate-300 px-3 text-sm outline-none focus:border-[#D4AF37]"
            placeholder="Search by title"
          />
          <button className="flex h-10 w-10 items-center justify-center bg-[#0B1F3A] text-white" type="submit">
            <FiSearch />
          </button>
        </form>
        {/* Admin entry point removed from the public nav per design — the
            /admin/login route still works, it's just no longer linked here.
            If admins need in-app discovery, consider a small link in the
            footer instead of the main nav. */}
      </div>
    </nav>
  )
}
