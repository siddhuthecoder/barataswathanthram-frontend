import masthead from '../../assets/logos/masthead-logo.png'

export default function Header() {
  const todayLabel = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <header className="bg-white">
      <div className="mx-auto max-w-7xl px-4 pt-2 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 border-b border-[#002FBB] pb-1.5 text-center text-xs font-semibold text-[#002FBB] sm:flex-row sm:justify-between sm:text-left">
          <span>{todayLabel}</span>
          <span className="font-extrabold uppercase tracking-[0.2em] text-[#FD5001]">Digital Newspaper</span>
          <span>Daily Edition</span>
        </div>
        <div className="flex justify-center py-3.5 sm:py-4">
          <img src={masthead} alt="Bharata Swathanthram" className="h-16 w-auto sm:h-[120px]" />
        </div>
      </div>
      <div className="border-t-[3px] border-[#002FBB]" />
      <div className="mt-0.5 border-t border-[#002FBB]" />
    </header>
  )
}
