import { formatDate } from '../../utils/formatDate'

export default function Header() {
  return (
    <header className="bg-[#0B1F3A] text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-2 px-4 py-6 text-center sm:px-6 lg:px-8">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#D4AF37]">
          Digital Newspaper
        </p>
        <h1 className="font-serif text-4xl font-black uppercase leading-tight text-[#D4AF37] sm:text-6xl">
          Bharata Swathanthram
        </h1>
        <p className="text-sm text-slate-200">{formatDate(new Date())}</p>
      </div>
    </header>
  )
}
