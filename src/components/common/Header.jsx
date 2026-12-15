import masthead from '../../assets/logos/masthead-logo.jpeg'

export default function Header() {
  const todayLabel = new Intl.DateTimeFormat('en-IN', {
    weekday: 'long',
    day: '2-digit',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <header className="bg-white">
      <div>
        <div className="flex items-center justify-between border-b border-[#041F4E] pb-1 pt-1 px-4 text-xs font-semibold text-[#041F4E]">
          <span>{todayLabel}</span>
          <span>Daily Edition</span>
        </div>
        <div className="flex justify-center py-1">
          <img src={masthead} alt="Bharata Swathanthram" className="w-full object-contain sm:h-[120px]" />
        </div>
      </div>
      <div className="border-t-[3px] border-[#041F4E]" />
      <div className="mt-0.5 border-t border-[#041F4E]" />
    </header>
  )
}
