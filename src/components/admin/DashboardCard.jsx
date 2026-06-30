export default function DashboardCard({ title, value, icon: Icon }) {
  return (
    <div className="border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold text-slate-500">{title}</p>
          <p className="mt-2 text-3xl font-black text-[#0B1F3A]">{value}</p>
        </div>
        {Icon && (
          <div className="flex h-12 w-12 items-center justify-center bg-[#D4AF37]/15 text-2xl text-[#0B1F3A]">
            <Icon />
          </div>
        )}
      </div>
    </div>
  )
}
