import { Link } from 'react-router-dom'
import masthead from '../../assets/logos/masthead-logo.jpeg'
import { CATEGORIES } from '../../utils/constants'

export default function Footer() {
  return (
    <footer className="bg-[#0B1F3A] text-white">
      <div className="h-1.5 bg-[#FD5001]" />

      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-12 sm:px-6 md:grid-cols-[1.2fr_1fr_1fr] lg:px-8">
        <div>
          <div className="inline-block bg-white p-3">
            <img src={masthead} alt="Bharata Swathanthram" className="h-16 w-auto sm:h-20" />
          </div>
          <p className="mt-4 max-w-[32ch] text-sm leading-relaxed text-white">
            Independent Telugu daily covering news, views and public-interest reporting.
          </p>
        </div>

        <div>
          <h2 className="mb-4 font-serif text-base font-black tracking-wide text-[#FD5001]">Sections</h2>
          <div className="flex flex-col gap-2.5">
            {CATEGORIES.slice(0, 6).map((category) => (
              <Link key={category} to={`/category/${category}`} className="text-sm text-white hover:text-[#FD5001]">
                {category}
              </Link>
            ))}
          </div>
        </div>

        <div>
          <h2 className="mb-4 font-serif text-base font-black tracking-wide text-[#FD5001]">Contact</h2>
          <div className="flex flex-col gap-3 text-sm">
            <a href="tel:+919000490846" className="flex items-center gap-2.5 text-white hover:text-[#FD5001]">
              <span className="text-[#FD5001]">☎</span> +91 90004 90846
            </a>
            <a
              href="mailto:sarath2137@gmail.com"
              className="flex items-center gap-2.5 break-all text-white hover:text-[#FD5001]"
            >
              <span className="text-[#FD5001]">✉</span> sarath2137@gmail.com
            </a>
            <div className="flex items-center gap-2.5">
              <span className="text-[#FD5001]">📍</span> Srikakulam, Andhra Pradesh
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-4 text-center text-xs text-white sm:px-6 lg:px-8">
          © {new Date().getFullYear()} Bharata Swathanthram. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
