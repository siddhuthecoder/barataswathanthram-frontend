import { useState, useEffect, useRef } from 'react'
import { NavLink, useNavigate } from 'react-router-dom'
import { FiSearch, FiX, FiMenu } from 'react-icons/fi'
import { FaFacebook, FaTwitter, FaYoutube, FaInstagram } from 'react-icons/fa'
import { CATEGORIES } from '../../utils/constants'

const SOCIAL = [
  { icon: FaFacebook,  href: 'https://facebook.com',  label: 'Facebook'  },
  { icon: FaTwitter,   href: 'https://twitter.com',   label: 'Twitter'   },
  { icon: FaYoutube,   href: 'https://youtube.com',   label: 'YouTube'   },
  { icon: FaInstagram, href: 'https://instagram.com', label: 'Instagram' },
]

export default function Navbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const menuRef = useRef(null)

  // Close menu on outside click
  useEffect(() => {
    const handler = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    const value = new FormData(e.currentTarget).get('search')?.trim()
    if (value) {
      navigate(`/search?q=${encodeURIComponent(value)}`)
      setSearchOpen(false)
      setMenuOpen(false)
    }
  }

  return (
    <nav className="bg-[#041F4E]" ref={menuRef}>

      {/* ── Main bar ────────────────────────────────────────────────── */}
      <div className="mx-auto flex max-w-7xl items-center px-4 py-2 sm:px-6 lg:px-8">

        {/* Hamburger — mobile only */}
        <button
          className="mr-3 flex h-9 w-9 items-center justify-center text-white lg:hidden"
          onClick={() => { setMenuOpen((o) => !o); setSearchOpen(false) }}
          aria-label="Menu"
        >
          {menuOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>

        {/* Categories — desktop only */}
        <div className="hidden flex-wrap gap-3 text-sm font-semibold uppercase text-white lg:flex">
          <NavLink to="/" className="hover:text-[#D4AF37]">Home</NavLink>
          {CATEGORIES.slice(0, 6).map((cat) => (
            <NavLink key={cat} to={`/category/${cat}`} className="hover:text-[#D4AF37]">{cat}</NavLink>
          ))}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Search — desktop inline, mobile icon toggle */}
        <div className="flex items-center gap-2">
          {/* Desktop search bar */}
          <form onSubmit={handleSearch} className="hidden items-center gap-2 lg:flex">
            <input
              name="search"
              className="h-9 w-56 border border-white/20 bg-white/10 px-3 text-sm text-white outline-none placeholder:text-white/50 focus:border-[#D4AF37]"
              placeholder="Search by title"
            />
            <button className="flex h-9 w-9 items-center justify-center bg-[#D4AF37] text-[#0B1F3A]" type="submit">
              <FiSearch size={16} />
            </button>
          </form>

          {/* Mobile search icon */}
          <button
            className="flex h-9 w-9 items-center justify-center text-white lg:hidden"
            onClick={() => { setSearchOpen((o) => !o); setMenuOpen(false) }}
            aria-label="Search"
          >
            <FiSearch size={20} />
          </button>

          {/* Social icons */}
          <div className="ml-2 flex items-center gap-1">
            {SOCIAL.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="flex h-8 w-8 items-center justify-center text-white transition-colors hover:text-[#D4AF37]"
              >
                <Icon size={17} />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* ── Mobile search bar (expands below bar) ───────────────────── */}
      {searchOpen && (
        <div className="border-t border-white/10 px-4 py-2 lg:hidden">
          <form onSubmit={handleSearch} className="flex items-center gap-2">
            <input
              name="search"
              autoFocus
              className="h-9 flex-1 border border-white/20 bg-white/10 px-3 text-sm text-white outline-none placeholder:text-white/50 focus:border-[#D4AF37]"
              placeholder="Search by title"
            />
            <button className="flex h-9 w-9 items-center justify-center bg-[#D4AF37] text-[#0B1F3A]" type="submit">
              <FiSearch size={16} />
            </button>
          </form>
        </div>
      )}

      {/* ── Mobile category menu (drops down below bar) ─────────────── */}
      {menuOpen && (
        <div className="border-t border-white/10 px-4 py-3 lg:hidden">
          <div className="flex flex-col gap-1">
            <NavLink
              to="/"
              onClick={() => setMenuOpen(false)}
              className="py-2 text-sm font-semibold uppercase text-white hover:text-[#D4AF37]"
            >
              Home
            </NavLink>
            {CATEGORIES.map((cat) => (
              <NavLink
                key={cat}
                to={`/category/${cat}`}
                onClick={() => setMenuOpen(false)}
                className="border-t border-white/10 py-2 text-sm font-semibold uppercase text-white hover:text-[#D4AF37]"
              >
                {cat}
              </NavLink>
            ))}
          </div>
        </div>
      )}

    </nav>
  )
}
